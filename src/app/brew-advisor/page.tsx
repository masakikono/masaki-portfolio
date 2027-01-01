import ToolGear from "@/components/ToolGear";
import type { Metadata } from "next";
import BrewAdvisor from "@/components/BrewAdvisor";

export const metadata: Metadata = {
  title: "Brew Taste Advisor | コーヒー抽出改善",
  description: "Practical next-brew adjustments for sour, bitter, weak or heavy coffee. 無料のハンドドリップ味改善ツール。",
  alternates: { canonical: "/brew-advisor" },
};

export default function BrewAdvisorPage() {
  return <><BrewAdvisor /><ToolGear /></>;
}

