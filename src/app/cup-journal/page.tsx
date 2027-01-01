import type { Metadata } from "next";
import CupJournal from "@/components/CupJournal";

export const metadata: Metadata = {
  title: "Cupping Journal | コーヒーカッピング記録",
  description: "Record and compare coffee sensory evaluations and export CSV. 無料のカッピング記録ツール。",
  alternates: {canonical:"/cup-journal"},
};
export default function CupJournalPage(){return <><CupJournal /></>;}

