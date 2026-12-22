import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden px-5 pb-12 pt-6 sm:px-8">
      <header className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/90 bg-white/80 px-4 py-2.5 shadow-soft backdrop-blur-xl sm:px-5">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-cadet-ink"><span className="grid h-9 w-9 place-items-center rounded-full bg-cadet-blue text-white">✦</span>CadetDrill</Link>
        <Link href="/signin?callbackUrl=%2Fafcat" className="rounded-full bg-cadet-blue px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cadet-blue-dark">Start practising →</Link>
      </header>
      <section className="mx-auto grid max-w-6xl items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr,.95fr] lg:gap-14">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cadet-blue">AFCAT · NUMERICAL ABILITY</p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-cadet-ink sm:text-6xl">Practice with purpose.<br /><span className="text-cadet-blue">Fly with confidence.</span></h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cadet-muted">Topic-wise questions from AFCAT papers and practice sets, with a focused mixed mock when you’re ready.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Link href="/signin?callbackUrl=%2Fafcat" className="rounded-full bg-cadet-blue px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-cadet-blue-dark">Open topic dashboard →</Link><Link href="/signin?callbackUrl=%2Fafcat" className="rounded-full border border-cadet-line bg-white px-5 py-3 text-sm font-semibold text-cadet-ink hover:border-cadet-blue/40">Use guest mode</Link></div>
          <div className="mt-8 flex gap-6 text-sm text-cadet-muted"><span><b className="text-lg text-cadet-ink">190</b> questions</span><span><b className="text-lg text-cadet-ink">17</b> topics</span><span>PYQs + practice</span></div>
        </div>
        <div className="rounded-3xl border border-white bg-white/75 p-5 shadow-card sm:p-7">
          <div className="flex items-center justify-between"><span className="font-mono text-xs uppercase tracking-wider text-cadet-muted">Mixed numerical mock</span><span className="rounded-full bg-blue-50 px-3 py-1.5 font-mono text-xs text-cadet-blue">50 Q</span></div>
          <div className="mt-5 rounded-2xl bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 sm:p-7"><span className="text-sm font-semibold text-cadet-blue">ALL TOPICS · MIXED ORDER</span><h2 className="mt-3 font-display text-3xl text-cadet-ink">A little practice, every day.</h2><p className="mt-3 text-sm leading-relaxed text-cadet-muted">Choose a chapter for a focused drill or take a 50-question Numerical Ability mock across the question bank.</p><div className="mt-6 flex items-end justify-between border-t border-blue-100 pt-4"><span className="font-mono text-xs text-cadet-muted">No time limit · saves as you go</span><span className="text-2xl text-cadet-blue">✦</span></div></div>
          <p className="mt-4 text-xs leading-relaxed text-cadet-muted">The supplied question bank does not include a complete answer key, so practice tracks your choices without marking them right or wrong.</p>
        </div>
      </section>
    </main>
  );
}
