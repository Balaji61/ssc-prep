"use client";

import Link from "next/link";
import { useState } from "react";

type BrandHeaderProps = { active?: "practice" | "mock-tests" };

export default function BrandHeader({ active }: BrandHeaderProps) {
  const [open, setOpen] = useState(false);
  const nav = [
    { href: "/practice", label: "Practice", key: "practice" },
    { href: "/mock-tests", label: "Mock Tests", key: "mock-tests" },
    { href: "/dashboard", label: "Dashboard", key: "dashboard" },
  ];

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="brand-lockup" aria-label="SSC PREP home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><span>SP</span></span>
          <span className="brand-wordmark">SSC <span>PREP</span><small>YOUR EXAM. YOUR PREPARATION.</small></span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {nav.map((item) => (
            <Link key={item.key} href={item.href} className={`nav-link ${active === item.key ? "nav-link-active" : ""}`}>
              {item.label}
            </Link>
          ))}
          <Link href="/login" className="nav-login">Log in</Link>
          <Link href="/signup" className="nav-signup">Get started <span aria-hidden="true">↗</span></Link>
        </nav>

        <button
          type="button"
          className="mobile-menu-button md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          <span>{open ? "×" : "☰"}</span>
        </button>
      </div>

      {open && (
        <nav className="mobile-nav md:hidden" aria-label="Mobile navigation">
          {nav.map((item) => (
            <Link key={item.key} href={item.href} onClick={() => setOpen(false)} className={active === item.key ? "mobile-nav-active" : ""}>
              {item.label}<span>↗</span>
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <Link href="/login" onClick={() => setOpen(false)} className="mobile-login">Log in</Link>
            <Link href="/signup" onClick={() => setOpen(false)} className="mobile-signup">Sign up</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
