import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { coffeeGuides, guideUrl } from "@/lib/coffee-guides";
import CoffeeGuideArticle from "@/components/CoffeeGuideArticle";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return coffeeGuides.map(({slug}) => ({slug}));
}
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const guide = coffeeGuides.find(g => g.slug === slug);
  return guide ? {title: guide.en.title, description: guide.ja.description + " " + guide.en.description, alternates:{canonical:guideUrl(guide.slug)}} : {};
}
export default async function Page({params}: Props) {
  const {slug} = await params;
  const guide = coffeeGuides.find(g => g.slug === slug);
  if (!guide) notFound();
  return <CoffeeGuideArticle guide={guide} />;
}
