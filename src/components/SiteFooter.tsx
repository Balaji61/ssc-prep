import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <Link href="/" className="footer-brand">
          <span className="brand-mark brand-mark-small"><span>SP</span></span>
          <span>SSC PREP</span>
        </Link>
        <p className="text-sm text-slate-400">A focused space for your SSC preparation.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-300">
          <Link href="/practice">Practice</Link>
          <Link href="/mock-tests">Mock tests</Link>
          <Link href="/feedback">Feedback</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <p className="text-xs text-slate-500">© 2026 SSC PREP</p>
      </div>
    </footer>
  );
}
