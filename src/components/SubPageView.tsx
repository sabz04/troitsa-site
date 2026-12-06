import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MAIN_NAV, SubPageContent } from "@/data/site";
import { assetPath } from "@/lib/assets";

export function SubPageView({ page }: { page: SubPageContent }) {
  const parentNav = MAIN_NAV.find((n) => n.href === `/${page.section}`);
  const siblings = parentNav?.children ?? [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
        <Link href="/" className="hover:text-gold">
          Главная
        </Link>
        <span className="text-gold/60">/</span>
        <Link href={`/${page.section}`} className="hover:text-gold">
          {page.sectionLabel}
        </Link>
        <span className="text-gold/60">/</span>
        <span className="text-graphite">{page.title}</span>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        {/* Main article */}
        <article
          className={`rounded-sm border bg-pure p-6 sm:p-10 lg:col-span-8 ${
            page.accent === "birch" ? "border-birch/50" : "border-gold/25"
          }`}
        >
          <span className="accent-kicker">{page.kicker}</span>
          <h1 className="mt-3 font-serif text-4xl font-medium leading-tight text-graphite sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{page.lead}</p>

          {page.image && (
            <div className="mt-8 overflow-hidden rounded-sm border border-gold/20 bg-limestone">
              <img
                src={assetPath(page.image)}
                alt={page.title}
                className="max-h-[420px] w-full object-cover"
              />
            </div>
          )}

          {page.highlights && page.highlights.length > 0 && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {page.highlights.map((h) => (
                <div
                  key={h.title}
                  className={`rounded-sm border p-5 ${
                    page.accent === "birch"
                      ? "border-birch/35 bg-birch-soft/35"
                      : "border-gold/20 bg-ivory/80"
                  }`}
                >
                  <div className="font-serif text-xl font-medium text-gold">{h.title}</div>
                  <p className="mt-1.5 text-sm leading-relaxed text-graphite/85">{h.text}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 space-y-5 text-base leading-relaxed text-graphite/90">
            {page.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-10 border-t border-gold/20 pt-6">
            <Link
              href={`/${page.section}`}
              className="inline-flex items-center gap-2 text-sm text-gold hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Вернуться в раздел «{page.sectionLabel}»</span>
            </Link>
          </div>
        </article>

        {/* Sidebar navigation */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-sm border border-gold/20 bg-pure p-6">
            <div className="font-serif text-xl font-medium text-graphite">
              Раздел «{page.sectionLabel}»
            </div>
            <ul className="mt-4 space-y-1.5">
              {siblings.map((item) => {
                const isCurrent = item.href === `/${page.section}/${page.slug}`;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block rounded-sm px-3 py-2 text-sm transition-colors ${
                        isCurrent
                          ? "bg-ivory font-medium text-gold"
                          : "text-muted hover:bg-ivory/60 hover:text-graphite"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-sm border border-gold/20 bg-ivory p-6">
            <div className="accent-kicker">Есть вопрос?</div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Канцелярия и свечная лавка храма работают ежедневно с 08:00 до 19:30.
            </p>
            <div className="mt-4 text-sm font-medium text-graphite">+7 (499) 236-30-02</div>
            <Link
              href="/kontakty"
              className="mt-4 inline-block text-xs font-medium text-gold hover:underline"
            >
              Все контакты и схема проезда →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
