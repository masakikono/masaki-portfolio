import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GearOverview } from "@/components/RecommendedGear";
export const metadata: Metadata = {title:"Recommended Brewing Gear",description:"Four coffee brewers selected by Masaki Kono, with practical brewing guides.",alternates:{canonical:"/coffee-tools/gear"}};
export default function Page(){
  if(!["live","preview"].includes(process.env.NEXT_PUBLIC_GEAR_MODE??""))notFound();
  return <GearOverview/>;
}
