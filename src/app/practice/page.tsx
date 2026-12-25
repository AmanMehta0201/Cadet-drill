"use client";

import Image from "next/image";
import Link from "next/link";
import { enterGuestMode } from "@/lib/guest/store";

const exams = [
  {
    code: "AFCAT",
    subtitle: "Choose how to practise",
    logo: "/afcat-logo.png",
    stats: "18 full mocks · 328 topic questions",
    options: [
      { label: "Full mock", href: "/afcat?view=tests" },
      { label: "Topic-wise questions", href: "/afcat?view=topics" },
    ],
    tone: "from-blue-50 via-white to-indigo-50",
  },
  {
    code: "CDS",
    subtitle: "Choose a chapter to practise",
    logo: "/cds-logo.png",
    stats: "1,667 questions · 28 chapters",
    options: [{ label: "Chapter-wise questions", href: "/cds" }],
    tone: "from-emerald-50 via-white to-teal-50",
  },
];

export default function PracticeSelectionPage() {
  return (
    <main className="min-h-screen px-5 pb-12 pt-6 sm:px-8">
      <header className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/90 bg-white/80 px-4 py-2.5 shadow-soft backdrop-blur-xl sm:px-5">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-cadet-ink"><span className="grid h-9 w-9 place-items-center rounded-full bg-cadet-blue text-white">✦</span>CadetDrill</Link>
        <Link href="/" className="rounded-full px-4 py-2 text-sm font-medium text-cadet-muted hover:bg-slate-50">← Home</Link>
      </header>

      <section className="mx-auto max-w-6xl py-12 sm:py-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">CHOOSE YOUR EXAM</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-cadet-ink sm:text-5xl">Where would you like to start?</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cadet-muted">Choose an exam and a practice mode.</p>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {exams.map((exam) => (
            <article key={exam.code} className={`rounded-3xl border border-white bg-gradient-to-br ${exam.tone} p-5 shadow-card sm:p-7`}>
              <div className="flex items-center gap-4">
                <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-white/90 bg-white/70 p-2 shadow-sm sm:h-24 sm:w-24">
                  <Image src={exam.logo} alt={`${exam.code} emblem`} width={80} height={80} className="h-full w-full object-contain" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-4xl font-bold tracking-tight text-cadet-ink sm:text-5xl">{exam.code}</h2>
                  <p className="mt-1 text-sm font-medium text-cadet-muted">{exam.subtitle}</p>
                  <p className="mt-2 font-mono text-xs text-cadet-muted">{exam.stats}</p>
                </div>
              </div>

              <div className={`mt-5 grid gap-2 ${exam.options.length > 1 ? "sm:grid-cols-2" : "grid-cols-1"}`}>
                {exam.options.map((option) => (
                  <Link key={option.label} href={option.href} onClick={enterGuestMode} className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-cadet-blue/20 bg-white/80 px-4 py-2 text-center text-sm font-semibold text-cadet-blue shadow-sm transition hover:border-cadet-blue/40 hover:bg-white">
                    {option.label}<span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
              <Link href={`/signin?callbackUrl=${encodeURIComponent(exam.options[0].href)}`} className="mt-3 block text-center text-xs font-medium text-cadet-muted hover:text-cadet-blue">Sign in to save progress</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
