import type { Metadata } from "next";
import Members from "@/components/Members";
export const metadata:Metadata={title:"STORK Coffee | My journal",robots:{index:false,follow:false}};
export default function Page(){return <Members/>}
