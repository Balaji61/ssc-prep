import Link from "next/link";
import BrandHeader from "@/components/BrandHeader";
import SiteFooter from "@/components/SiteFooter";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f7f9fd]">
      <BrandHeader />
      <section className="inner-hero">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-16 lg:px-8">
          <p className="section-eyebrow justify-center">WE’RE HERE TO HELP</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#10234a] sm:text-5xl">Get in touch.</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">Have a question, found a problem, or want to share an idea? We’d be glad to hear from you.</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_55px_rgba(15,42,92,.07)] md:grid-cols-[.85fr_1.15fr]">
          <div className="relative overflow-hidden bg-[#10234a] p-8 text-white sm:p-10">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/15 shadow-[0_0_0_35px_rgba(255,255,255,.035),0_0_0_70px_rgba(255,255,255,.025)]" />
            <div className="relative"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/10 text-2xl">✉</span><h2 className="mt-8 text-2xl font-extrabold tracking-tight">Let’s make SSC PREP better.</h2><p className="mt-3 text-sm leading-7 text-blue-100">Your questions and suggestions help us improve the learning experience.</p></div>
          </div>
          <div className="p-8 sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[.16em] text-blue-600">EMAIL US</p>
            <h2 className="mt-2 text-xl font-extrabold text-slate-900">Send us a message</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">For general questions and support, reach us at:</p>
            <a href="mailto:sscprepcontact@gmail.com" className="mt-5 block break-all rounded-2xl border border-blue-100 bg-blue-50/70 p-4 text-base font-extrabold text-blue-700 transition hover:border-blue-300 hover:bg-blue-50">sscprepcontact@gmail.com ↗</a>
            <div className="mt-8 border-t border-slate-100 pt-6"><p className="text-sm text-slate-600">Want to report a question error or suggest a feature?</p><Link href="/feedback" className="primary-cta mt-4">Send feedback <span>↗</span></Link></div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
