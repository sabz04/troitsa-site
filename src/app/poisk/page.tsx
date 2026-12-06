"use client";

import React, { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import { POSTS, SUBPAGES, SCHEDULE_DAYS } from "@/data/site";

function SearchContent() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const out: { title: string; subtitle: string; category: string; href: string }[] = [];

    for (const [key, page] of Object.entries(SUBPAGES)) {
      const hay = `${page.title} ${page.lead} ${page.paragraphs.join(" ")}`.toLowerCase();
      if (hay.includes(q)) {
        out.push({
          title: page.title,
          subtitle: page.lead,
          category: page.sectionLabel,
          href: `/${key}`,
        });
      }
    }

    for (const post of POSTS) {
      const hay = `${post.title} ${post.excerpt} ${post.content.join(" ")}`.toLowerCase();
      if (hay.includes(q)) {
        out.push({
          title: post.title,
          subtitle: post.excerpt,
          category: post.kindLabel,
          href: `/novosti/${post.slug}`,
        });
      }
    }

    for (const day of SCHEDULE_DAYS) {
      const hay = `${day.dateLabel} ${day.dayTitle} ${day.services.map((s) => s.title).join(" ")}`.toLowerCase();
      if (hay.includes(q) || "расписание".includes(q) || "богослужения".includes(q)) {
        out.push({
          title: `Расписание: ${day.dateLabel} (${day.weekday})`,
          subtitle: day.dayTitle,
          category: "Богослужения",
          href: "/bogosluzheniya",
        });
      }
    }

    return out;
  }, [query]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="text-xs text-muted">
        <Link href="/" className="hover:text-gold">
          Главная
        </Link>
        <span className="mx-2 text-gold/60">/</span>
        <span className="text-graphite">Поиск по сайту</span>
      </div>

      <h1 className="mt-5 font-serif text-4xl font-medium text-graphite sm:text-5xl">
        Поиск по сайту
      </h1>

      <div className="relative mt-6">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Введите запрос: крещение, расписание, хор, СВО, история..."
          className="w-full rounded-sm border border-gold/40 bg-pure py-3.5 pl-11 pr-4 text-sm text-graphite outline-none focus:border-gold"
        />
      </div>

      <div className="mt-8">
        {!query.trim() ? (
          <p className="text-sm text-muted">
            Введите ключевое слово, чтобы найти нужный раздел, расписание или новость прихода.
          </p>
        ) : results.length === 0 ? (
          <div className="rounded-sm border border-gold/20 bg-pure p-8 text-center">
            <div className="font-serif text-2xl text-graphite">Ничего не найдено</div>
            <p className="mt-2 text-sm text-muted">
              По запросу «{query}» совпадений не обнаружено. Попробуйте изменить формулировку.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-xs text-muted">Найдено результатов: {results.length}</div>
            {results.map((item, idx) => (
              <Link
                key={`${item.href}-${idx}`}
                href={item.href}
                className="group block rounded-sm border border-gold/20 bg-pure p-6 transition-colors hover:border-gold"
              >
                <div className="text-xs font-medium text-gold">{item.category}</div>
                <div className="mt-1 font-serif text-2xl font-medium text-graphite group-hover:text-gold">
                  {item.title}
                </div>
                <p className="mt-2 text-sm text-muted">{item.subtitle}</p>
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-gold">
                  <span>Открыть</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PoiskPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-6 py-16 text-sm text-muted">Загрузка...</div>}>
      <SearchContent />
    </Suspense>
  );
}
