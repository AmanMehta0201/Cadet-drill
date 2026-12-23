"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { enterGuestMode } from "@/lib/guest/store";

const tracks = [
  { title: "AFCAT", subtitle: "Full papers + Numerical Ability", description: "Sit the complete source paper, or drill the 328 Numerical Ability questions by topic.", stats: "1,800 paper questions · 18 full tests", icon: "✈", tone: "from-blue-50 via-white to-indigo-50" },
  { title: "CDS", subtitle: "Elementary Mathematics", description: "Timed chapter tests with answer review and worked explanations.", stats: "1,667 questions · 28 chapters", icon: "⌖", tone: "from-emerald-50 via-white to-teal-50" },
];

export default function LandingPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const visibleTracks = useMemo(() => tracks.filter((track) => `${track.title} ${track.subtitle} ${track.description}`.toLowerCase().includes(query.trim().toLowerCase())), [query]);
  const openTrack = (title: string) => {
    enterGuestMode();
    router.push(title === "AFCAT" ? "/afcat" : "/cds");
    router.refresh();
  };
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
            {visibleTracks.map((track) => <button type="button" onClick={() => openTrack(track.title)} key={track.title} className={`text-left rounded-2xl border border-white bg-gradient-to-br ${track.tone} p-5 transition hover:-translate-y-0.5 hover:shadow-soft sm:p-6`}><div className="flex items-start justify-between gap-4"><div><p className="font-mono text-xs font-semibold uppercase tracking-wider text-cadet-blue">{track.title}</p><h2 className="mt-1 font-display text-2xl font-semibold text-cadet-ink">{track.subtitle}</h2></div><span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-2xl bg-white/80 text-xl text-cadet-blue">{track.icon}</span></div><p className="mt-3 text-sm leading-relaxed text-cadet-muted">{track.description}</p><p className="mt-4 border-t border-blue-100/80 pt-3 font-mono text-[11px] text-cadet-muted">{track.stats}</p><p className="mt-3 text-sm font-semibold text-cadet-blue">Open exam hub →</p></button>)}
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
