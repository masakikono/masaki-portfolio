export const metadata = { alternates: { canonical: "/about" } };

import About from "@/components/About";

export default function AboutPage() {
  return (
    <main className="flex-1 w-full pt-16">
      <About />
    </main>
  );
}
