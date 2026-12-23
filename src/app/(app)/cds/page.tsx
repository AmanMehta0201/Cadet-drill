import type { Metadata } from "next";
import { CdsPractice } from "./practice";

export const metadata: Metadata = { title: "CDS Elementary Mathematics" };

export default function CdsPage() {
  return <CdsPractice />;
}
