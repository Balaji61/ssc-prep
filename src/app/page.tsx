import Link from "next/link";
import BrandHeader from "@/components/BrandHeader";
import SiteFooter from "@/components/SiteFooter";

const subjects = [
  { name: "General Awareness", detail: "History, geography, polity, science and current affairs.", href: "/practice/general-awareness", symbol: "◎", tint: "blue", count: "Build your knowledge" },
  { name: "Quantitative Aptitude", detail: "Arithmetic, algebra, geometry and data interpretation.", href: "/practice/quantitative-aptitude", symbol: "∑", tint: "violet", count: "Sharpen your maths" },
  { name: "Reasoning", detail: "Analogy, series, coding-decoding and logical thinking.", href: "/practice/reasoning", symbol: "⌘", tint: "amber", count: "Train your logic" },
  { name: "English", detail: "Grammar, vocabulary and reading comprehension.", href: "/practice/english", symbol: "Aa", tint: "teal", count: "Improve your language" },
];

function ExamIllustration() {
  return (
    <div className="hero-art" aria-label="Illustration of an exam paper, timer and progress chart" role="img">
      <div className="art-orbit art-orbit-one" />
      <div className="art-orbit art-orbit-two" />
      <div className="art-spark art-spark-one">✦</div>
      <div className="art-spark art-spark-two">✧</div>
      <div className="art-paper">
        <div className="art-paper-top"><span>SSC CGL · PRACTICE SET</span><span className="art-paper-dot" /></div>
        <div className="art-paper-title">Your next<br />chapter starts here.</div>
        <div className="art-line art-line-wide" /><div className="art-line" />
        <div className="art-answer"><i>✓</i><span /><b>Correct answer</b></div>
        <div className="art-answer"><i /><span /><b>Choose an option</b></div>
        <div className="art-answer"><i /><span /><b>Review later</b></div>
        <div className="art-paper-bottom"><span>KEEP GOING</span><strong>01 / 25</strong></div>
      </div>
      <div className="art-timer"><span className="timer-icon">◷</span><div><small>FOCUS TIME</small><strong>15:00</strong></div></div>
      <div className="art-score"><span className="score-check">↗</span><div><small>YOUR PROGRESS</small><strong>One step better</strong></div><div className="score-bars"><i /><i /><i /><i /><i /><i /></div></div>
      <div className="art-pencil">✎</div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f9fd]">
      <BrandHeader />
      <section className="home-hero">
        <div className="hero-grid-pattern" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[1.02fr_.98fr] lg:px-8 lg:pt-24">
          <div className="relative z-10 max-w-2xl">
            <div className="hero-kicker"><span className="kicker-pulse" /> YOUR SSC PREPARATION, MADE FOCUSED</div>
            <h1 className="hero-heading">Small steps.<br /><span>Stronger scores.</span></h1>
            <p className="hero-copy">Build confidence for SSC CGL with focused topic practice, previous year questions and exam-style mock tests—all in one place.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/practice" className="primary-cta">Explore practice <span>↗</span></Link>
              <Link href="/mock-tests" className="secondary-cta"><span className="play-mark">▶</span> Take a mock test</Link>
            </div>
            <div className="hero-proof"><div className="proof-icons"><span>Q</span><span>✓</span><span>↗</span></div><p><strong>Prepare with purpose.</strong><br />Practice at your own pace, one topic at a time.</p></div>
          </div>
          <ExamIllustration />
        </div>
        <div className="hero-bottom-glow" />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="stats-strip">
          <div><strong>04</strong><span>Core subjects</span></div>
          <div><strong>100</strong><span>Questions per full mock</span></div>
          <div><strong>60 <small>min</small></strong><span>Full mock duration</span></div>
          <div><strong>Anytime</strong><span>Learn at your pace</span></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="section-heading-row">
          <div><p className="section-eyebrow">YOUR STUDY TOOLKIT</p><h2 className="section-heading">Choose your next move.</h2><p className="section-subtitle">A clear path from learning the basics to feeling exam-ready.</p></div>
          <Link href="/practice" className="text-link hidden sm:inline-flex">View all practice <span>↗</span></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((subject, index) => (
            <Link href={subject.href} key={subject.name} className={`subject-tile subject-${subject.tint}`}>
              <div className="subject-tile-top"><span className="subject-symbol">{subject.symbol}</span><span className="subject-index">0{index + 1}</span></div>
              <h3>{subject.name}</h3><p>{subject.detail}</p>
              <div className="subject-tile-bottom"><span>{subject.count}</span><b>↗</b></div>
            </Link>
          ))}
        </div>
        <div className="mt-5 text-center sm:hidden"><Link href="/practice" className="text-link">View all practice <span>↗</span></Link></div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="feature-banner">
          <div className="feature-banner-copy"><p className="section-eyebrow text-blue-200">READY WHEN YOU ARE</p><h2>Turn practice into<br /><span>exam confidence.</span></h2><p>Try a full-length mock or revisit questions from previous SSC CGL exams. Get comfortable with the format before exam day.</p><div className="mt-7 flex flex-col gap-3 sm:flex-row"><Link href="/mock-tests" className="feature-cta-light">Explore mock tests <span>↗</span></Link><Link href="/practice/previous-year" className="feature-cta-outline">Previous year practice</Link></div></div>
          <div className="feature-visual" aria-hidden="true"><div className="feature-ring ring-a" /><div className="feature-ring ring-b" /><div className="feature-check-card"><span>✓</span><div><small>YOUR NEXT SESSION</small><strong>Ready to begin?</strong></div></div><div className="feature-mini-card"><span>100</span><small>QUESTIONS</small></div><div className="feature-star">✦</div></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-[0_12px_40px_rgba(15,42,92,.05)] sm:p-10">
          <p className="section-eyebrow">MAKE EVERY SESSION COUNT</p><h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Your preparation starts with one question.</h2><p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">Choose a topic, test what you know, and keep moving forward.</p><Link href="/signup" className="primary-cta mx-auto mt-6">Create your free account <span>↗</span></Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
