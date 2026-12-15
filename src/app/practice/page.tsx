import Link from "next/link";
import BrandHeader from "@/components/BrandHeader";
import SiteFooter from "@/components/SiteFooter";

const subjects = [
  { name: "General Awareness", desc: "History, Geography, Polity, Economy, Science and Static GK.", href: "/practice/general-awareness", symbol: "◎", tag: "Knowledge & facts", tone: "blue" },
  { name: "Quantitative Aptitude", desc: "Arithmetic, Algebra, Geometry, Trigonometry and Data Interpretation.", href: "/practice/quantitative-aptitude", symbol: "∑", tag: "Numbers & speed", tone: "violet" },
  { name: "Reasoning", desc: "Analogy, Series, Coding-Decoding, Puzzles and logical thinking.", href: "/practice/reasoning", symbol: "⌘", tag: "Logic & patterns", tone: "amber" },
  { name: "English", desc: "Grammar, Vocabulary, Reading Comprehension and more.", href: "/practice/english", symbol: "Aa", tag: "Language skills", tone: "teal" },
];

export default function PracticePage() {
  return (
    <main className="min-h-screen bg-[#f7f9fd]">
      <BrandHeader active="practice" />
      <section className="inner-hero">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <p className="section-eyebrow">PRACTICE HUB</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#10234a] sm:text-5xl">Build your skills,<br /><span className="text-[#3567e8]">one topic at a time.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">Choose a subject and work through focused questions at your own pace. Make every practice session count.</p>
            <div className="mt-7 flex flex-wrap gap-3"><span className="info-chip"><i /> 4 core subjects</span><span className="info-chip"><i /> Topic-wise learning</span><span className="info-chip"><i /> Practice at your pace</span></div>
          </div>
          <div className="practice-hero-decoration" aria-hidden="true"><span>01</span><span>FOCUS</span><b>✦</b></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="section-heading-row mb-7"><div><p className="section-eyebrow">SELECT A SUBJECT</p><h2 className="section-heading">Where would you like to start?</h2><p className="section-subtitle">Pick a subject to explore its categories and topics.</p></div></div>
        <div className="grid gap-4 md:grid-cols-2">
          {subjects.map((s, i) => (
            <Link href={s.href} key={s.name} className={`practice-subject-card subject-${s.tone}`}>
              <div className="flex items-start justify-between"><span className="subject-symbol">{s.symbol}</span><span className="subject-index">0{i + 1}</span></div>
              <div className="mt-6"><span className="subject-tag">{s.tag}</span><h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">{s.name}</h3><p className="mt-2 max-w-md text-sm leading-6 text-slate-600">{s.desc}</p></div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-sm font-bold text-slate-700">Explore topics</span><span className="card-arrow">↗</span></div>
            </Link>
          ))}
        </div>
        <Link href="/practice/previous-year" className="previous-practice-card mt-6">
          <div className="previous-practice-icon">▤</div><div className="min-w-0 flex-1"><span className="text-xs font-extrabold uppercase tracking-[.16em] text-blue-200">PAST PAPERS</span><h3 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">Previous Year Practice</h3><p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">Practice questions from available SSC CGL exam years, organized by year and subject.</p></div><span className="previous-practice-arrow">↗</span>
        </Link>
      </section>
      <SiteFooter />
    </main>
  );
}
