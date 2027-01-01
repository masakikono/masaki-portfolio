import type { Metadata } from "next";
import CafeDemo from "@/components/CafeDemo";
import { notFound } from "next/navigation";
import { showServices } from "@/lib/services";

export const metadata:Metadata = {
  title:"Cafe website design example",
  description:"A fictional cafe website design demonstration by Masaki Kono.",
  alternates:{canonical:"/products/cafe-demo"},
  robots:{index:false,follow:false},
};
export default function CafeDemoPage(){
  if(!showServices) notFound();
  return <CafeDemo/>;
}
