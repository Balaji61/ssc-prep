import type { Metadata } from "next";
import Link from "next/link";
import BrandHeader from "@/components/BrandHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "SSC CGL Mock Tests & Previous Year Mock Tests | SSC PREP",
  description:
    "Practice SSC CGL full mock tests and previous year mock tests with 100 questions, 200 marks, timed sections, and negative marking.",
  keywords: [
    "SSC CGL mock test",
    "SSC CGL previous year mock test",
    "SSC CGL 2025 mock test",
    "SSC CGL online mock test",
    "SSC CGL practice test",
    "SSC CGL previous year questions",
  ],
};

const sections = ["General Intelligence & Reasoning", "General Awareness", "Quantitative Aptitude", "English Comprehension"];

function Metric({ value, label }: { value: string; label: string }) {
  return <div className="mock-metric"><strong>{value}</strong><span>{label}</span></div>;
}

export default function MockTestsPage() {
  return (
    <main className="min-h-screen bg-[#f7f9fd]">
      <BrandHeader active="mock-tests" />
      <section className="inner-hero mock-hero">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="section-eyebrow">EXAM MODE</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-[#10234a] sm:text-5xl">Practice like it’s<br /><span className="text-[#3567e8]">the real exam.</span></h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">Build exam confidence with full-length mock tests and previous year question-based tests.</p>
          <div className="mt-7 flex flex-wrap gap-3"><span className="info-chip"><i /> 100 questions</span><span className="info-chip"><i /> 200 marks</span><span className="info-chip"><i /> Section-wise timing</span></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
        <article className="mock-option-card mock-option-primary">
          <div className="flex items-center justify-between"><span className="mock-pill">FULL MOCK TEST</span><span className="mock-card-symbol">◷</span></div>
          <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">SSC CGL Tier-I<br />Full Mock Test</h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">Take a complete exam-style test with all four sections and timed section-wise practice.</p>
          <div className="mt-7 grid grid-cols-4 gap-2 sm:gap-3"><Metric value="100" label="Questions" /><Metric value="200" label="Marks" /><Metric value="60m" label="Duration" /><Metric value="−0.50" label="Negative" /></div>
          <div className="mt-7"><h3 className="text-sm font-extrabold text-slate-800">TEST STRUCTURE</h3><div className="mt-3 space-y-2">{sections.map((s) => <div className="mock-section-row" key={s}><span>{s}</span><b>25 questions <i>·</i> 15 min</b></div>)}</div></div>
          <div className="mt-6 rounded-2xl bg-blue-50 p-4"><p className="text-xs font-extrabold uppercase tracking-wider text-blue-800">MARKING SCHEME</p><p className="mt-1 text-sm leading-6 text-slate-600">+2 for each correct answer and −0.50 for each incorrect answer. Unanswered questions receive no marks.</p></div>
          <Link href="/mock-tests/test" className="primary-cta mt-7 w-full">Start full mock test <span>↗</span></Link>
        </article>

        <article className="mock-option-card mock-option-previous">
          <div className="flex items-center justify-between"><span className="mock-pill mock-pill-green">PREVIOUS YEAR QUESTIONS</span><span className="mock-card-symbol mock-card-symbol-green">▤</span></div>
          <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">SSC CGL Previous<br />Year Mock Tests</h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">Attempt a complete mock test using questions collected from available previous SSC CGL exams.</p>
          <div className="mt-7 grid grid-cols-4 gap-2 sm:gap-3"><Metric value="100" label="Questions" /><Metric value="200" label="Marks" /><Metric value="60m" label="Duration" /><Metric value="−0.50" label="Negative" /></div>
          <div className="mt-7"><h3 className="text-sm font-extrabold text-slate-800">TEST STRUCTURE</h3><div className="mt-3 space-y-2">{sections.map((s) => <div className="mock-section-row" key={s}><span>{s}</span><b>25 questions <i>·</i> 15 min</b></div>)}</div></div>
          <div className="mt-6 rounded-2xl bg-emerald-50 p-4"><p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">AVAILABLE QUESTION POOL</p><p className="mt-1 text-sm leading-6 text-emerald-900">SSC CGL 2025 is currently available. Questions are selected from the available questions for the selected year.</p><p className="mt-1 text-sm leading-6 text-emerald-800">More previous exam years can be added later.</p></div>
          <Link href="/mock-tests/previous-year" className="secondary-cta mt-7 w-full justify-center border-emerald-200 text-emerald-800 hover:bg-emerald-50">Explore previous year tests <span>↗</span></Link>
        </article>
      </section>
      <div className="pb-12 text-center"><Link href="/" className="text-sm font-bold text-slate-500 transition hover:text-blue-700">← Back to home</Link></div>
      <SiteFooter />
    </main>
  );
}
