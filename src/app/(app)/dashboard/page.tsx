import Link from "next/link";
import { getViewer } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { AFCAT_TESTS } from "@/data/afcat-tests";
import { GuestProgress } from "./guest-progress";

export default async function DashboardPage() {
  const viewer = await getViewer();
  const attempts = viewer?.kind === "user"
    ? await prisma.afcatAttempt.findMany({ where: { userId: viewer.user.id }, orderBy: { startedAt: "desc" }, take: 20 })
    : [];
  const active = attempts.find((attempt) => !attempt.completedAt);
  const completed = attempts.filter((attempt) => attempt.completedAt);

  return <div className="mx-auto max-w-6xl">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">YOUR PRACTICE</p><h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-cadet-ink sm:text-5xl">Dashboard</h1><p className="mt-3 max-w-2xl text-cadet-muted">Pick up an in-progress AFCAT test or review your recent practice.</p></div>
      <Link href="/practice" className="rounded-full bg-cadet-blue px-5 py-3 text-sm font-semibold text-white hover:bg-cadet-blue-dark">Choose an exam →</Link>
    </div>

    {viewer?.kind !== "user" && <GuestProgress />}

    {viewer?.kind === "user" && active && <section className="mt-8 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 shadow-soft sm:p-8">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cadet-blue">Continue where you left off</p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-cadet-ink">{active.mode === "full" ? AFCAT_TESTS.find((test) => test.source === active.topic)?.title ?? "AFCAT full test" : active.topic ?? "AFCAT practice"}</h2>
      <p className="mt-2 text-sm text-cadet-muted">{Array.isArray(active.questionIds) ? Object.keys(active.answers as Record<string, unknown>).length : 0} answered · {Array.isArray(active.questionIds) ? active.questionIds.length : 0} questions</p>
      <Link href="/afcat?resume=1" className="mt-5 inline-flex rounded-full bg-cadet-blue px-5 py-3 text-sm font-semibold text-white hover:bg-cadet-blue-dark">Resume test →</Link>
    </section>}

    <section className="mt-9" aria-labelledby="recent-heading">
      <div className="flex items-end justify-between gap-3"><div><p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-muted">HISTORY</p><h2 id="recent-heading" className="mt-1 font-display text-2xl font-semibold text-cadet-ink">Recent sessions</h2></div><span className="text-xs text-cadet-muted">{viewer?.kind === "user" ? "Synced to your account" : "Guest history is saved on this device"}</span></div>
      {completed.length ? <div className="mt-4 overflow-hidden rounded-2xl border border-white bg-white/90 shadow-soft">{completed.map((attempt) => <article key={attempt.id} className="flex flex-wrap items-center gap-3 border-b border-cadet-line/60 px-5 py-4 last:border-0"><span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-50 text-emerald-700">✓</span><div className="min-w-0 flex-1"><h3 className="truncate text-sm font-semibold text-cadet-ink">{attempt.mode === "full" ? AFCAT_TESTS.find((test) => test.source === attempt.topic)?.title ?? "AFCAT full test" : attempt.topic ?? "AFCAT topic practice"}</h3><p className="text-xs text-cadet-muted">{attempt.completedAt?.toLocaleDateString("en-IN", { dateStyle: "medium" })}</p></div><span className="font-mono text-xs text-cadet-muted">{Object.keys(attempt.answers as Record<string, unknown>).length}/{Array.isArray(attempt.questionIds) ? attempt.questionIds.length : 0} answered</span></article>)}</div> : viewer?.kind === "user" ? <div className="mt-4 rounded-2xl border border-dashed border-cadet-line bg-white/70 p-6 text-sm text-cadet-muted">Your completed AFCAT sessions will appear here.<div className="mt-3"><Link href="/practice" className="font-semibold text-cadet-blue hover:underline">Start practising →</Link></div></div> : null}
    </section>

    <div className="mt-8 grid gap-4 sm:grid-cols-2">
      <Link href="/afcat?view=topics" className="rounded-2xl border border-white bg-white/90 p-5 shadow-soft hover:border-cadet-blue/30"><p className="font-mono text-xs uppercase tracking-wider text-cadet-blue">AFCAT</p><h2 className="mt-1 font-display text-xl font-semibold text-cadet-ink">Topic practice</h2><p className="mt-2 text-sm text-cadet-muted">Work on Numerical Ability topics.</p></Link>
      <Link href="/cds" className="rounded-2xl border border-white bg-white/90 p-5 shadow-soft hover:border-cadet-blue/30"><p className="font-mono text-xs uppercase tracking-wider text-emerald-700">CDS</p><h2 className="mt-1 font-display text-xl font-semibold text-cadet-ink">Maths practice</h2><p className="mt-2 text-sm text-cadet-muted">Continue with a timed chapter test.</p></Link>
    </div>
  </div>;
}
