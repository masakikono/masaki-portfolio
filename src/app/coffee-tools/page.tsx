import type { Metadata } from "next";
import CoffeeTools from "@/components/CoffeeTools";

export const metadata: Metadata = {
  title: "Coffee Tools | 無料コーヒーツール",
  description: "Free coffee brewing and roasting tools: extraction yield calculator, roast timer, taste advisor and cupping journal. 無料・登録不要で抽出率計算、焙煎、カッピングを記録。",
  alternates: { canonical: "/coffee-tools" },
};

export default function CoffeeToolsPage() {
  return <CoffeeTools />;
}
