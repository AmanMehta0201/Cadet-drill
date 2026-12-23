"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { enterGuestMode } from "@/lib/guest/store";

const exams = [
  {
    code: "AFCAT",
    name: "Numerical Ability",
    description: "Practise by topic across the question bank, or sit a full test from one source paper.",
    facts: ["1,800 paper questions", "328 Numerical Ability", "18 full tests"],
    path: "/afcat",
    icon: "✈",
    accent: "bg-blue-50 text-cadet-blue",
  },
  {
    code: "CDS",
    name: "Elementary Mathematics",
    description: "Build fluency with timed chapter tests, answer review, and worked explanations.",
    facts: ["1,667 questions", "28 chapters", "20 questions · 25 minutes"],
    path: "/cds",
    icon: "⌖",
    accent: "bg-emerald-50 text-emerald-700",
  },
];

export default function PracticeSelectionPage() {
  const router = useRouter();
  const [opening, setOpening] = useState<string | null>(null);
  const openAsGuest = (exam: (typeof exams)[number]) => {
    setOpening(exam.code);
    enterGuestMode();
    router.push(exam.path);
    router.refresh();
  };

  return (
    <main className="min-h-screen px-5 pb-12 pt-6 sm:px-8">
      <header className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/90 bg-white/80 px-4 py-2.5 shadow-soft backdrop-blur-xl sm:px-5">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-cadet-ink"><span className="grid h-9 w-9 place-items-center rounded-full bg-cadet-blue text-white">✦</span>CadetDrill</Link>
        <Link href="/" className="rounded-full px-4 py-2 text-sm font-medium text-cadet-muted hover:bg-slate-50">← Home</Link>
      </header>
      <section className="mx-auto max-w-6xl py-12 sm:py-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">CHOOSE YOUR EXAM</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-cadet-ink sm:text-5xl">Where would you like to start?</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cadet-muted">Each exam has its own question bank and practice tools. Select a track to continue as a guest or sign in.</p>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {exams.map((exam) => <article key={exam.code} className="flex min-h-[340px] flex-col rounded-3xl border border-white bg-white/90 p-6 shadow-card sm:p-8">
            <div className="flex items-start justify-between"><div><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">{exam.code}</p><h2 className="mt-2 font-display text-3xl font-semibold text-cadet-ink">{exam.name}</h2></div><span aria-hidden="true" className={`grid h-12 w-12 place-items-center rounded-2xl text-xl ${exam.accent}`}>{exam.icon}</span></div>
            <p className="mt-4 max-w-lg leading-relaxed text-cadet-muted">{exam.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">{exam.facts.map((fact) => <li key={fact} className="rounded-full border border-cadet-line bg-white px-3 py-1.5 text-xs text-cadet-muted">{fact}</li>)}</ul>
            <button type="button" onClick={() => openAsGuest(exam)} disabled={opening !== null} className="mt-auto inline-flex min-h-12 items-center justify-center rounded-full bg-cadet-blue px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-cadet-blue-dark disabled:opacity-60">{opening === exam.code ? "Opening practice…" : `Start ${exam.code} as guest →`}</button>
            <Link href={`/signin?callbackUrl=${encodeURIComponent(exam.path)}`} className="mt-2 self-center px-3 py-1 text-xs font-medium text-cadet-muted hover:text-cadet-blue">Sign in instead</Link>
          </article>)}
        </div>
        <p className="mt-7 text-center text-sm text-cadet-muted">More exam tracks can be added to this library.</p>
      </section>
    </main>
  );
}
