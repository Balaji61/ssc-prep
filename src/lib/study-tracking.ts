import { supabase } from "@/lib/supabase";

export type StudySessionInput = {
  activity_type:
    | "mock_test"
    | "previous_year_mock"
    | "topic_practice"
    | "previous_year_practice";
  subject?: string | null;
  category?: string | null;
  topic?: string | null;
  exam_year?: number | null;
  total_questions: number;
  attempted: number;
  correct: number;
  wrong: number;
  unanswered: number;
  score?: number | null;
  max_score?: number | null;
  accuracy?: number;
  subject_breakdown?: Record<
    string,
    { total_questions: number; attempted: number; correct: number; wrong: number; unanswered: number }
  >;
};

export function getSubjectBreakdown(
  review: Array<{ subject?: string | null; status?: string }>
) {
  const breakdown: Record<string, {
    total_questions: number;
    attempted: number;
    correct: number;
    wrong: number;
    unanswered: number;
  }> = {};

  for (const item of review) {
    const rawSubject = item.subject || "Other";
    const subject = rawSubject === "General Studies"
      ? "General Awareness"
      : rawSubject.toLowerCase() === "reasoning"
        ? "Reasoning"
        : rawSubject;

    if (!breakdown[subject]) {
      breakdown[subject] = {
        total_questions: 0,
        attempted: 0,
        correct: 0,
        wrong: 0,
        unanswered: 0,
      };
    }

    const row = breakdown[subject];
    row.total_questions += 1;

    if (item.status === "correct") {
      row.correct += 1;
      row.attempted += 1;
    } else if (item.status === "wrong") {
      row.wrong += 1;
      row.attempted += 1;
    } else {
      row.unanswered += 1;
    }
  }

  return breakdown;
}

/**
 * Saves progress for signed-in users. Tracking failures are deliberately
 * non-blocking: they must never prevent a learner from seeing their result.
 */
export async function saveStudySession(input: StudySessionInput) {
  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) return false;

    const attempted = Math.max(0, input.attempted || 0);
    const correct = Math.max(0, input.correct || 0);
    const accuracy = input.accuracy ?? (
      attempted > 0 ? (correct / attempted) * 100 : 0
    );

    const { error } = await supabase.from("study_sessions").insert({
      user_id: user.id,
      activity_type: input.activity_type,
      subject: input.subject ?? null,
      category: input.category ?? null,
      topic: input.topic ?? null,
      exam_year: input.exam_year ?? null,
      total_questions: input.total_questions,
      attempted,
      correct,
      wrong: input.wrong,
      unanswered: input.unanswered,
      score: input.score ?? null,
      max_score: input.max_score ?? null,
      accuracy: Number.isFinite(accuracy) ? accuracy : 0,
      subject_breakdown: input.subject_breakdown ?? {},
    });

    if (error) {
      console.error("Unable to save study progress:", error.message);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Study progress tracking failed:", error);
    return false;
  }
}
