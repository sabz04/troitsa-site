import { notFound } from "next/navigation";
import { SUBPAGES } from "@/data/site";
import { SubPageView } from "@/components/SubPageView";

export function generateStaticParams() {
  return Object.values(SUBPAGES)
    .filter((p) => p.section === "tainstva")
    .map((p) => ({ slug: p.slug }));
}

export default async function TainstvaSubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = SUBPAGES[`tainstva/${slug}`];
  if (!page) notFound();
  return <SubPageView page={page} />;
}
