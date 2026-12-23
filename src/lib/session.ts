import { cookies } from "next/headers";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { GUEST_COOKIE } from "@/lib/guest/constants";

export type SessionUser = { id: string; name?: string | null; email?: string | null; image?: string | null };
export type Viewer = { kind: "user"; user: SessionUser } | { kind: "guest" };

export async function getViewer(): Promise<Viewer | null> {
  // Guest practice must work without requiring the OAuth or database session path.
  if (cookies().get(GUEST_COOKIE)?.value === "1") return { kind: "guest" };
  const session = await getServerSession(authOptions);
  const user = session?.user as SessionUser | undefined;
  if (user?.id) return { kind: "user", user };
  return null;
}

export async function requireViewer(): Promise<Viewer> {
  const viewer = await getViewer();
  if (!viewer) redirect("/signin");
  return viewer;
}

export async function requireUser(): Promise<SessionUser> {
  const viewer = await getViewer();
  if (!viewer || viewer.kind !== "user") redirect("/signin");
  return viewer.user;
}
