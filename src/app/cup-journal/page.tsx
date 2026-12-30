import ToolGear from "@/components/ToolGear";
import type { Metadata } from "next";
import CupJournal from "@/components/CupJournal";

export const metadata: Metadata = {
  title: "Cup Journal · Cupping Records",
  description: "A free, browser-local coffee cupping journal. Record, compare and export sensory notes. カッピング記録・比較・CSV。",
  alternates: {canonical:"/cup-journal"},
};
export default function CupJournalPage(){return <><CupJournal /><ToolGear kind="cup" /></>;}
