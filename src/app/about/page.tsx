import About from "@/components/About";

export const metadata = { alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <main className="flex-1 w-full pt-16">
      <About />
    </main>
  );
}

