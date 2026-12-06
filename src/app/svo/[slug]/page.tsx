import { notFound } from "next/navigation";
import { SUBPAGES } from "@/data/site";
import { SubPageView } from "@/components/SubPageView";

export function generateStaticParams() {
  return Object.values(SUBPAGES)
    .filter((p) => p.section === "svo")
    .map((p) => ({ slug: p.slug }));
}

export default async function SvoSubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = SUBPAGES[`svo/${slug}`];
  if (!page) notFound();
  return <SubPageView page={page} />;
}
