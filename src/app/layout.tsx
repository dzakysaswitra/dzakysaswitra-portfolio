import type { Metadata } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import { LanguageProvider } from "@/context/language-context";
import { SITE_META } from "@/data/portfolio";
import { INTRO_SEEN_KEY } from "@/lib/intro";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://dzakysaswitra-portfolio.vercel.app";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Dzaky Saswitra — Quantitative Risk, Statistical Modeling & Data Dashboards",
  description:
    "Portfolio of Dzaky Saswitra — Statistics Undergraduate at Universitas Diponegoro (GPA 3.90/4.00), 3rd Place Gelar Rasa 2026, KPPBC Tanjung Emas Intern. Specializing in quantitative credit risk, leak-free ML, and interactive dashboards.",
  openGraph: {
    title: "Dzaky Saswitra — Quantitative Risk & Data Analytics Portfolio",
    description:
      "Quantitative risk modeling, zero-leakage machine learning pipelines, and interactive decision dashboards.",
    url: SITE_URL,
    siteName: "Dzaky Saswitra",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dzaky Saswitra — Quantitative Risk & Data Analytics Portfolio",
    description:
      "Quantitative risk modeling, zero-leakage ML pipelines, and interactive decision dashboards.",
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_META.name,
  url: SITE_URL,
  email: `mailto:${SITE_META.email}`,
  sameAs: [SITE_META.github, SITE_META.linkedin],
  jobTitle: "Statistics Undergraduate & Data Analyst",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Diponegoro",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Semarang",
    addressCountry: "ID",
  },
  knowsAbout: [
    "Quantitative Risk Modeling",
    "Credit Scoring",
    "Statistical Modeling",
    "Machine Learning",
    "Time Series Forecasting",
    "Interactive Data Dashboards",
    "Power BI",
    "Python",
    "R",
  ],
};

// Runs before first paint: skips the intro overlay when it was already seen
// this session or when the visitor prefers reduced motion, so it never flashes.
const INTRO_GATE = `try{if(sessionStorage.getItem(${JSON.stringify(INTRO_SEEN_KEY)})==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.introSeen="1"}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="min-h-screen bg-[#070b14] font-sans text-slate-50 antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
