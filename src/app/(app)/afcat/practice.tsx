"use client";

import { useEffect, useMemo, useState } from "react";
import { AFCAT_QUESTIONS, type AfcatQuestion } from "@/data/afcat-questions";
import { ACTIVE_ATTEMPT_KEY, ATTEMPT_HISTORY_KEY } from "@/lib/guest/constants";
import { saveAfcatAttempt, type AfcatAttempt } from "./actions";

const topics = [...new Set(AFCAT_QUESTIONS.map((question) => question.topic))].sort((a, b) => a.localeCompare(b));
const questionById = new Map(AFCAT_QUESTIONS.map((question) => [question.id, question]));

export function AfcatHub({ signedIn, initialAttempt, recentAttempts }: { signedIn: boolean; initialAttempt: AfcatAttempt | null; recentAttempts: AfcatAttempt[] }) {
  const [attempt, setAttempt] = useState<AfcatAttempt | null>(initialAttempt);
  const [history, setHistory] = useState<AfcatAttempt[]>(recentAttempts);
  const [saveLabel, setSaveLabel] = useState(signedIn ? "Account sync ready" : "Saved on this device");
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (!signedIn) {
      try {
        const active = localStorage.getItem(ACTIVE_ATTEMPT_KEY);
        const storedHistory = localStorage.getItem(ATTEMPT_HISTORY_KEY);
        if (!initialAttempt && active) {
          const parsed = JSON.parse(active) as AfcatAttempt;
          if (parsed.questionIds?.length && !parsed.completedAt) setAttempt(parsed);
        }
        if (storedHistory) setHistory(JSON.parse(storedHistory) as AfcatAttempt[]);
      } catch {
        localStorage.removeItem(ACTIVE_ATTEMPT_KEY);
      }
    } else if (!initialAttempt) {
      // A guest session from this browser can continue and sync after sign-in.
      try {
        const active = localStorage.getItem(ACTIVE_ATTEMPT_KEY);
        if (active) {
          const parsed = JSON.parse(active) as AfcatAttempt;
          if (parsed.questionIds?.length && !parsed.completedAt) setAttempt(parsed);
        }
      } catch {
        localStorage.removeItem(ACTIVE_ATTEMPT_KEY);
      }
    }
  }, [signedIn, initialAttempt]);

  useEffect(() => {
    if (!attempt) return;
    try {
      if (attempt.completedAt) localStorage.removeItem(ACTIVE_ATTEMPT_KEY);
      else localStorage.setItem(ACTIVE_ATTEMPT_KEY, JSON.stringify(attempt));
    } catch {
      setSaveLabel("Device storage unavailable");
    }
    if (!signedIn) {
      setSaveLabel("Saved on this device");
      return;
    }
    setSaveLabel("Saving to account…");
    const timeout = window.setTimeout(() => {
      void saveAfcatAttempt(attempt)
        .then(() => setSaveLabel("Saved to account"))
        .catch(() => setSaveLabel("Sync failed · try again by changing an answer"));
    }, 160);
    return () => window.clearTimeout(timeout);
  }, [attempt, signedIn]);

  useEffect(() => {
    if (attempt && !attempt.completedAt) {
      setNow(Date.now());
      const timer = window.setInterval(() => setNow(Date.now()), 1000);
      return () => window.clearInterval(timer);
    }
  }, [attempt?.id, attempt?.completedAt]);

  const topicCards = useMemo(() => topics.map((topic) => {
    const questions = AFCAT_QUESTIONS.filter((question) => question.topic === topic);
    return { topic, questions, pyq: questions.filter((question) => question.kind === "PYQ").length };
  }), []);

  function start(mode: "full" | "topic", topic: string | null = null) {
    const selected = mode === "full" ? buildFullMock() : AFCAT_QUESTIONS.filter((question) => question.topic === topic);
    if (!selected.length) return;
    setAttempt({
      id: crypto.randomUUID(),
      mode,
      topic,
      questionIds: selected.map((question) => question.id),
      answers: {},
      markedIds: [],
      currentIndex: 0,
      startedAt: new Date().toISOString(),
      completedAt: null,
    });
  }

  function update(change: (current: AfcatAttempt) => AfcatAttempt) {
    setAttempt((current) => current ? change(current) : current);
  }

  if (attempt) {
    return <QuestionSession attempt={attempt} now={now} saveLabel={saveLabel} update={update} onBack={() => setAttempt(null)} onFinish={() => {
      const completed = { ...attempt, completedAt: new Date().toISOString() };
      update(() => completed);
      const next = [completed, ...history.filter((item) => item.id !== attempt.id)].slice(0, 20);
      setHistory(next);
      try { localStorage.setItem(ATTEMPT_HISTORY_KEY, JSON.stringify(next)); } catch { /* database copy remains available for signed-in attempts */ }
    }} />;
  }

  const pyqCount = AFCAT_QUESTIONS.filter((question) => question.kind === "PYQ").length;
  const practiceCount = AFCAT_QUESTIONS.length - pyqCount;
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">AFCAT · Numerical Ability</p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-cadet-ink sm:text-5xl">Practice with purpose.</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-cadet-muted">Work through questions by topic, or take a mixed mock across the available question bank.</p>
        </div>
        <span className="rounded-full border border-white bg-white/75 px-4 py-2 text-sm text-cadet-muted shadow-soft">{signedIn ? "Progress syncs to your account" : "Guest · saved on this device"}</span>
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <Metric value={AFCAT_QUESTIONS.length} label="Questions" />
        <Metric value={topics.length} label="Topics" />
        <Metric value={`${pyqCount} / ${practiceCount}`} label="PYQ / practice" />
      </div>
      <section className="mt-8 overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-white via-white to-blue-50 p-6 shadow-card sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="max-w-2xl"><p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cadet-blue">Mixed practice · all {topics.length} topics</p><h2 className="mt-2 font-display text-3xl font-semibold text-cadet-ink sm:text-4xl">Ready for a full test?</h2><p className="mt-3 text-base leading-relaxed text-cadet-muted">Take a 50-question Numerical Ability mock with questions mixed across the papers and practice sets in this bank. No time limit; your answers save as you go.</p><p className="mt-4 font-mono text-xs tracking-wide text-cadet-muted">50 QUESTIONS <span className="px-2">·</span> NO TIME LIMIT <span className="px-2">·</span> REVIEW EVERY RESPONSE</p></div>
          <button onClick={() => start("full")} className="min-h-12 shrink-0 rounded-full bg-cadet-blue px-6 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-cadet-blue-dark">Start full test →</button>
        </div>
      </section>
      <section className="mt-12" aria-labelledby="topics-title">
        <div className="mb-5 flex items-end justify-between"><div><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-muted">Choose a chapter</p><h2 id="topics-title" className="mt-1 font-display text-3xl font-semibold text-cadet-ink">Topic drills</h2></div><span className="font-mono text-xs text-cadet-muted">{topics.length} TOPICS</span></div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {topicCards.map(({ topic, questions, pyq }) => (
            <article key={topic} className="flex min-h-48 flex-col rounded-2xl border border-white bg-white/85 p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card">
              <div className="flex items-start justify-between gap-3"><h3 className="font-display text-xl font-semibold leading-snug text-cadet-ink">{topic}</h3><span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-xs text-cadet-blue">{questions.length}</span></div>
              <p className="mt-2 text-sm text-cadet-muted">{pyq} PYQ · {questions.length - pyq} practice</p>
              <div className="mt-auto flex items-center justify-between border-t border-cadet-line/70 pt-4"><span className="text-xs text-cadet-muted">Topic question set</span><button onClick={() => start("topic", topic)} className="rounded-full px-3 py-2 text-sm font-semibold text-cadet-blue hover:bg-blue-50">Start drill →</button></div>
            </article>
          ))}
        </div>
      </section>
      {history.length > 0 && <section className="mt-12"><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-muted">Your progress</p><h2 className="mt-1 font-display text-2xl font-semibold text-cadet-ink">Recent practice</h2><div className="mt-4 overflow-hidden rounded-2xl border border-white bg-white/90 shadow-soft">{history.slice(0, 5).map((item) => <div key={item.id} className="flex flex-wrap items-center gap-3 border-b border-cadet-line/60 px-5 py-4 last:border-0"><span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-50 text-cadet-green">✓</span><span className="min-w-0 flex-1"><b className="block text-sm text-cadet-ink">{item.mode === "full" ? "Full Numerical mock" : item.topic ?? "Topic drill"}</b><small className="text-cadet-muted">{stableDate(item.completedAt ?? item.startedAt)}</small></span><span className="font-mono text-xs text-cadet-muted">{Object.keys(item.answers).length}/{item.questionIds.length} answered</span></div>)}</div></section>}
    </div>
  );
}

