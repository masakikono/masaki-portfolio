import React from "react";
import Gallery from "@/components/Gallery";

export const metadata = {
  alternates: { canonical: "/portfolio" },
  title: "Portfolio",
  description:
    "Explore Masaki Kono’s photography gallery.",
};

export default function PortfolioPage() {
  return (
    <main className="flex-1 w-full flex flex-col pt-16">
      <div className="py-12">
        <Gallery />
      </div>
    </main>
  );
}

