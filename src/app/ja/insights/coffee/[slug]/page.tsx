import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { coffeeGuides } from "@/lib/coffee-guides";
import { guideMetadata, guideJsonLd } from "@/lib/guide-metadata";
import CoffeeGuideArticle from "@/components/CoffeeGuideArticle";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return coffeeGuides.map(({slug}) => ({slug}));
}
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const guide = coffeeGuides.find(g => g.slug === slug);
  return guide ? guideMetadata(guide, "ja") : {};
}
export default async function Page({params}: Props) {
  const {slug} = await params;
  const guide = coffeeGuides.find(g => g.slug === slug);
  if (!guide) notFound();
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:guideJsonLd(guide,"ja")}}/><CoffeeGuideArticle guide={guide} locale="ja" /></>;
}
