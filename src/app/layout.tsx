import type { Metadata, Viewport } from "next";
import { AuthProvider } from "@/components/auth-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CadetDrill — AFCAT & CDS practice", template: "%s · CadetDrill" },
  description: "AFCAT practice by topic and source paper, plus timed CDS Elementary Mathematics chapter tests.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#eaf0ff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><AuthProvider>{children}</AuthProvider><ThemeToggle /></body></html>;
}
