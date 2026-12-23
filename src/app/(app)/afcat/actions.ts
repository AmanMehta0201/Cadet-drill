"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { AFCAT_QUESTIONS } from "@/data/afcat-questions";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export type AfcatAttempt = {
  id: string;
  mode: "topic" | "full";
  topic: string | null;
  questionIds: number[];
  answers: Record<string, number>;
  markedIds: number[];
  currentIndex: number;
  startedAt: string;
  completedAt: string | null;
};

const byId = new Map(AFCAT_QUESTIONS.map((question) => [question.id, question]));

export async function saveAfcatAttempt(attempt: AfcatAttempt): Promise<void> {
  const user = await requireUser();
  if (!attempt.id || attempt.id.length > 100) throw new Error("Invalid attempt id");
  if (attempt.mode !== "topic" && attempt.mode !== "full") throw new Error("Invalid attempt mode");
  if (!Array.isArray(attempt.questionIds) || attempt.questionIds.length < 1 || attempt.questionIds.length > AFCAT_QUESTIONS.length) {
    throw new Error("Invalid question list");
  }
  const ids = [...new Set(attempt.questionIds)];
  if (ids.length !== attempt.questionIds.length || ids.some((id) => !byId.has(id))) throw new Error("Unknown question id");
  const included = new Set(ids);
  if (!Number.isInteger(attempt.currentIndex) || attempt.currentIndex < 0 || attempt.currentIndex >= ids.length) throw new Error("Invalid question position");
  for (const [idText, choice] of Object.entries(attempt.answers)) {
    const id = Number(idText);
    const question = byId.get(id);
    if (!included.has(id) || !question || !Number.isInteger(choice) || choice < 0 || choice >= question.options.length) throw new Error("Invalid answer state");
  }
  if (attempt.markedIds.some((id) => !included.has(id))) throw new Error("Invalid review state");
  if (attempt.mode === "topic" && (!attempt.topic || ids.some((id) => byId.get(id)?.topic !== attempt.topic))) throw new Error("Topic mismatch");
  if (attempt.mode === "full") {
    const sourceQuestions = AFCAT_QUESTIONS.filter((question) => question.source === attempt.topic).sort((a, b) => a.number - b.number);
    const includedQuestions = ids.map((id) => byId.get(id));
    const questionNumbers = includedQuestions.map((question) => question?.number ?? -1);
    if (!attempt.topic || sourceQuestions.length === 0 || includedQuestions.some((question) => question?.source !== attempt.topic) || questionNumbers.some((number, index) => index > 0 && number < questionNumbers[index - 1])) {
      throw new Error("Invalid source test");
    }
  }

  const old = await prisma.afcatAttempt.findUnique({ where: { id: attempt.id }, select: { userId: true } });
  if (old && old.userId !== user.id) throw new Error("Attempt not found");
  const startedAt = new Date(attempt.startedAt);
  const completedAt = attempt.completedAt ? new Date(attempt.completedAt) : null;
  if (Number.isNaN(startedAt.getTime()) || (completedAt && Number.isNaN(completedAt.getTime()))) throw new Error("Invalid session date");

  const data = {
    mode: attempt.mode,
    topic: attempt.topic,
    questionIds: ids as Prisma.InputJsonValue,
    answers: attempt.answers as Prisma.InputJsonValue,
    markedIds: attempt.markedIds as Prisma.InputJsonValue,
    currentIndex: attempt.currentIndex,
    startedAt,
    completedAt,
  };
  await prisma.afcatAttempt.upsert({
    where: { id: attempt.id },
    create: { id: attempt.id, userId: user.id, ...data },
    update: data,
  });
  revalidatePath("/afcat");
}
