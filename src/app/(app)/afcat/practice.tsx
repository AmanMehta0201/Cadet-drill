"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AFCAT_QUESTIONS, type AfcatQuestion } from "@/data/afcat-questions";
import { AFCAT_VERIFIED_ANSWERS } from "@/data/afcat-answer-key";
import { AFCAT_TESTS } from "@/data/afcat-tests";
import { QuestionText } from "@/components/question-text";
import { QuestionVisual } from "@/components/question-visual";
import { ACTIVE_ATTEMPT_KEY, ATTEMPT_HISTORY_KEY } from "@/lib/guest/constants";
import { saveAfcatAttempt, type AfcatAttempt } from "./actions";

const topics = [...new Set(AFCAT_QUESTIONS.filter((question) => question.subject === "Numerical Ability").map((question) => question.topic))].sort((a, b) => a.localeCompare(b));
const questionById = new Map(AFCAT_QUESTIONS.map((question) => [question.id, question]));
const FULL_TEST_DURATION_SECONDS = 2 * 60 * 60;
type HubView = "tests" | "topics";

export function AfcatHub({ signedIn, resumeRequested, initialAttempt, recentAttempts }: { signedIn: boolean; resumeRequested: boolean; initialAttempt: AfcatAttempt | null; recentAttempts: AfcatAttempt[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const viewParam = searchParams.get("view");
  const view: HubView | null = viewParam === "tests" || viewParam === "topics" ? viewParam : null;
  const [attempt, setAttempt] = useState<AfcatAttempt | null>(initialAttempt);
  const [history, setHistory] = useState<AfcatAttempt[]>(recentAttempts);
  const [saveLabel, setSaveLabel] = useState(signedIn ? "Account sync ready" : "Saved on this device");
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (!resumeRequested) return;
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
  }, [signedIn, resumeRequested, initialAttempt]);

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
    const questions = AFCAT_QUESTIONS.filter((question) => question.subject === "Numerical Ability" && question.topic === topic);
    return { topic, questions, pyq: questions.filter((question) => question.kind === "PYQ").length };
  }), []);
  const fullTestCards = useMemo(() => AFCAT_TESTS.map((test) => ({
    ...test,
    questions: AFCAT_QUESTIONS.filter((question) => question.source === test.source).sort((a, b) => a.number - b.number),
  })), []);

  function start(mode: "full" | "topic", target: string | null = null) {
    const selected = mode === "full"
      ? AFCAT_QUESTIONS.filter((question) => question.source === target).sort((a, b) => a.number - b.number)
      : AFCAT_QUESTIONS.filter((question) => question.subject === "Numerical Ability" && question.topic === target);
    if (!selected.length) return;
    setAttempt({
      id: crypto.randomUUID(),
      mode,
      topic: target,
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
  const openView = (next: HubView) => router.push(`${pathname}?view=${next}`, { scroll: false });

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">AFCAT · Numerical Ability</p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-cadet-ink sm:text-5xl">Practice with purpose.</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-cadet-muted">Sit a complete source paper across all subjects, or drill Numerical Ability by topic.</p>
        </div>
        <span className="rounded-full border border-white bg-white/75 px-4 py-2 text-sm text-cadet-muted shadow-soft">{signedIn ? "Progress syncs to your account" : "Guest · saved on this device"}</span>
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <Metric value={AFCAT_QUESTIONS.length} label="Questions" />
        <Metric value={topics.length} label="Topics" />
        <Metric value={`${pyqCount} / ${practiceCount}`} label="PYQ / practice" />
      </div>

      {!view && (
        <section className="mt-10" aria-label="Choose practice mode">
          <div className="mb-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-muted">Choose a mode</p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-cadet-ink">What would you like to practise?</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <button type="button" onClick={() => openView("tests")} className="group flex min-h-56 flex-col rounded-3xl border border-white bg-white/90 p-6 text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-lg sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-2xl text-cadet-blue">▤</span>
                <span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-xs text-cadet-blue">{fullTestCards.length} PAPERS</span>
              </div>
              <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cadet-blue">One paper per test</p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-cadet-ink">Full tests</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-cadet-muted">Practise every question from one source paper, across all exam subjects.</p>
              <span className="mt-auto pt-6 text-sm font-semibold text-cadet-blue group-hover:underline">Open full tests →</span>
            </button>
            <button type="button" onClick={() => openView("topics")} className="group flex min-h-56 flex-col rounded-3xl border border-white bg-white/90 p-6 text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-lg sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-2xl text-cadet-ink">◫</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs text-cadet-muted">{topics.length} TOPICS</span>
              </div>
              <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cadet-muted">Choose a chapter</p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-cadet-ink">Topic drills</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-cadet-muted">Focus on one topic across every source. Good for building speed where you need it most.</p>
              <span className="mt-auto pt-6 text-sm font-semibold text-cadet-blue group-hover:underline">Open topic drills →</span>
            </button>
          </div>
        </section>
      )}

      {view && (
        <div className="mt-8">
          <button type="button" onClick={() => router.push(pathname, { scroll: false })} className="font-mono text-sm text-cadet-muted hover:text-cadet-blue">← Choose a different mode</button>
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Practice mode">
            <button type="button" role="tab" aria-selected={view === "tests"} onClick={() => openView("tests")} className={`min-h-10 rounded-full px-4 text-sm font-semibold transition ${view === "tests" ? "bg-cadet-blue text-white shadow-sm" : "border border-white bg-white/80 text-cadet-muted hover:border-cadet-blue/40 hover:text-cadet-ink"}`}>Full tests</button>
            <button type="button" role="tab" aria-selected={view === "topics"} onClick={() => openView("topics")} className={`min-h-10 rounded-full px-4 text-sm font-semibold transition ${view === "topics" ? "bg-cadet-blue text-white shadow-sm" : "border border-white bg-white/80 text-cadet-muted hover:border-cadet-blue/40 hover:text-cadet-ink"}`}>Topic drills</button>
          </div>
        </div>
      )}

      {view === "tests" && <section className="mt-8" aria-labelledby="full-tests-title">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">One paper per test · no mixed sets</p><h2 id="full-tests-title" className="mt-1 font-display text-3xl font-semibold text-cadet-ink">Full tests</h2></div><span className="font-mono text-xs text-cadet-muted">{fullTestCards.length} SOURCE SETS</span></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {fullTestCards.map((test) => (
            <article key={test.source} className="flex min-h-44 flex-col rounded-2xl border border-white bg-white/90 p-5 shadow-soft">
              <div className="flex items-start justify-between gap-3"><div><p className="font-mono text-[11px] uppercase tracking-wider text-cadet-blue">{test.kind === "Practice" ? "Practice paper" : "Previous paper"}</p><h3 className="mt-1 font-display text-xl font-semibold text-cadet-ink">{test.title}</h3></div><span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-xs text-cadet-blue">{test.questions.length}</span></div>
              <p className="mt-2 text-sm text-cadet-muted">{test.questions.length ? `${test.questions.length} questions · all subjects · 2 hours` : "No questions are available for this source yet."}</p>
              <button disabled={!test.questions.length} onClick={() => start("full", test.source)} className="mt-auto min-h-10 self-start rounded-full bg-cadet-blue px-4 text-sm font-semibold text-white hover:bg-cadet-blue-dark disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500">{test.questions.length ? "Start this test →" : "No questions available"}</button>
            </article>
          ))}
        </div>
      </section>}

      {view === "topics" && <section className="mt-8" aria-labelledby="topics-title">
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
      </section>}

      {!attempt && history.length > 0 && <section className="mt-12"><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-muted">Your progress</p><h2 className="mt-1 font-display text-2xl font-semibold text-cadet-ink">Recent practice</h2><div className="mt-4 overflow-hidden rounded-2xl border border-white bg-white/90 shadow-soft">{history.slice(0, 5).map((item) => <div key={item.id} className="flex flex-wrap items-center gap-3 border-b border-cadet-line/60 px-5 py-4 last:border-0"><span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-50 text-cadet-green">✓</span><span className="min-w-0 flex-1"><b className="block text-sm text-cadet-ink">{item.mode === "full" ? AFCAT_TESTS.find((test) => test.source === item.topic)?.title ?? item.topic ?? "Full test" : item.topic ?? "Topic drill"}</b><small className="text-cadet-muted">{stableDate(item.completedAt ?? item.startedAt)}</small></span><span className="font-mono text-xs text-cadet-muted">{Object.keys(item.answers).length}/{item.questionIds.length} answered</span></div>)}</div></section>}
    </div>
  );
}

