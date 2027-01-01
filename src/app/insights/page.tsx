import Insights from "@/components/Insights";

export const metadata = {
  alternates: { canonical: "/insights" },
  title: "STORK COFFEE LAB | 抽出・焙煎ガイド",
  description: "Practical coffee brewing, extraction yield and roasting guides in Japanese and English. コーヒー抽出・焙煎の実践ガイド。",
};

export default function InsightsPage() {
  return (
    <main className="flex-1 w-full flex flex-col pt-24 pb-12">
      <Insights />
    </main>
  );
}

