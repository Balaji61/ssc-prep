"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

type SubjectStats = {
  total_questions: number;
  attempted: number;
  correct: number;
  wrong: number;
  unanswered: number;
};

type StudySession = {
  id: string;
  activity_type: string;
  subject: string | null;
  category: string | null;
  topic: string | null;
  exam_year: number | null;
  total_questions: number;
  attempted: number;
  correct: number;
  wrong: number;
  unanswered: number;
  score: number | null;
  max_score: number | null;
  accuracy: number;
  subject_breakdown: Record<string, SubjectStats> | null;
  created_at: string;
};

const SUBJECT_ORDER = [
  "General Awareness",
  "English",
  "Reasoning",
  "Quantitative Aptitude",
];

function getActivityName(session: StudySession) {
  switch (session.activity_type) {
    case "mock_test":
      return "Full Mock Test";
    case "previous_year_mock":
      return `Previous Year Mock${session.exam_year ? ` (${session.exam_year})` : ""}`;
    case "topic_practice":
      return `${session.subject || "Topic"} Practice`;
    case "previous_year_practice":
      return `Previous Year Practice${session.exam_year ? ` (${session.exam_year})` : ""}`;
    default:
      return "Practice Session";
  }
}

function formatDate(value: string) {
  return new Date(value).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function calculateStreak(sessions: StudySession[]) {
  const days = new Set(
    sessions.map((session) => {
      const date = new Date(session.created_at);
      return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    })
  );

  let streak = 0;
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  const todayKey = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
  if (!days.has(todayKey)) cursor.setDate(cursor.getDate() - 1);

  while (true) {
    const key = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
    if (!days.has(key)) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [error, setError] = useState("");
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError("");

      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (!active) return;

      if (authError || !user) {
        setSignedIn(false);
        setLoading(false);
        return;
      }

      setSignedIn(true);
      setUserEmail(user.email || "");

      const { data, error: queryError } = await supabase
        .from("study_sessions")
        .select("id, activity_type, subject, category, topic, exam_year, total_questions, attempted, correct, wrong, unanswered, score, max_score, accuracy, subject_breakdown, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1000);

      if (!active) return;

      if (queryError) {
        console.error("Dashboard loading error:", queryError.message);
        setError("We couldn't load your progress right now. Please refresh the page.");
      } else {
        setSessions((data || []) as StudySession[]);
      }

      setLoading(false);
    }

    loadDashboard();
    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => {
    const attempted = sessions.reduce((sum, item) => sum + (item.attempted || 0), 0);
    const correct = sessions.reduce((sum, item) => sum + (item.correct || 0), 0);
    const accuracy = attempted > 0 ? (correct / attempted) * 100 : 0;

    const subjects: Record<string, SubjectStats> = {};
    for (const session of sessions) {
      const breakdown = session.subject_breakdown || {};
      for (const [name, values] of Object.entries(breakdown)) {
        if (!subjects[name]) {
          subjects[name] = { total_questions: 0, attempted: 0, correct: 0, wrong: 0, unanswered: 0 };
        }
        subjects[name].total_questions += Number(values.total_questions || 0);
        subjects[name].attempted += Number(values.attempted || 0);
        subjects[name].correct += Number(values.correct || 0);
        subjects[name].wrong += Number(values.wrong || 0);
        subjects[name].unanswered += Number(values.unanswered || 0);
      }

      if (session.subject && !Object.keys(breakdown).length) {
        const name = session.subject === "General Studies"
          ? "General Awareness"
          : session.subject.toLowerCase() === "reasoning"
            ? "Reasoning"
            : session.subject;
        if (!subjects[name]) {
          subjects[name] = { total_questions: 0, attempted: 0, correct: 0, wrong: 0, unanswered: 0 };
        }
        subjects[name].total_questions += session.total_questions || 0;
        subjects[name].attempted += session.attempted || 0;
        subjects[name].correct += session.correct || 0;
        subjects[name].wrong += session.wrong || 0;
        subjects[name].unanswered += session.unanswered || 0;
      }
    }

    return {
      attempted,
      correct,
      accuracy,
      streak: calculateStreak(sessions),
      subjects,
    };
  }, [sessions]);

  return (
    <main className="dashboard-page min-h-screen bg-gradient-to-b from-blue-50 via-white to-white">
      <header className="dashboard-header border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-blue-800">SSC PREP</Link>
          <div className="flex items-center gap-3">
            <Link href="/practice" className="rounded-xl px-4 py-2 font-semibold text-gray-700 transition hover:bg-blue-50 hover:text-blue-700">Practice →</Link>
            {signedIn && <button onClick={() => supabase.auth.signOut().then(() => window.location.reload())} className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50">Sign out</button>}
          </div>
        </div>
      </header>

      <div className="dashboard-content mx-auto max-w-6xl px-5 py-10 sm:py-14">
        {loading ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700" />
            <p className="mt-4 font-medium text-gray-600">Loading your dashboard...</p>
          </div>
        ) : !signedIn ? (
          <section className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-lg sm:p-12">
            <div className="text-5xl">📊</div>
            <h1 className="mt-5 text-3xl font-extrabold text-blue-950">Your SSC PREP Dashboard</h1>
            <p className="mt-3 leading-7 text-gray-600">Sign in to save your practice history, track accuracy, and see your progress across subjects.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/login?next=/dashboard" className="rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800">Log in</Link>
              <Link href="/signup" className="rounded-xl border border-blue-200 px-6 py-3 font-bold text-blue-800 hover:bg-blue-50">Create account</Link>
            </div>
          </section>
        ) : (
          <>
            <section>
              <p className="font-semibold text-blue-700">YOUR DASHBOARD</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-blue-950 sm:text-4xl">Welcome back! 👋</h1>
              <p className="mt-3 text-gray-700">{userEmail ? `Signed in as ${userEmail}. ` : ""}Your completed practice sessions and mock tests are collected here.</p>
            </section>

            {error && <p className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}

            <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard icon="📚" title="Questions Attempted" value={stats.attempted.toLocaleString()} subtitle="Across all saved sessions" />
              <StatCard icon="✅" title="Correct Answers" value={stats.correct.toLocaleString()} subtitle="Keep building accuracy" />
              <StatCard icon="🎯" title="Accuracy" value={`${stats.accuracy.toFixed(1)}%`} subtitle="Correct ÷ attempted" />
              <StatCard icon="🔥" title="Current Streak" value={String(stats.streak)} subtitle="Consecutive active days" />
            </section>

            <section className="mt-8 grid gap-6 lg:grid-cols-3">
              <div className="dashboard-panel rounded-3xl bg-white p-7 shadow-md lg:col-span-2">
                <h2 className="text-2xl font-bold text-gray-900">Subject Performance</h2>
                <p className="mt-1 text-sm text-gray-600">Based on saved sessions that include subject-level results.</p>
                <div className="mt-7 space-y-6">
                  {SUBJECT_ORDER.map((name) => {
                    const item = stats.subjects[name];
                    const percent = item && item.attempted > 0 ? (item.correct / item.attempted) * 100 : 0;
                    return (
                      <div key={name}>
                        <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                          <span className="font-semibold text-gray-800">{name}</span>
                          <span className="text-gray-600">{item ? `${percent.toFixed(1)}% · ${item.attempted} attempted` : "No data yet"}</span>
                        </div>
                        <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                          <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${percent}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="dashboard-quick rounded-3xl bg-blue-900 p-7 text-white shadow-md">
                <h2 className="text-2xl font-bold">Keep Learning</h2>
                <p className="mt-2 leading-6 text-blue-100">Continue topic practice or challenge yourself with a full mock test.</p>
                <Link href="/practice" className="mt-6 block rounded-xl bg-white px-5 py-4 text-center font-bold text-blue-900 transition hover:bg-blue-50">Start Practicing →</Link>
                <Link href="/mock-tests" className="mt-3 block rounded-xl border border-blue-300 px-5 py-4 text-center font-bold text-white transition hover:bg-blue-800">Take a Mock Test →</Link>
              </div>
            </section>

            <section className="dashboard-panel mt-8 rounded-3xl bg-white p-7 shadow-md sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Recent Activity</h2>
                  <p className="mt-1 text-sm text-gray-600">Your latest completed sessions.</p>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-700">{sessions.length} saved sessions</span>
              </div>

              {sessions.length === 0 ? (
                <div className="mt-7 rounded-2xl border-2 border-dashed border-gray-200 px-5 py-10 text-center">
                  <div className="text-4xl">📖</div>
                  <h3 className="mt-4 font-bold text-gray-900">Your progress starts here</h3>
                  <p className="mt-2 text-sm text-gray-600">Complete a topic practice or mock test while signed in. Your results will appear here.</p>
                  <Link href="/practice" className="mt-5 inline-block rounded-xl bg-blue-700 px-5 py-3 font-bold text-white transition hover:bg-blue-800">Start Your First Practice</Link>
                </div>
              ) : (
                <div className="mt-6 divide-y divide-gray-100">
                  {sessions.slice(0, 12).map((session) => (
                    <div key={session.id} className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
                      <div>
                        <h3 className="font-bold text-gray-900">{getActivityName(session)}</h3>
                        <p className="mt-1 text-sm text-gray-500">
                          {[session.category, session.topic].filter(Boolean).join(" · ") || `${session.total_questions} questions`}
                          {` · ${formatDate(session.created_at)}`}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <span className="text-gray-600">{session.attempted} attempted</span>
                        <span className="font-semibold text-green-700">{session.correct} correct</span>
                        <span className="font-bold text-blue-800">{session.accuracy.toFixed(1)}% accuracy</span>
                        {session.score !== null && <span className="font-semibold text-gray-700">Score: {session.score}{session.max_score !== null ? `/${session.max_score}` : "%"}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>

      <footer className="border-t bg-white px-5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-gray-600 sm:flex-row">
          <p>© 2026 SSC PREP</p>
          <p>Built for SSC preparation</p>
        </div>
      </footer>
    </main>
  );
}

function StatCard({ icon, title, value, subtitle }: { icon: string; title: string; value: string; subtitle: string }) {
  return (
    <div className="dashboard-stat rounded-2xl bg-white p-5 shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">{icon}</div>
        <span className="text-2xl font-extrabold text-gray-900">{value}</span>
      </div>
      <h3 className="mt-5 font-bold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
    </div>
  );
}
