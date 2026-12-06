import { notFound } from "next/navigation";
import { SUBPAGES } from "@/data/site";
import { SubPageView } from "@/components/SubPageView";

export function generateStaticParams() {
  return Object.values(SUBPAGES)
    .filter((p) => p.section === "o-hrame")
    .map((p) => ({ slug: p.slug }));
}

export default async function OHrameSubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = SUBPAGES[`o-hrame/${slug}`];
  if (!page) notFound();
  return <SubPageView page={page} />;
}
