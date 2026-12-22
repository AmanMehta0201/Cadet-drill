import type { Metadata, Viewport } from "next";
import { AuthProvider } from "@/components/auth-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CadetDrill — AFCAT practice", template: "%s · CadetDrill" },
  description: "Topic-wise AFCAT Numerical Ability practice and mixed mock tests.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#eaf0ff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><AuthProvider>{children}</AuthProvider></body></html>;
}