function QuestionSession({ attempt, now, saveLabel, update, onBack, onFinish }: { attempt: AfcatAttempt; now: number; saveLabel: string; update: (change: (current: AfcatAttempt) => AfcatAttempt) => void; onBack: () => void; onFinish: () => void }) {
  const questions = attempt.questionIds.map((id) => questionById.get(id)).filter((question): question is AfcatQuestion => Boolean(question));
  const index = Math.min(attempt.currentIndex, Math.max(0, questions.length - 1));
  const question = questions[index];
  const answered = Object.keys(attempt.answers).length;
  const marked = new Set(attempt.markedIds);
  const sourcePdf = question ? AFCAT_TESTS.find((test) => test.source === question.source)?.pdf : null;
  const needsSourceVisual = Boolean(question && (/figure|diagram|image|picture|pattern|dots/i.test(question.question) || (question.options.length === 4 && question.options.every((option) => /^[A-D]$/i.test(option.trim())))));
  const paperFigureHref = question?.sourcePage && sourcePdf ? `/papers/${sourcePdf}#page=${question.sourcePage}&view=FitH` : undefined;
  const elapsed = Math.max(0, Math.floor((now - new Date(attempt.startedAt).getTime()) / 1000));
  const timeValue = attempt.mode === "full" ? Math.max(0, FULL_TEST_DURATION_SECONDS - elapsed) : elapsed;
  const clock = attempt.mode === "full"
    ? `${String(Math.floor(timeValue / 3600)).padStart(2, "0")}:${String(Math.floor(timeValue / 60) % 60).padStart(2, "0")}:${String(timeValue % 60).padStart(2, "0")}`
    : `${String(Math.floor(timeValue / 60)).padStart(2, "0")}:${String(timeValue % 60).padStart(2, "0")}`;
  const title = attempt.mode === "full" ? `${AFCAT_TESTS.find((test) => test.source === attempt.topic)?.title ?? attempt.topic} · full test` : attempt.topic ?? "Topic drill";

  useEffect(() => {
    if (attempt.mode === "full" && !attempt.completedAt && elapsed >= FULL_TEST_DURATION_SECONDS) onFinish();
  }, [attempt.mode, attempt.completedAt, elapsed, onFinish]);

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
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><button onClick={onBack} className="font-mono text-sm text-cadet-muted hover:text-cadet-blue">← Exit session</button><div className="flex items-center gap-3 text-xs text-cadet-muted"><span aria-live="polite">{saveLabel}</span><span className="rounded-full border border-white bg-white/80 px-3 py-2 font-mono tabular-nums">◷ {attempt.mode === "full" ? "Time left" : "Elapsed"} {clock}</span></div></div>
      <div className="mb-4 flex items-end justify-between gap-3"><div><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">AFCAT · {attempt.mode === "full" ? "PAPER TEST" : "TOPIC DRILL"}</p><h1 className="mt-1 font-display text-2xl font-semibold text-cadet-ink sm:text-3xl">{title}</h1></div><span className="font-mono text-sm tabular-nums text-cadet-muted">{index + 1} / {questions.length}</span></div>
      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-cadet-blue transition-[width]" style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr),310px]">
        <article className="overflow-hidden rounded-2xl border border-white bg-white shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cadet-line/70 px-5 py-4 sm:px-7"><span className="font-mono text-xs uppercase tracking-wider text-cadet-muted">Question {String(index + 1).padStart(2, "0")} · Paper Q{question.number} · {question.subject === "Numerical Ability" ? question.topic : "Full paper"}</span><span className="rounded-full bg-blue-50 px-2.5 py-1 font-mono text-xs text-cadet-blue">{question.kind} · {question.source}</span></div>
          {question.sourcePage && sourcePdf && <div className="border-b border-cadet-line/70 px-5 py-2 text-right sm:px-7"><a href={`/papers/${sourcePdf}#page=${question.sourcePage}`} target="_blank" rel="noreferrer" className="text-xs font-medium text-cadet-blue hover:underline">Open original paper · page {question.sourcePage} ↗</a></div>}
          <div className="px-5 py-7 sm:px-8 sm:py-9"><h2 className="whitespace-pre-wrap font-display text-xl font-medium leading-relaxed text-cadet-ink sm:text-2xl"><QuestionText text={question.question}/></h2>{(question.figure || (needsSourceVisual && paperFigureHref)) && <QuestionVisual image={question.figure} paperHref={question.figure ? undefined : paperFigureHref} questionNumber={question.number}/>}<p className="mt-5 font-mono text-xs font-semibold uppercase tracking-wider text-cadet-muted">Choose one response</p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">{question.options.map((option, choice) => { const selected = attempt.answers[question.id] === choice; return <button key={choice} type="button" aria-pressed={selected} onClick={() => select(choice)} className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm leading-relaxed transition ${selected ? "border-cadet-blue bg-blue-50 text-cadet-blue-dark" : "border-cadet-line bg-white text-cadet-ink hover:border-cadet-blue/40 hover:bg-slate-50"}`}><span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-xs ${selected ? "bg-cadet-blue text-white" : "bg-slate-100 text-cadet-muted"}`}>{String.fromCharCode(65 + choice)}</span><span className="flex-1">{option}</span>{selected && <span aria-hidden="true">✓</span>}</button>; })}</div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-cadet-line/70 pt-4"><div className="flex flex-wrap items-center gap-2"><button onClick={toggleMark} className={`rounded-lg border px-3 py-2 text-sm ${marked.has(question.id) ? "border-amber-300 bg-amber-50 text-cadet-amber" : "border-cadet-line text-cadet-muted hover:bg-slate-50"}`}>{marked.has(question.id) ? "⚑ Marked for review" : "⚑ Mark for review"}</button><button disabled={attempt.answers[question.id] === undefined} onClick={clear} className="rounded-lg px-3 py-2 text-sm text-cadet-muted hover:bg-slate-50 disabled:opacity-40">Clear response</button></div><div className="flex items-center gap-2"><button disabled={index === 0} onClick={() => move(index - 1)} className="min-h-10 rounded-full border border-cadet-line px-4 text-sm font-medium text-cadet-muted disabled:opacity-40">Previous</button>{index < questions.length - 1 ? <button onClick={() => move(index + 1)} className="min-h-10 rounded-full bg-cadet-blue px-4 text-sm font-semibold text-white hover:bg-cadet-blue-dark">Save &amp; next →</button> : <button onClick={onFinish} className="min-h-10 rounded-full bg-cadet-blue px-4 text-sm font-semibold text-white hover:bg-cadet-blue-dark">Finish test ✓</button>}</div></div>
          </div>
        </article>
        <aside className="rounded-2xl border border-white bg-white/95 p-4 shadow-soft sm:p-5"><div className="flex items-end justify-between"><div><p className="font-mono text-xs font-semibold uppercase tracking-wider text-cadet-muted">Question map</p><h2 className="mt-1 font-display text-xl font-semibold text-cadet-ink">Your progress</h2></div><span className="font-mono text-xs text-cadet-muted">{answered}/{questions.length}</span></div><div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-xs text-cadet-muted"><span>■ Current</span><span className="text-cadet-green">■ Answered</span><span className="text-cadet-amber">■ Review</span></div><div className="mt-4 grid max-h-[390px] grid-cols-5 gap-2 overflow-y-auto pr-1 sm:grid-cols-6 lg:grid-cols-5">{questions.map((item, itemIndex) => { const isAnswered = attempt.answers[item.id] !== undefined; const isMarked = marked.has(item.id); return <button key={item.id} type="button" aria-label={`Question ${itemIndex + 1}${isAnswered ? ", answered" : ", unanswered"}${isMarked ? ", marked for review" : ""}`} aria-current={itemIndex === index ? "step" : undefined} onClick={() => move(itemIndex)} className={`relative min-h-10 rounded-lg border font-mono text-xs ${itemIndex === index ? "border-cadet-blue bg-cadet-blue text-white" : isMarked ? "border-amber-300 bg-amber-100 text-cadet-amber" : isAnswered ? "border-emerald-300 bg-emerald-100 text-cadet-green" : "border-cadet-line bg-white text-cadet-muted hover:border-cadet-blue"}`}>{String(itemIndex + 1).padStart(2, "0")}{isMarked && <span className="absolute right-1 top-0.5 text-[9px]">⚑</span>}</button>; })}</div><div className="mt-4 border-t border-cadet-line/70 pt-4"><p className="text-sm text-cadet-muted">{questions.length - answered} unanswered · {attempt.markedIds.length} marked</p><button onClick={onFinish} className="mt-3 min-h-10 w-full rounded-full border border-cadet-line text-sm font-semibold text-cadet-ink hover:bg-slate-50">Finish and review</button></div></aside>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-cadet-muted">Questions stay within the selected topic or source paper. Answers save as you go.</p>
    </div>
  );
}

