import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MAIN_NAV } from "@/data/site";
import { Reveal, StaggerGroup, StaggerItem } from "./Motion";
import { assetPath } from "@/lib/assets";

interface SectionHubProps {
  sectionHref: string;
  kicker: string;
  title: string;
  lead: string;
  image?: string;
  accent?: "birch";
  extraContent?: React.ReactNode;
}

export function SectionHub({
  sectionHref,
  kicker,
  title,
  lead,
  image,
  accent,
  extraContent,
}: SectionHubProps) {
  const navItem = MAIN_NAV.find((item) => item.href === sectionHref);
  const children = navItem?.children ?? [];

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      {/* Breadcrumb */}
      <div className="text-xs text-muted">
        <Link href="/" className="transition-colors hover:text-gold">
          Главная
        </Link>
        <span className="mx-2 text-gold/60">/</span>
        <span className="text-graphite">{title}</span>
      </div>

      {/* Header block */}
      <Reveal y={16}>
        <div
          className={`mt-6 grid gap-8 border bg-pure p-6 sm:p-10 lg:grid-cols-12 lg:items-center ${
            accent === "birch" ? "border-birch/55" : "border-gold/25"
          }`}
        >
          <div className={image ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="flex items-center gap-2">
              {accent === "birch" && <span className="h-2 w-2 rounded-full bg-birch" />}
              <span className="accent-kicker">{kicker}</span>
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium text-graphite sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{lead}</p>
          </div>

          {image && (
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] overflow-hidden border border-gold/20 bg-limestone">
                <img src={assetPath(image)} alt={title} className="h-full w-full object-cover" />
              </div>
            </div>
          )}
        </div>
      </Reveal>

      {/* Subpages Grid */}
      <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
        {children.map((child, idx) => (
          <StaggerItem key={child.href}>
            <Link
              href={child.href}
              className={`group flex h-full flex-col justify-between border bg-pure p-6 transition-all duration-300 hover:-translate-y-1 ${
                accent === "birch"
                  ? "border-birch/35 hover:border-birch hover:bg-birch-soft/25"
                  : "border-gold/20 hover:border-gold/65 hover:shadow-[0_12px_30px_rgba(52,54,48,0.06)]"
              }`}
            >
              <div>
                <span className="font-accent text-xs font-light tracking-[0.2em] text-gold">
                  0{idx + 1}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-medium text-graphite transition-colors duration-300 group-hover:text-gold">
                  {child.label}
                </h2>
                {child.description && (
                  <p className="mt-2 text-sm leading-relaxed text-muted">{child.description}</p>
                )}
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-gold">
                <span>Перейти</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {extraContent && <Reveal className="mt-12">{extraContent}</Reveal>}
    </div>
  );
}
