import { notFound } from "next/navigation";
import { showServices } from "@/lib/services";

export const metadata = showServices ? {
  alternates: { canonical: "/products" },
  title: "Services",
  description:
    "Explore AI-assisted website design for cafés and roasters, or book a 30-minute consultation with Masaki Kono about working abroad.",
} : {};

export default function ProductsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  if (!showServices) notFound();
  return children;
}

