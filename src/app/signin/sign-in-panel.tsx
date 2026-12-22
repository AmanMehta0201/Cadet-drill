"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { enterGuestMode } from "@/lib/guest/store";

export function SignInPanel({ callbackUrl, hasGitHub, hasGoogle }: { callbackUrl: string; hasGitHub: boolean; hasGoogle: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  return (
    <div className="mt-7 flex flex-col gap-3">
      <button disabled={loading} onClick={() => { setLoading(true); enterGuestMode(); router.push(callbackUrl); router.refresh(); }} className="min-h-12 rounded-xl bg-cadet-blue px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-cadet-blue-dark disabled:opacity-60">
        {loading ? "Opening practice…" : "Continue as guest →"}
      </button>
      {(hasGitHub || hasGoogle) && <div className="my-2 flex items-center gap-3 text-xs text-cadet-muted"><span className="h-px flex-1 bg-cadet-line" />or sign in<span className="h-px flex-1 bg-cadet-line" /></div>}
      {hasGoogle && <button onClick={() => void signIn("google", { callbackUrl })} className="min-h-12 rounded-xl border border-cadet-line bg-white px-5 text-sm font-semibold text-cadet-ink hover:border-cadet-blue/40">Continue with Google</button>}
      {hasGitHub && <button onClick={() => void signIn("github", { callbackUrl })} className="min-h-12 rounded-xl border border-cadet-line bg-white px-5 text-sm font-semibold text-cadet-ink hover:border-cadet-blue/40">Continue with GitHub</button>}
      <p className="mt-3 text-xs leading-relaxed text-cadet-muted">Guest answers stay in this browser. Signed-in attempts sync to your PostgreSQL account.</p>
    </div>
  );
}