function QuestionSession({ attempt, now, saveLabel, update, onBack, onFinish }: { attempt: AfcatAttempt; now: number; saveLabel: string; update: (change: (current: AfcatAttempt) => AfcatAttempt) => void; onBack: () => void; onFinish: () => void }) {
  const questions = attempt.questionIds.map((id) => questionById.get(id)).filter((question): question is AfcatQuestion => Boolean(question));
  const index = Math.min(attempt.currentIndex, Math.max(0, questions.length - 1));
  const question = questions[index];
  const answered = Object.keys(attempt.answers).length;
  const marked = new Set(attempt.markedIds);
  const elapsed = Math.max(0, Math.floor((now - new Date(attempt.startedAt).getTime()) / 1000));
  const clock = `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;
  const title = attempt.mode === "full" ? "Full Numerical mock" : attempt.topic ?? "Topic drill";

  if (attempt.completedAt) return <Review attempt={attempt} questions={questions} onBack={onBack} />;
  if (!question) return null;

  const move = (next: number) => update((current) => ({ ...current, currentIndex: Math.max(0, Math.min(questions.length - 1, next)) }));
  const select = (choice: number) => update((current) => ({ ...current, answers: { ...current.answers, [question.id]: choice } }));
  const clear = () => update((current) => {
    const answers = { ...current.answers };
    delete answers[question.id];
    return { ...current, answers };
  });
  const toggleMark = () => update((current) => ({ ...current, markedIds: current.markedIds.includes(question.id) ? current.markedIds.filter((id) => id !== question.id) : [...current.markedIds, question.id] }));

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><button onClick={onBack} className="font-mono text-sm text-cadet-muted hover:text-cadet-blue">← Exit to topics</button><div className="flex items-center gap-3 text-xs text-cadet-muted"><span aria-live="polite">{saveLabel}</span><span className="rounded-full border border-white bg-white/80 px-3 py-2 font-mono tabular-nums">◷ {clock}</span></div></div>
      <div className="mb-4 flex items-end justify-between gap-3"><div><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">AFCAT · {attempt.mode === "full" ? "MIXED TEST" : "TOPIC DRILL"}</p><h1 className="mt-1 font-display text-2xl font-semibold text-cadet-ink sm:text-3xl">{title}</h1></div><span className="font-mono text-sm tabular-nums text-cadet-muted">{index + 1} / {questions.length}</span></div>
      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-cadet-blue transition-[width]" style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr),310px]">
        <article className="overflow-hidden rounded-2xl border border-white bg-white shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cadet-line/70 px-5 py-4 sm:px-7"><span className="font-mono text-xs uppercase tracking-wider text-cadet-muted">Question {String(index + 1).padStart(2, "0")} · {question.topic}</span><span className="rounded-full bg-blue-50 px-2.5 py-1 font-mono text-xs text-cadet-blue">{question.kind} · {question.source}</span></div>
          <div className="px-5 py-7 sm:px-8 sm:py-9"><h2 className="whitespace-pre-wrap font-display text-xl font-medium leading-relaxed text-cadet-ink sm:text-2xl">{question.question}</h2><p className="mt-5 font-mono text-xs font-semibold uppercase tracking-wider text-cadet-muted">Choose one response</p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">{question.options.map((option, choice) => { const selected = attempt.answers[question.id] === choice; return <button key={choice} type="button" aria-pressed={selected} onClick={() => select(choice)} className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm leading-relaxed transition ${selected ? "border-cadet-blue bg-blue-50 text-cadet-blue-dark" : "border-cadet-line bg-white text-cadet-ink hover:border-cadet-blue/40 hover:bg-slate-50"}`}><span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-xs ${selected ? "bg-cadet-blue text-white" : "bg-slate-100 text-cadet-muted"}`}>{String.fromCharCode(65 + choice)}</span><span className="flex-1">{option}</span>{selected && <span aria-hidden="true">✓</span>}</button>; })}</div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-cadet-line/70 pt-4"><div className="flex flex-wrap items-center gap-2"><button onClick={toggleMark} className={`rounded-lg border px-3 py-2 text-sm ${marked.has(question.id) ? "border-amber-300 bg-amber-50 text-cadet-amber" : "border-cadet-line text-cadet-muted hover:bg-slate-50"}`}>{marked.has(question.id) ? "⚑ Marked for review" : "⚑ Mark for review"}</button><button disabled={attempt.answers[question.id] === undefined} onClick={clear} className="rounded-lg px-3 py-2 text-sm text-cadet-muted hover:bg-slate-50 disabled:opacity-40">Clear response</button></div><div className="flex items-center gap-2"><button disabled={index === 0} onClick={() => move(index - 1)} className="min-h-10 rounded-full border border-cadet-line px-4 text-sm font-medium text-cadet-muted disabled:opacity-40">Previous</button>{index < questions.length - 1 ? <button onClick={() => move(index + 1)} className="min-h-10 rounded-full bg-cadet-blue px-4 text-sm font-semibold text-white hover:bg-cadet-blue-dark">Save &amp; next →</button> : <button onClick={onFinish} className="min-h-10 rounded-full bg-cadet-blue px-4 text-sm font-semibold text-white hover:bg-cadet-blue-dark">Finish test ✓</button>}</div></div>
          </div>
        </article>
        <aside className="rounded-2xl border border-white bg-white/95 p-4 shadow-soft sm:p-5"><div className="flex items-end justify-between"><div><p className="font-mono text-xs font-semibold uppercase tracking-wider text-cadet-muted">Question map</p><h2 className="mt-1 font-display text-xl font-semibold text-cadet-ink">Your progress</h2></div><span className="font-mono text-xs text-cadet-muted">{answered}/{questions.length}</span></div><div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-xs text-cadet-muted"><span>■ Current</span><span className="text-cadet-green">■ Answered</span><span className="text-cadet-amber">■ Review</span></div><div className="mt-4 grid max-h-[390px] grid-cols-5 gap-2 overflow-y-auto pr-1 sm:grid-cols-6 lg:grid-cols-5">{questions.map((item, itemIndex) => { const isAnswered = attempt.answers[item.id] !== undefined; const isMarked = marked.has(item.id); return <button key={item.id} type="button" aria-label={`Question ${itemIndex + 1}${isAnswered ? ", answered" : ", unanswered"}${isMarked ? ", marked for review" : ""}`} aria-current={itemIndex === index ? "step" : undefined} onClick={() => move(itemIndex)} className={`relative min-h-10 rounded-lg border font-mono text-xs ${itemIndex === index ? "border-cadet-blue bg-cadet-blue text-white" : isMarked ? "border-amber-300 bg-amber-100 text-cadet-amber" : isAnswered ? "border-emerald-300 bg-emerald-100 text-cadet-green" : "border-cadet-line bg-white text-cadet-muted hover:border-cadet-blue"}`}>{String(itemIndex + 1).padStart(2, "0")}{isMarked && <span className="absolute right-1 top-0.5 text-[9px]">⚑</span>}</button>; })}</div><div className="mt-4 border-t border-cadet-line/70 pt-4"><p className="text-sm text-cadet-muted">{questions.length - answered} unanswered · {attempt.markedIds.length} marked</p><button onClick={onFinish} className="mt-3 min-h-10 w-full rounded-full border border-cadet-line text-sm font-semibold text-cadet-ink hover:bg-slate-50">Finish and review</button></div></aside>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-cadet-muted">The supplied question bank has no complete answer key, so practice records your responses without calculating a score.</p>
    </div>
  );
}

function Review({ attempt, questions, onBack }: { attempt: AfcatAttempt; questions: AfcatQuestion[]; onBack: () => void }) {
  const answered = Object.keys(attempt.answers).length;
  const title = attempt.mode === "full" ? "Full Numerical mock" : attempt.topic ?? "Topic drill";
  return <div className="mx-auto max-w-4xl"><button onClick={onBack} className="font-mono text-sm text-cadet-muted hover:text-cadet-blue">← Back to AFCAT topics</button><section className="mt-5 rounded-3xl border border-white bg-white p-6 shadow-card sm:p-9"><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">Session complete</p><h1 className="mt-2 font-display text-4xl font-semibold text-cadet-ink">Practice, reviewed.</h1><p className="mt-2 text-cadet-muted">{title} · {questions.length} questions · {answered} answered · no score calculated</p><div className="mt-5 flex flex-wrap gap-2 text-xs font-medium"><span className="rounded-full bg-emerald-50 px-3 py-2 text-cadet-green">{answered} answered</span><span className="rounded-full bg-blue-50 px-3 py-2 text-cadet-blue">{questions.length - answered} unanswered</span><span className="rounded-full bg-amber-50 px-3 py-2 text-cadet-amber">{attempt.markedIds.length} marked</span></div><p className="mt-5 rounded-xl bg-slate-50 px-4 py-3 text-sm leading-relaxed text-cadet-muted">The question data does not include a complete answer key. Your selected responses are shown without labelling them correct or incorrect.</p><div className="mt-6 space-y-3">{questions.map((question, index) => <details key={question.id} className="rounded-xl border border-cadet-line/80 bg-white px-4 py-3"><summary className="cursor-pointer"><span className="font-mono text-xs font-semibold text-cadet-blue">Q{String(index + 1).padStart(2, "0")}</span><span className="ml-3 font-medium text-cadet-ink">{question.topic}</span><span className="ml-2 text-xs text-cadet-muted">{attempt.answers[question.id] === undefined ? "Not answered" : `Your choice: ${String.fromCharCode(65 + attempt.answers[question.id])}`}</span></summary><p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-cadet-ink">{question.question}</p><div className="mt-3 grid gap-2 sm:grid-cols-2">{question.options.map((option, choice) => <p key={choice} className={`rounded-lg border px-3 py-2 text-sm ${attempt.answers[question.id] === choice ? "border-cadet-blue/40 bg-blue-50 text-cadet-blue-dark" : "border-cadet-line text-cadet-muted"}`}><span className="mr-2 font-mono text-xs">{String.fromCharCode(65 + choice)}.</span>{option}</p>)}</div></details>)}</div></section></div>;
}

function Metric({ value, label }: { value: string | number; label: string }) {
  return <div className="rounded-2xl border border-white bg-white/85 p-4 shadow-soft sm:p-5"><p className="font-display text-3xl font-semibold text-cadet-ink">{value}</p><p className="mt-1 text-sm text-cadet-muted">{label}</p></div>;
}

function stableDate(value: string): string {
  return new Date(value).toISOString().slice(0, 16).replace("T", " · ") + " UTC";
}

function buildFullMock(): AfcatQuestion[] {
  const groups = topics.map((topic) => AFCAT_QUESTIONS.filter((question) => question.topic === topic));
  const selected: AfcatQuestion[] = [];
  for (let round = 0; selected.length < Math.min(50, AFCAT_QUESTIONS.length); round += 1) {
    let any = false;
    for (const group of groups) {
      if (group[round] && selected.length < 50) { selected.push(group[round]); any = true; }
    }
    if (!any) break;
  }
  for (let index = selected.length - 1; index > 0; index -= 1) {
    const random = Math.floor(Math.random() * (index + 1));
    [selected[index], selected[random]] = [selected[random], selected[index]];
  }
  return selected;
}
