import type { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = { robots: {index:false,follow:false} };
export default function LabLayout({children}:{children:ReactNode}) {
 return <main className="min-h-screen bg-[#F8F7F3] text-[#30343B] font-normal pt-28 pb-20"><div className="max-w-5xl mx-auto px-5 sm:px-8 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-2 [&_select:focus-visible]:outline-2">{children}</div></main>;
}
