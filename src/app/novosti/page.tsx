"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { POSTS } from "@/data/site";
import { assetPath } from "@/lib/assets";

function NewsContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as "all" | "news" | "event" | "archive") || "all";
  const [tab, setTab] = useState<"all" | "news" | "event" | "archive">(initialTab);

  const items = POSTS.filter((p) => (tab === "all" ? true : p.kind === tab));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="text-xs text-muted">
        <Link href="/" className="hover:text-gold">
          Главная
        </Link>
        <span className="mx-2 text-gold/60">/</span>
        <span className="text-graphite">Новости и события</span>
      </div>

      <div className="mt-6 flex flex-col justify-between gap-6 border-b border-gold/25 pb-8 md:flex-row md:items-end">
        <div>
          <span className="accent-kicker">Новости и события</span>
          <h1 className="mt-2 font-serif text-4xl font-medium text-graphite sm:text-5xl">
            Жизнь прихода в событиях
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "Все материалы" },
            { id: "news", label: "Новости и объявления" },
            { id: "event", label: "Мероприятия" },
            { id: "archive", label: "Архив публикаций" },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setTab(btn.id as "all" | "news" | "event" | "archive")}
              className={`rounded-sm border px-4 py-2 text-xs transition-colors ${
                tab === btn.id
                  ? "border-gold bg-gold text-pure"
                  : "border-gold/25 bg-pure text-muted hover:border-gold hover:text-graphite"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((post) => (
          <Link
            key={post.slug}
            href={`/novosti/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded-sm border border-gold/20 bg-pure transition-all hover:border-gold/60"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-limestone">
              <img
                src={assetPath(post.image)}
                alt={post.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute left-3 top-3 rounded-sm bg-ivory/95 px-2.5 py-1 text-[11px] font-medium text-gold">
                {post.kindLabel}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="text-xs text-muted">{post.date}</div>
              <h2 className="mt-2 font-serif text-2xl font-medium leading-snug text-graphite group-hover:text-gold">
                {post.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
              {post.eventDate && (
                <div className="mt-4 space-y-1 border-t border-gold/15 pt-3 text-xs text-graphite">
                  <div className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-gold" />
                    <span>{post.eventDate}</span>
                  </div>
                  {post.location && (
                    <div className="flex items-center gap-1.5 text-muted">
                      <MapPin className="h-3.5 w-3.5 text-gold" />
                      <span>{post.location}</span>
                    </div>
                  )}
                </div>
              )}
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-gold">
                <span>Открыть</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function NovostiPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-6 py-16 text-sm text-muted">Загрузка...</div>}>
      <NewsContent />
    </Suspense>
  );
}
