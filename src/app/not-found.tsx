import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-[#070b14] px-6 text-center text-slate-50">
      <div className="max-w-md rounded-2xl border border-white/10 bg-[#0d1526]/90 p-8 sm:p-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-emerald-400">
          ERROR 404 · OUT OF DISTRIBUTION
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-slate-50 sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          The route you requested does not exist in this portfolio. Head back to
          explore the models, live dashboards, and experience archive.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}
