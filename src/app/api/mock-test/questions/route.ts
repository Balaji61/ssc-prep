
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

export const dynamic = "force-dynamic";

const SUBJECTS = [
  {
    dbSubject: "reasoning",
    name: "Reasoning",
    shortName: "Reasoning",
  },
  {
    dbSubject: "General Studies",
    name: "General Awareness",
    shortName: "General Awareness",
  },
  {
    dbSubject: "Quantitative Aptitude",
    name: "Quantitative Aptitude",
    shortName: "Quantitative Aptitude",
  },
  {
    dbSubject: "English",
    name: "English",
    shortName: "English",
  },
];

const QUESTIONS_PER_SECTION = 25;
const CORRECT_MARKS = 2;
const NEGATIVE_MARKS = 0.5;
const MAX_MARKS = 100 * CORRECT_MARKS;
const PAGE_SIZE = 1000;

type QuestionRow = {
  question_id: string;
  subject: string;
  category: string;
  topic: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option: string;
  explanation: string | null;
};

function shuffle<T>(items: T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

// ==========================================================
// GET — LOAD 100 RANDOM QUESTIONS
// ==========================================================

export async function GET() {
  try {
    const sections = [];

    for (const subject of SUBJECTS) {
      let allQuestions: Omit<QuestionRow, "correct_option" | "explanation">[] = [];
      let offset = 0;

      // Fetch eligible questions in pages so Supabase's
      // default row limit does not restrict random selection.
      while (true) {
        const { data, error } = await supabase
          .from("questions")
          .select(
            `
              question_id,
              subject,
              category,
              topic,
              question_text,
              option_a,
              option_b,
              option_c,
              option_d
            `
          )
          .eq("subject", subject.dbSubject)
          .not("question_text", "is", null)
          .not("option_a", "is", null)
          .not("option_b", "is", null)
          .not("option_c", "is", null)
          .not("option_d", "is", null)
          .not("correct_option", "is", null)
          .range(offset, offset + PAGE_SIZE - 1);

        if (error) {
          throw new Error(
            `Unable to load ${subject.name} questions: ${error.message}`
          );
        }

        const page = data ?? [];

        allQuestions = allQuestions.concat(page);

        if (page.length < PAGE_SIZE) {
          break;
        }

        offset += PAGE_SIZE;
      }

      if (allQuestions.length < QUESTIONS_PER_SECTION) {
        return NextResponse.json(
          {
            success: false,
            error: `${subject.name} has only ${allQuestions.length} eligible questions. At least 25 are required.`,
          },
          { status: 400 }
        );
      }

      const selectedQuestions = shuffle(allQuestions).slice(
        0,
        QUESTIONS_PER_SECTION
      );

      sections.push({
        name: subject.name,
        shortName: subject.shortName,
        duration: 15 * 60,
        questions: selectedQuestions,
      });
    }

    return NextResponse.json({
      success: true,
      totalQuestions: sections.reduce(
        (total, section) => total + section.questions.length,
        0
      ),
      sections,
    });
  } catch (error) {
    console.error("Regular mock test GET error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to load mock test questions.",
      },
      { status: 500 }
    );
  }
}

// ==========================================================
// POST — CALCULATE RESULT AND BUILD ANSWER REVIEW
// ==========================================================

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const answers = body?.answers ?? {};
    const marked = body?.marked ?? {};
    const questionIds = body?.questionIds;

    if (
      !Array.isArray(questionIds) ||
      questionIds.length !== 100 ||
      questionIds.some(
        (id) => typeof id !== "string" || !id.trim()
      ) ||
      new Set(questionIds).size !== 100
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Exactly 100 unique question IDs are required.",
        },
        { status: 400 }
      );
    }

    if (
      typeof answers !== "object" ||
      answers === null ||
      Array.isArray(answers) ||
      typeof marked !== "object" ||
      marked === null ||
      Array.isArray(marked)
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid answers or marked-question data.",
        },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("questions")
      .select(
        `
          question_id,
          subject,
          category,
          topic,
          question_text,
          option_a,
          option_b,
          option_c,
          option_d,
          correct_option,
          explanation
        `
      )
      .in("question_id", questionIds);

    if (error) {
      throw new Error(
        `Unable to retrieve answer data: ${error.message}`
      );
    }

    const questions = (data ?? []) as QuestionRow[];

    if (questions.length !== 100) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Some questions could not be found. Please reload the mock test and try again.",
        },
        { status: 400 }
      );
    }

    const subjectCounts = new Map<string, number>();

    for (const question of questions) {
      subjectCounts.set(
        question.subject,
        (subjectCounts.get(question.subject) ?? 0) + 1
      );
    }

    const validDistribution = SUBJECTS.every(
      (subject) =>
        subjectCounts.get(subject.dbSubject) ===
        QUESTIONS_PER_SECTION
    );

    if (!validDistribution) {
      return NextResponse.json(
        {
          success: false,
          error: "The submitted questions do not match the required section distribution.",
        },
        { status: 400 }
      );
    }

    const questionMap = new Map(
      questions.map((question) => [
        question.question_id,
        question,
      ])
    );

    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    const review = questionIds.map((questionId) => {
      const question = questionMap.get(questionId);

      if (!question) {
        throw new Error("A submitted question could not be found.");
      }

      const rawAnswer = answers[questionId];
      const selectedOption =
        typeof rawAnswer === "string" &&
        ["A", "B", "C", "D"].includes(rawAnswer.toUpperCase())
          ? rawAnswer.toUpperCase()
          : null;

      const correctOption =
        question.correct_option?.trim().toUpperCase();

      if (!["A", "B", "C", "D"].includes(correctOption)) {
        throw new Error(
          `Question ${questionId} has an invalid correct answer in the database.`
        );
      }

      let status: "correct" | "wrong" | "unanswered";

      if (!selectedOption) {
        status = "unanswered";
        unanswered++;
      } else if (selectedOption === correctOption) {
        status = "correct";
        correct++;
      } else {
        status = "wrong";
        wrong++;
      }

      return {
        question_id: question.question_id,
        subject: question.subject,
        category: question.category,
        topic: question.topic,
        question_text: question.question_text,
        option_a: question.option_a,
        option_b: question.option_b,
        option_c: question.option_c,
        option_d: question.option_d,
        selected_option: selectedOption,
        correct_option: correctOption,
        explanation: question.explanation,
        status,
        marked: marked[questionId] === true,
      };
    });

    const attempted = correct + wrong;
    const positiveMarks = correct * CORRECT_MARKS;
    const negativeMarks = wrong * NEGATIVE_MARKS;
    const finalScore = positiveMarks - negativeMarks;

    const percentage = (finalScore / MAX_MARKS) * 100;

    const accuracy =
      attempted > 0
        ? (correct / attempted) * 100
        : 0;

    return NextResponse.json({
      success: true,
      totalQuestions: 100,
      attempted,
      correct,
      wrong,
      unanswered,
      positiveMarks,
      negativeMarks,
      finalScore,
      maxMarks: MAX_MARKS,
      percentage,
      accuracy,
      review,
    });
  } catch (error) {
    console.error("Regular mock test POST error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to calculate mock test result.",
      },
      { status: 500 }
    );
  }
}
