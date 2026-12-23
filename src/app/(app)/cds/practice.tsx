"use client";

import { useEffect, useMemo, useState } from "react";
import { cdsChapters, loadCdsChapter } from "@/data/cds";
import type { CdsQuestion } from "@/data/cds/types";
import { MathText } from "@/components/math-text";

type Session = { chapter: string; questions: CdsQuestion[]; answers: Record<string, number>; marked: string[]; index: number; started: number; finished: boolean };
const SESSION_KEY = "cadetdrill.cds.math.session.v1";

export function CdsPractice() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(25 * 60);
  const total = useMemo(() => cdsChapters.reduce((sum, chapter) => sum + chapter.count, 0), []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      if (stored) setSession(JSON.parse(stored) as Session);
    } catch { localStorage.removeItem(SESSION_KEY); }
  }, []);
  useEffect(() => {
    if (!session || session.finished) return;
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch { /* session continues in memory */ }
  }, [session]);
  useEffect(() => {
    if (!session || session.finished) return;
    const timer = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - session.started) / 1000);
      setSeconds(Math.max(0, 25 * 60 - elapsed));
      if (elapsed >= 25 * 60) setSession((current) => current ? { ...current, finished: true } : current);
    }, 500);
    return () => window.clearInterval(timer);
  }, [session?.started, session?.finished]);

  const start = async (slug: string, chapter: string) => {
    setLoading(true);
    const data = await loadCdsChapter(slug);
    if (data) {
      const shuffled = [...data.questions].sort(() => Math.random() - 0.5).slice(0, 20);
      setSeconds(25 * 60);
      setSession({ chapter, questions: shuffled, answers: {}, marked: [], index: 0, started: Date.now(), finished: false });
    }
    setLoading(false);
  };
  const finish = () => setSession((current) => current ? { ...current, finished: true } : current);
  const back = () => { setSession(null); localStorage.removeItem(SESSION_KEY); };

  if (session?.finished) {
    const correct = session.questions.filter((q) => session.answers[q.id] === q.answer).length;
    const answered = Object.keys(session.answers).length;
    return <section className="mx-auto max-w-4xl rounded-3xl border border-white bg-white p-6 shadow-card sm:p-9">
      <button onClick={back} className="text-sm font-medium text-cadet-blue hover:underline">← Back to CDS chapters</button>
      <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">CDS · session complete</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-cadet-ink">{session.chapter}</h1>
      <p className="mt-2 text-cadet-muted">{correct} correct · {answered - correct} incorrect · {session.questions.length - answered} unanswered</p>
      <div className="mt-6 space-y-3">{session.questions.map((q, i) => <details key={q.id} className="rounded-xl border border-cadet-line/80 bg-white px-4 py-3"><summary className="cursor-pointer"><span className="font-mono text-xs font-semibold text-cadet-blue">Q{i + 1}</span><span className="ml-3 text-sm font-medium text-cadet-ink">{session.answers[q.id] === q.answer ? "Correct" : session.answers[q.id] === undefined ? "Not answered" : "Incorrect"}</span><span className="ml-3 text-xs text-cadet-muted">Answer: {String.fromCharCode(65 + q.answer)}</span></summary><MathText text={q.question} className="mt-3 block whitespace-pre-wrap text-sm leading-relaxed text-cadet-ink"/><div className="mt-3 grid gap-2 sm:grid-cols-2">{q.options.map((option, oi) => <div key={oi} className={`rounded-lg border px-3 py-2 text-sm ${oi === q.answer ? "border-emerald-300 bg-emerald-50 text-emerald-800" : session.answers[q.id] === oi ? "border-rose-300 bg-rose-50 text-rose-800" : "border-cadet-line text-cadet-muted"}`}><b className="mr-2">{String.fromCharCode(65 + oi)}.</b><MathText text={option}/></div>)}</div>{q.explanation && <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm leading-relaxed text-cadet-muted"><b>Explanation: </b><MathText text={q.explanation}/></div>}</details>)}</div>
    </section>;
  }

  if (session) {
    const q = session.questions[session.index];
    const answered = Object.keys(session.answers).length;
    return <div className="mx-auto max-w-6xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><button onClick={back} className="text-sm text-cadet-muted hover:text-cadet-blue">← Exit session</button><span className="rounded-full border border-white bg-white/80 px-3 py-2 font-mono tabular-nums text-sm text-cadet-ink">◷ {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}</span></div>
      <div className="mb-4 flex items-end justify-between"><div><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">CDS · ELEMENTARY MATHEMATICS</p><h1 className="mt-1 font-display text-3xl font-semibold text-cadet-ink">{session.chapter}</h1></div><span className="font-mono text-sm text-cadet-muted">{session.index + 1} / {session.questions.length}</span></div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr),310px]">
        <article className="rounded-2xl border border-white bg-white p-5 shadow-card sm:p-8"><MathText text={q.question} className="block whitespace-pre-wrap font-display text-xl leading-relaxed text-cadet-ink sm:text-2xl"/><div className="mt-6 grid gap-2.5 sm:grid-cols-2">{q.options.map((option, i) => <button key={i} onClick={() => setSession((s) => s ? { ...s, answers: { ...s.answers, [q.id]: i } } : s)} aria-pressed={session.answers[q.id] === i} className={`flex min-h-14 items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm ${session.answers[q.id] === i ? "border-cadet-blue bg-blue-50 text-cadet-blue-dark" : "border-cadet-line hover:border-cadet-blue/40"}`}><b>{String.fromCharCode(65 + i)}.</b><MathText text={option}/></button>)}</div>
          <div className="mt-5 flex flex-wrap justify-between gap-2 border-t border-cadet-line pt-4"><button onClick={() => setSession((s) => s ? { ...s, marked: s.marked.includes(q.id) ? s.marked.filter((id) => id !== q.id) : [...s.marked, q.id] } : s)} className="rounded-lg border border-cadet-line px-3 py-2 text-sm text-cadet-muted">{session.marked.includes(q.id) ? "⚑ Marked" : "⚑ Mark for review"}</button><div className="flex gap-2"><button disabled={session.index === 0} onClick={() => setSession((s) => s ? { ...s, index: Math.max(0, s.index - 1) } : s)} className="rounded-full border border-cadet-line px-4 py-2 text-sm disabled:opacity-40">Previous</button>{session.index < session.questions.length - 1 ? <button onClick={() => setSession((s) => s ? { ...s, index: s.index + 1 } : s)} className="rounded-full bg-cadet-blue px-4 py-2 text-sm font-semibold text-white">Save &amp; next →</button> : <button onClick={finish} className="rounded-full bg-cadet-blue px-4 py-2 text-sm font-semibold text-white">Finish →</button>}</div></div>
        </article>
        <aside className="rounded-2xl border border-white bg-white/95 p-4 shadow-soft"><div className="flex justify-between"><div><p className="font-mono text-xs uppercase tracking-wider text-cadet-muted">Question map</p><h2 className="font-display text-xl font-semibold text-cadet-ink">Your progress</h2></div><span className="font-mono text-xs text-cadet-muted">{answered}/{session.questions.length}</span></div><div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-5">{session.questions.map((item, i) => <button key={item.id} onClick={() => setSession((s) => s ? { ...s, index: i } : s)} aria-label={`Question ${i + 1}${session.answers[item.id] === undefined ? ", unanswered" : ", answered"}`} className={`min-h-10 rounded-lg border font-mono text-xs ${i === session.index ? "border-cadet-blue bg-cadet-blue text-white" : session.answers[item.id] !== undefined ? "border-emerald-300 bg-emerald-100 text-emerald-800" : "border-cadet-line text-cadet-muted"}`}>{i + 1}</button>)}</div><button onClick={finish} className="mt-4 min-h-10 w-full rounded-full border border-cadet-line text-sm font-semibold text-cadet-ink">Finish and review</button></aside>
      </div>
    </div>;
  }

  return <div className="mx-auto max-w-6xl"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">CDS · ELEMENTARY MATHEMATICS</p><h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-cadet-ink sm:text-5xl">CDS maths practice.</h1><p className="mt-3 max-w-2xl text-lg leading-relaxed text-cadet-muted">Timed chapter tests with answer review and worked explanations.</p></div><span className="rounded-full border border-white bg-white/75 px-4 py-2 text-sm text-cadet-muted shadow-soft">{total.toLocaleString()} questions · {cdsChapters.length} chapters</span></div><div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{cdsChapters.map((chapter) => <article key={chapter.slug} className="flex min-h-40 flex-col rounded-2xl border border-white bg-white/90 p-5 shadow-soft"><div className="flex items-start justify-between gap-3"><h2 className="font-display text-xl font-semibold leading-snug text-cadet-ink">{chapter.chapter}</h2><span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-xs text-cadet-blue">{chapter.count}</span></div><p className="mt-2 text-sm text-cadet-muted">20 random questions · 25 minutes</p><button disabled={loading} onClick={() => void start(chapter.slug, chapter.chapter)} className="mt-auto self-start rounded-full px-3 py-2 text-sm font-semibold text-cadet-blue hover:bg-blue-50 disabled:opacity-50">{loading ? "Loading…" : "Start chapter test →"}</button></article>)}</div></div>;
}
