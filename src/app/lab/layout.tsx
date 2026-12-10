import type { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = { robots: {index:false,follow:false} };
export default function LabLayout({children}:{children:ReactNode}) {
 return <main className="min-h-screen bg-[#050a15] text-slate-100 pt-28 pb-20"><div className="max-w-5xl mx-auto px-6">{children}</div></main>;
}
