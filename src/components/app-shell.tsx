"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { clearGuestMode } from "@/lib/guest/store";

export function AppShell({ children, guest, name }: { children: React.ReactNode; guest: boolean; name?: string | null }) {
  const router = useRouter();
  function exit() {
    if (guest) {
      clearGuestMode();
      router.push("/");
      router.refresh();
    } else {
      void signOut({ callbackUrl: "/" });
    }
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-white/80 bg-white/80 shadow-soft backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 font-semibold tracking-tight text-cadet-ink">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-cadet-blue text-lg text-white">✦</span>
            <span>CadetDrill</span>
          </Link>
          <nav className="flex min-w-0 items-center gap-1 sm:gap-2" aria-label="Main navigation">
            <Link href="/practice" className="rounded-full px-3 py-2 text-xs font-medium text-cadet-muted hover:bg-blue-50 hover:text-cadet-blue sm:text-sm">Exams</Link>
            <Link href="/dashboard" className="rounded-full px-3 py-2 text-xs font-medium text-cadet-muted hover:bg-blue-50 hover:text-cadet-blue sm:text-sm">Dashboard</Link>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden max-w-32 truncate text-xs text-cadet-muted sm:inline">{guest ? "Guest mode" : name || "Signed in"}</span>
            <button onClick={exit} className="rounded-full border border-cadet-line bg-white px-3 py-2 text-xs font-medium text-cadet-muted transition hover:border-cadet-blue/40 hover:text-cadet-blue">{guest ? "Exit guest" : "Sign out"}</button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">{children}</main>
      <footer className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 border-t border-cadet-line/70 px-4 py-5 text-xs text-cadet-muted sm:px-6 lg:px-8">
        <span>CadetDrill · AFCAT &amp; CDS practice</span>
        <span>{guest ? "Progress saves on this device" : "Progress syncs to your account"}</span>
      </footer>
    </div>
  );
}
