import type { Metadata } from "next";
import RoastTimer from "@/components/RoastTimer";

export const metadata: Metadata = {
  title: "Roast Timer & DTR | コーヒー焙煎タイマー",
  description: "Free coffee roasting timer with first-crack logging, DTR and CSV export. 焙煎時間、一次ハゼ、DTRを記録。",
  alternates: { canonical: "/roast-timer" },
};

export default function RoastTimerPage() {
  return <><RoastTimer /></>;
}

