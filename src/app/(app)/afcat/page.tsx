import type { Metadata } from "next";
import { requireViewer } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { AfcatHub } from "./practice";
import type { AfcatAttempt } from "./actions";

export const metadata: Metadata = { title: "AFCAT Numerical Ability" };

function snapshot(row: {
  id: string;
  mode: string;
  topic: string | null;
  questionIds: unknown;
  answers: unknown;
  markedIds: unknown;
  currentIndex: number;
  startedAt: Date;
  completedAt: Date | null;
}): AfcatAttempt | null {
  if (row.mode !== "full" && row.mode !== "topic") return null;
  if (!Array.isArray(row.questionIds) || !Array.isArray(row.markedIds)) return null;
  const answers: Record<string, number> = {};
  if (row.answers && typeof row.answers === "object" && !Array.isArray(row.answers)) {
    for (const [id, choice] of Object.entries(row.answers)) if (typeof choice === "number") answers[id] = choice;
  }
  return {
    id: row.id,
    mode: row.mode,
    topic: row.topic,
    questionIds: row.questionIds.filter((id): id is number => typeof id === "number"),
    answers,
    markedIds: row.markedIds.filter((id): id is number => typeof id === "number"),
    currentIndex: Math.max(0, row.currentIndex),
    startedAt: row.startedAt.toISOString(),
    completedAt: row.completedAt?.toISOString() ?? null,
  };
}

export default async function AfcatPage({ searchParams }: { searchParams: { resume?: string } }) {
  const viewer = await requireViewer();
  let active: AfcatAttempt | null = null;
  let recent: AfcatAttempt[] = [];
  if (viewer.kind === "user" && searchParams.resume === "1") {
    const rows = await prisma.afcatAttempt.findMany({ where: { userId: viewer.user.id }, orderBy: { startedAt: "desc" }, take: 7 });
    active = rows.map(snapshot).find((item) => item && !item.completedAt) ?? null;
    recent = rows.map(snapshot).filter((item): item is AfcatAttempt => Boolean(item?.completedAt)).slice(0, 5);
  } else if (viewer.kind === "user") {
    const rows = await prisma.afcatAttempt.findMany({ where: { userId: viewer.user.id, completedAt: { not: null } }, orderBy: { startedAt: "desc" }, take: 5 });
    recent = rows.map(snapshot).filter((item): item is AfcatAttempt => Boolean(item?.completedAt));
  }
  return <AfcatHub signedIn={viewer.kind === "user"} resumeRequested={searchParams.resume === "1"} initialAttempt={active} recentAttempts={recent} />;
}
