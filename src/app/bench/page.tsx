import React from "react";
import BaristaBench from "@/components/BaristaBench";

export const metadata = {
  title: "EY Calculator | コーヒー抽出率計算",
  description: "Calculate coffee extraction yield from dry dose, beverage mass and TDS. 無料のコーヒー抽出率（EY）計算ツール。",
  alternates: { canonical: "/bench" },
};

export default function BenchPage() {
  return (
    <main className="flex-1 w-full flex flex-col">
      <BaristaBench />
      
    </main>
  );
}

