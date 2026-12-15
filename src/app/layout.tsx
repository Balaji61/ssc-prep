import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

/*
  One font family for the whole site (Stage 1).
  Hindi: SSC papers are bilingual. When Hindi questions are displayed, add
  "devanagari" to `subsets` below (the browser only downloads a subset when
  its characters are used). Until then Android/Windows/macOS fall back to
  their system Devanagari font via the --font-sans stack in globals.css.
*/
const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Production URL, taken from robots.ts / sitemap.ts.
const SITE_URL = "https://ssc-prep-beryl.vercel.app";

export const metadata: Metadata = {
  // Existing metadata: preserved exactly.
  title: "SSC PREP – SSC CGL Practice & Mock Tests",
  description:
    "Prepare for SSC CGL with practice questions, previous year questions, and full-length mock tests for Reasoning, Quantitative Aptitude, English, and General Awareness.",
  keywords: [
    "SSC CGL",
    "SSC CGL preparation",
    "SSC CGL mock test",
    "SSC CGL practice questions",
    "SSC CGL previous year questions",
    "SSC reasoning",
    "SSC maths",
    "SSC English",
    "SSC general awareness",
  ],
  verification: {
    google: "FgxrxAF7_iR6lkRx78gWCK9VZfChnWsmeQ-03l_-Ipg",
  },

  // Added in Stage 1 (additive). Social sharing previews and absolute URLs.
  // Pages that set their own title/description get matching og/twitter
  // titles automatically; no page-level canonical is set here on purpose,
  // so subpages never inherit the homepage as canonical.
  metadataBase: new URL(SITE_URL),
  applicationName: "SSC PREP",
  category: "education",
  openGraph: {
    type: "website",
    siteName: "SSC PREP",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${notoSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
