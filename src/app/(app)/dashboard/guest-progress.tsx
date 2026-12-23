"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ACTIVE_ATTEMPT_KEY, ATTEMPT_HISTORY_KEY } from "@/lib/guest/constants";
import { AFCAT_TESTS } from "@/data/afcat-tests";

type StoredAttempt = { mode?: string; topic?: string | null; questionIds?: number[]; answers?: Record<string, number>; completedAt?: string | null; startedAt?: string };

export function GuestProgress() {
  const [active, setActive] = useState<StoredAttempt | null>(null);
  const [history, setHistory] = useState<StoredAttempt[]>([]);
  useEffect(() => {
    try {
      const activeValue = localStorage.getItem(ACTIVE_ATTEMPT_KEY);
      const historyValue = localStorage.getItem(ATTEMPT_HISTORY_KEY);
      if (activeValue) {
        const parsed = JSON.parse(activeValue) as StoredAttempt;
        if (parsed.questionIds?.length && !parsed.completedAt) setActive(parsed);
      }
      if (historyValue) {
        const parsed = JSON.parse(historyValue) as StoredAttempt[];
        if (Array.isArray(parsed)) setHistory(parsed.filter((item) => item.completedAt).slice(0, 20));
      }
    } catch { /* Ignore invalid local guest data. */ }
  }, []);
  const title = (attempt: StoredAttempt) => attempt.mode === "full" ? AFCAT_TESTS.find((test) => test.source === attempt.topic)?.title ?? "AFCAT full test" : attempt.topic ?? "AFCAT topic practice";

  return <>
    {active && <section className="mt-8 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 shadow-soft sm:p-8"><p className="font-mono text-xs font-semibold uppercase tracking-wider text-cadet-blue">Continue where you left off</p><h2 className="mt-2 font-display text-2xl font-semibold text-cadet-ink">{title(active)}</h2><p className="mt-2 text-sm text-cadet-muted">{Object.keys(active.answers ?? {}).length} answered · {active.questionIds?.length ?? 0} questions</p><Link href="/afcat?resume=1" className="mt-5 inline-flex rounded-full bg-cadet-blue px-5 py-3 text-sm font-semibold text-white hover:bg-cadet-blue-dark">Resume test →</Link></section>}
    <section className="mt-9" aria-labelledby="guest-history-heading"><div className="flex items-end justify-between gap-3"><div><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-muted">HISTORY</p><h2 id="guest-history-heading" className="mt-1 font-display text-2xl font-semibold text-cadet-ink">Recent sessions</h2></div><span className="text-xs text-cadet-muted">Saved on this device</span></div>
      {history.length ? <div className="mt-4 overflow-hidden rounded-2xl border border-white bg-white/90 shadow-soft">{history.map((attempt, index) => <article key={`${attempt.startedAt ?? "session"}-${index}`} className="flex flex-wrap items-center gap-3 border-b border-cadet-line/60 px-5 py-4 last:border-0"><span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-50 text-emerald-700">✓</span><div className="min-w-0 flex-1"><h3 className="truncate text-sm font-semibold text-cadet-ink">{title(attempt)}</h3><p className="text-xs text-cadet-muted">{attempt.completedAt ? new Date(attempt.completedAt).toLocaleDateString("en-IN", { dateStyle: "medium" }) : "Completed"}</p></div><span className="font-mono text-xs text-cadet-muted">{Object.keys(attempt.answers ?? {}).length}/{attempt.questionIds?.length ?? 0} answered</span></article>)}</div> : !active ? <div className="mt-4 rounded-2xl border border-dashed border-cadet-line bg-white/70 p-6 text-sm text-cadet-muted">Your guest practice is saved in this browser. Start an AFCAT paper to track it here.<div className="mt-3"><Link href="/practice" className="font-semibold text-cadet-blue hover:underline">Start practising →</Link></div></div> : null}
    </section>
  </>;
}
