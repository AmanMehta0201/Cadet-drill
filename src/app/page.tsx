"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { enterGuestMode } from "@/lib/guest/store";

const tracks = [
  { title: "AFCAT", subtitle: "Choose how to practise", logo: "/afcat-logo.png", options: [{ label: "Full mock", href: "/afcat?view=tests" }, { label: "Topic-wise questions", href: "/afcat?view=topics" }], stats: "18 full mocks · 328 topic questions", tone: "from-blue-50 via-white to-indigo-50" },
  { title: "CDS", subtitle: "Choose a chapter to practise", logo: "/cds-logo.png", options: [{ label: "Chapter-wise questions", href: "/cds" }], stats: "1,667 questions · 28 chapters", tone: "from-emerald-50 via-white to-teal-50" },
];

export default function LandingPage() {
  const [query, setQuery] = useState("");
  const visibleTracks = useMemo(() => tracks.filter((track) => `${track.title} ${track.subtitle} ${track.options.map((option) => option.label).join(" ")}`.toLowerCase().includes(query.trim().toLowerCase())), [query]);
  return (
    <main className="min-h-screen overflow-hidden px-5 pb-12 pt-6 sm:px-8">
      <header className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/90 bg-white/80 px-4 py-2.5 shadow-soft backdrop-blur-xl sm:px-5">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-cadet-ink"><span className="grid h-9 w-9 place-items-center rounded-full bg-cadet-blue text-white">✦</span>CadetDrill</Link>
        <nav className="flex items-center gap-1 sm:gap-2"><Link href="/dashboard" className="rounded-full px-3 py-2 text-sm font-semibold text-cadet-muted hover:bg-blue-50 hover:text-cadet-blue">Dashboard</Link><Link href="/signin?callbackUrl=%2Fdashboard" className="hidden rounded-full px-3 py-2 text-sm font-semibold text-cadet-muted hover:bg-blue-50 hover:text-cadet-blue sm:block">Sign in</Link><Link href="/practice" className="rounded-full bg-cadet-blue px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cadet-blue-dark">Start practising →</Link></nav>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr,.95fr] lg:gap-14">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">EXAM PRACTICE · BUILT FOR YOUR NEXT STEP</p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-cadet-ink sm:text-6xl">Prepare with purpose.<br /><span className="text-cadet-blue">Move forward ready.</span></h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cadet-muted">A focused place to practise for defence entrance exams. Choose an exam, work through its question bank, and review your progress at your pace.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Link href="/practice" className="rounded-full bg-cadet-blue px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-cadet-blue-dark">Explore practice tracks →</Link><Link href="/dashboard" className="rounded-full border border-cadet-line bg-white px-5 py-3 text-sm font-semibold text-cadet-ink hover:border-cadet-blue/40">Continue last test</Link></div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cadet-muted"><span><b className="text-lg text-cadet-ink">2</b> exam tracks</span><span><b className="text-lg text-cadet-ink">3,467</b> questions</span><span>More exams can be added</span></div>
        </div>
        <div className="rounded-3xl border border-white bg-white/75 p-5 shadow-card sm:p-7">
          <div className="flex items-center justify-between"><span className="font-mono text-xs uppercase tracking-wider text-cadet-muted">PRACTICE LIBRARY</span><span className="rounded-full bg-blue-50 px-3 py-1.5 font-mono text-xs text-cadet-blue">AFCAT + CDS</span></div>
          <label className="mt-5 block"><span className="sr-only">Search exams and practice</span><input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search exams or subjects…" className="min-h-11 w-full rounded-xl border border-cadet-line bg-white px-4 text-sm text-cadet-ink outline-none placeholder:text-cadet-muted focus:border-cadet-blue" /></label>
          <div className="mt-5 grid gap-3">
            {visibleTracks.map((track) => <article key={track.title} className={`rounded-2xl border border-white bg-gradient-to-br ${track.tone} p-4 shadow-soft sm:p-5`}><div className="flex items-center gap-3"><div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-white/90 bg-white/70 p-1.5 shadow-sm sm:h-[72px] sm:w-[72px]"><Image src={track.logo} alt={`${track.title} emblem`} width={64} height={64} className="h-full w-full object-contain" /></div><div className="min-w-0 flex-1"><h2 className="font-display text-3xl font-bold tracking-tight text-cadet-ink sm:text-4xl">{track.title}</h2><p className="mt-0.5 text-xs font-medium text-cadet-muted sm:text-sm">{track.subtitle}</p><p className="mt-1.5 font-mono text-[10px] text-cadet-muted sm:text-[11px]">{track.stats}</p></div><span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/80 text-sm font-semibold text-cadet-blue">→</span></div><div className={`mt-3 grid gap-2 ${track.options.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>{track.options.map((option) => <Link key={option.label} href={option.href} onClick={() => enterGuestMode()} className="flex min-h-9 items-center justify-center gap-1 rounded-full border border-cadet-blue/20 bg-white/75 px-2 py-2 text-center text-[11px] font-semibold text-cadet-blue shadow-sm transition hover:border-cadet-blue/40 hover:bg-white sm:text-xs">{option.label}<span aria-hidden="true">→</span></Link>)}</div></article>)}
            {!visibleTracks.length && <p className="rounded-2xl border border-dashed border-cadet-line p-6 text-sm text-cadet-muted">No exam matches “{query}”. Try AFCAT or CDS.</p>}
          </div>
          <p className="mt-4 text-center text-xs text-cadet-muted">More exam hubs can be added using this structure.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl border-t border-white/80 pt-6 text-center text-sm text-cadet-muted">
        <p>Pick a track when you’re ready to practise.</p>
        <Link href="/practice" className="mt-2 inline-block font-semibold text-cadet-blue hover:underline">Browse available exams →</Link>
      </section>
    </main>
  );
}
