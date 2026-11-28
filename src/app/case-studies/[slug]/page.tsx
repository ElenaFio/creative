import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cases, caseBySlug } from "../../../lib/content";
import { CaseDetailPage } from "../../../components/pages/CaseDetailPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = caseBySlug(slug);
  if (!item) return {};
  return {
    title: `${item.name} case study`,
    description: item.blurb.en,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!caseBySlug(slug)) notFound();
  return <CaseDetailPage slug={slug} />;
}
