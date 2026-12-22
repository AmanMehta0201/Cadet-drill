import { AppShell } from "@/components/app-shell";
import { requireViewer } from "@/lib/session";

export default async function PracticeLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireViewer();
  return <AppShell guest={viewer.kind === "guest"} name={viewer.kind === "user" ? viewer.user.name : undefined}>{children}</AppShell>;
}
