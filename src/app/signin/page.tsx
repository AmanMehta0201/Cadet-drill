import type { Metadata } from "next";
import Link from "next/link";
import { safeCallbackUrl } from "@/lib/redirects";
import { SignInPanel } from "./sign-in-panel";

export const metadata: Metadata = { title: "Start practising" };

export default function SignInPage({ searchParams }: { searchParams: { callbackUrl?: string | string[] } }) {
  const callbackUrl = safeCallbackUrl(searchParams.callbackUrl);
  const hasGitHub = Boolean(process.env.GITHUB_ID && process.env.GITHUB_SECRET);
  const hasGoogle = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-cadet-ink p-12 text-white lg:flex">
        <Link href="/" className="flex items-center gap-2.5 font-semibold"><span className="grid h-9 w-9 place-items-center rounded-full bg-cadet-blue">✦</span>CadetDrill</Link>
        <div><p className="font-mono text-xs uppercase tracking-[0.22em] text-blue-200">AFCAT · CDS · MORE TO COME</p><h1 className="mt-4 max-w-md font-display text-4xl leading-tight">One clear question at a time.</h1><p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">Guest practice saves on this device. Sign in when you want your AFCAT attempts stored with your account.</p></div>
        <p className="font-mono text-xs text-slate-400">EXAM TRACKS · FOCUSED PRACTICE · REVIEW</p>
      </aside>
      <section className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <Link href="/" className="text-sm font-semibold text-cadet-blue">← CadetDrill home</Link>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-cadet-blue">Start your session</p>
          <h2 className="mt-2 font-display text-4xl text-cadet-ink">Choose how to practise.</h2>
          <p className="mt-3 text-sm leading-relaxed text-cadet-muted">Continue as a guest, or sign in to sync progress across devices.</p>
          <SignInPanel callbackUrl={callbackUrl} hasGitHub={hasGitHub} hasGoogle={hasGoogle} />
        </div>
      </section>
    </main>
  );
}