function Review({ attempt, questions, onBack }: { attempt: AfcatAttempt; questions: AfcatQuestion[]; onBack: () => void }) {
  const answered = Object.keys(attempt.answers).length;
  const title = attempt.mode === "full" ? `${AFCAT_TESTS.find((test) => test.source === attempt.topic)?.title ?? attempt.topic} · full test` : attempt.topic ?? "Topic drill";
  const answerFor = (question: AfcatQuestion) => AFCAT_VERIFIED_ANSWERS[`${question.source}:${question.number}`];
  const scoredQuestions = questions.filter((question) => answerFor(question) !== undefined);
  const correct = scoredQuestions.filter((question) => attempt.answers[question.id] === answerFor(question)).length;
  const incorrect = scoredQuestions.filter((question) => attempt.answers[question.id] !== undefined && attempt.answers[question.id] !== answerFor(question)).length;
  const unansweredScored = scoredQuestions.length - correct - incorrect;
  const score = correct * 3 - incorrect;
  const unscored = questions.length - scoredQuestions.length;
  return <div className="mx-auto max-w-4xl"><button onClick={onBack} className="font-mono text-sm text-cadet-muted hover:text-cadet-blue">← Back to practice</button><section className="mt-5 rounded-3xl border border-white bg-white p-6 shadow-card sm:p-9"><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">Session complete</p><h1 className="mt-2 font-display text-4xl font-semibold text-cadet-ink">Your score</h1><p className="mt-2 text-cadet-muted">{title} · {questions.length} questions · {answered} answered</p><div className="mt-5 grid gap-3 sm:grid-cols-2"><div className="rounded-2xl bg-blue-50 p-5"><p className="font-mono text-xs font-semibold uppercase tracking-wider text-cadet-blue">Verified score · AFCAT marking</p><p className="mt-2 font-display text-4xl font-semibold tabular-nums text-cadet-ink">{scoredQuestions.length ? `${score} / ${scoredQuestions.length * 3}` : "—"}</p><p className="mt-1 text-sm text-cadet-muted">+3 correct · −1 incorrect · 0 unanswered</p></div><div className="rounded-2xl bg-slate-50 p-5"><p className="font-mono text-xs font-semibold uppercase tracking-wider text-cadet-muted">Answer key coverage</p><p className="mt-2 font-display text-3xl font-semibold tabular-nums text-cadet-ink">{scoredQuestions.length} / {questions.length}</p><p className="mt-1 text-sm text-cadet-muted">{unscored ? `${unscored} questions are not scored because their key is not verified.` : "Every question in this session has a verified key."}</p></div></div><div className="mt-4 flex flex-wrap gap-2 text-xs font-medium"><span className="rounded-full bg-emerald-50 px-3 py-2 text-cadet-green">{correct} correct</span><span className="rounded-full bg-rose-50 px-3 py-2 text-rose-700">{incorrect} incorrect</span><span className="rounded-full bg-blue-50 px-3 py-2 text-cadet-blue">{unansweredScored} unanswered with key</span><span className="rounded-full bg-amber-50 px-3 py-2 text-cadet-amber">{attempt.markedIds.length} marked</span></div><div className="mt-6 space-y-3">{questions.map((question, index) => { const correctAnswer = answerFor(question); const selectedAnswer = attempt.answers[question.id]; return <details key={question.id} className="rounded-xl border border-cadet-line/80 bg-white px-4 py-3"><summary className="cursor-pointer"><span className="font-mono text-xs font-semibold text-cadet-blue">Q{String(index + 1).padStart(2, "0")}</span><span className="ml-3 font-medium text-cadet-ink">{question.subject === "Numerical Ability" ? question.topic : "Full paper"}</span><span className={`ml-2 text-xs ${correctAnswer === undefined ? "text-cadet-muted" : selectedAnswer === correctAnswer ? "text-cadet-green" : selectedAnswer === undefined ? "text-cadet-muted" : "text-rose-700"}`}>{correctAnswer === undefined ? "Not scored · key unavailable" : selectedAnswer === correctAnswer ? "Correct · +3" : selectedAnswer === undefined ? "Not answered · 0" : "Incorrect · −1"}</span></summary><p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-cadet-ink"><QuestionText text={question.question}/></p>{question.figure && <a href={question.figure} target="_blank" rel="noreferrer" className="mt-3 block w-fit max-w-full" aria-label={`Open reference figure for question ${question.number}`}><img src={question.figure} alt={`Figure for question ${question.number}`} className="max-h-[620px] max-w-full rounded-lg border border-cadet-line object-contain object-left"/></a>}<div className="mt-3 grid gap-2 sm:grid-cols-2">{question.options.map((option, choice) => { const isCorrect = correctAnswer === choice; const isSelected = selectedAnswer === choice; return <p key={choice} className={`rounded-lg border px-3 py-2 text-sm ${isCorrect ? "border-emerald-300 bg-emerald-50 text-cadet-green" : isSelected ? "border-rose-300 bg-rose-50 text-rose-700" : "border-cadet-line text-cadet-muted"}`}><span className="mr-2 font-mono text-xs">{String.fromCharCode(65 + choice)}.</span>{option}{isCorrect && <span className="ml-2 text-xs font-semibold">Correct answer</span>}{isSelected && !isCorrect && <span className="ml-2 text-xs font-semibold">Your answer</span>}</p>; })}</div></details>; })}</div></section></div>;
}

function Metric({ value, label }: { value: string | number; label: string }) {
  return <div className="rounded-2xl border border-white bg-white/85 p-4 shadow-soft sm:p-5"><p className="font-display text-3xl font-semibold text-cadet-ink">{value}</p><p className="mt-1 text-sm text-cadet-muted">{label}</p></div>;
}

function stableDate(value: string): string {
  return new Date(value).toISOString().slice(0, 16).replace("T", " · ") + " UTC";
}
