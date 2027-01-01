import Contact from "@/components/Contact";

export const metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Contact Masaki Kono by email, LinkedIn or Instagram about coffee, web design and collaborations.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 w-full pt-16">
      <Contact />
    </main>
  );
}

