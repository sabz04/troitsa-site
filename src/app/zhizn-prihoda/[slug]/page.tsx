import { notFound } from "next/navigation";
import { SUBPAGES } from "@/data/site";
import { SubPageView } from "@/components/SubPageView";

export function generateStaticParams() {
  return Object.values(SUBPAGES)
    .filter((p) => p.section === "zhizn-prihoda")
    .map((p) => ({ slug: p.slug }));
}

export default async function ZhiznPrihodaSubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = SUBPAGES[`zhizn-prihoda/${slug}`];
  if (!page) notFound();
  return <SubPageView page={page} />;
}
