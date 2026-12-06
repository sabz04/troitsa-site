"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { POSTS } from "@/data/site";
import { Reveal, SILK_EASE } from "./Motion";
import { assetPath } from "@/lib/assets";

export function NewsSection() {
  const [filter, setFilter] = useState<"all" | "news" | "event">("all");

  const visiblePosts = POSTS.filter((p) => {
    if (filter === "all") return p.kind !== "archive";
    return p.kind === filter;
  }).slice(0, 3);

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 border-b border-gold/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="accent-kicker">Новости и события</span>
            <h2 className="mt-2 font-serif text-3xl font-medium text-graphite sm:text-4xl">
              Жизнь прихода
            </h2>
          </div>

          <div className="flex items-center gap-6 text-xs">
            {[
              { id: "all", label: "Все" },
              { id: "news", label: "Новости" },
              { id: "event", label: "Мероприятия" },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as "all" | "news" | "event")}
                  className={`relative pb-2 transition-colors duration-300 ${
                    active ? "font-medium text-graphite" : "text-muted hover:text-graphite"
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="news-tab-underline"
                      transition={{ duration: 0.4, ease: SILK_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visiblePosts.map((post, idx) => (
            <motion.div
              key={post.slug}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: SILK_EASE }}
            >
              <Link href={`/novosti/${post.slug}`} className="group flex h-full flex-col">
                <div className="aspect-[16/10] overflow-hidden bg-limestone">
                  <img
                    src={assetPath(post.image)}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />
                </div>

                <div className="mt-4 flex items-center gap-2 text-[11px] tracking-wider text-gold uppercase">
                  <span>{post.kindLabel}</span>
                  <span className="text-gold/40">·</span>
                  <span className="normal-case tracking-normal text-muted">{post.date}</span>
                </div>

                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-graphite transition-colors duration-300 group-hover:text-gold">
                  {post.title}
                </h3>

                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Reveal delay={0.12} className="mt-12 text-center">
        <Link
          href="/novosti"
          className="inline-block border border-gold/60 bg-pure px-7 py-3 text-xs tracking-wide text-graphite transition-all duration-300 hover:border-gold hover:bg-gold hover:text-pure"
        >
          Все новости и архив
        </Link>
      </Reveal>
    </section>
  );
}
