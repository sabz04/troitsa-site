"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MAIN_NAV, SITE_INFO } from "@/data/site";
import { TempleEmblem } from "./Ornaments";
import { SILK_EASE } from "./Motion";

const NAV_SHORT_LABELS: Record<string, string> = {
  "/novosti": "Новости и события",
  "/svo": "Участникам СВО",
};

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    router.push(trimmed ? `/poisk?q=${encodeURIComponent(trimmed)}` : "/poisk");
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b bg-ivory/95 backdrop-blur-md transition-all duration-500 ${
          scrolled
            ? "border-gold/25 shadow-[0_6px_28px_rgba(52,54,48,0.05)]"
            : "border-gold/15 shadow-none"
        }`}
      >
        {/* Top brand bar */}
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 transition-all duration-500 sm:px-8 ${
            scrolled ? "py-2.5" : "py-4"
          }`}
        >
          {/* Left subtle meta (desktop) */}
          <div className="hidden w-52 text-xs text-muted lg:block">
            <div>ул. Шаболовка, 21</div>
            <div className="mt-0.5 text-[11px] text-gold">Ежедневно 08:00–19:30</div>
          </div>

          {/* Center Brand */}
          <Link href="/" className="group flex items-center gap-3.5 lg:justify-center">
            <TempleEmblem className="h-10 w-14 shrink-0 text-gold transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
            <div className="whitespace-nowrap leading-none">
              <div className="font-serif text-xl font-medium tracking-wide text-graphite transition-colors duration-300 group-hover:text-gold sm:text-[22px]">
                {SITE_INFO.title}
              </div>
              <div className="mt-1 font-accent text-[10px] font-light tracking-[0.26em] text-gold uppercase">
                {SITE_INFO.subtitle}
              </div>
            </div>
          </Link>

          {/* Right actions */}
          <div className="flex items-center justify-end gap-4 lg:w-52">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Поиск по сайту"
              className="p-1.5 text-muted transition-all duration-300 hover:scale-105 hover:text-gold"
            >
              <Search className="h-4 w-4 stroke-[1.6]" />
            </button>

            <Link
              href="/pomoshch"
              className="hidden whitespace-nowrap border border-gold/60 bg-pure px-4 py-2 text-xs tracking-wide text-graphite transition-all duration-300 hover:border-gold hover:bg-gold hover:text-pure sm:inline-block"
            >
              Помощь храму
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Меню"
              className="p-1.5 text-graphite lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Clean single-row navigation bar (desktop) */}
        <nav
          className="hidden border-t border-gold/15 lg:block"
          aria-label="Основная навигация"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-center gap-7 px-8">
            {MAIN_NAV.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href + "/"));
              const hasChildren = Boolean(item.children?.length);
              const label = NAV_SHORT_LABELS[item.href] ?? item.label;

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.href)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`relative inline-flex items-center gap-1.5 whitespace-nowrap py-3 text-[13px] tracking-[0.01em] transition-colors duration-300 ${
                      isActive
                        ? "font-medium text-gold"
                        : "text-graphite/85 hover:text-gold"
                    }`}
                  >
                    {item.accent === "birch" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-birch" />
                    )}
                    <span>{label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="header-active-indicator"
                        transition={{ duration: 0.45, ease: SILK_EASE }}
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gold"
                      />
                    )}
                  </Link>

                  <AnimatePresence>
                    {hasChildren && openDropdown === item.href && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.24, ease: SILK_EASE }}
                        className="absolute left-1/2 top-full -translate-x-1/2 pt-px"
                      >
                        <div className="w-64 border border-gold/20 bg-pure py-2 shadow-[0_16px_36px_rgba(52,54,48,0.08)]">
                          {item.children!.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-4 py-2 text-[13px] text-graphite/85 transition-all duration-200 hover:bg-ivory hover:pl-5 hover:text-gold"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </nav>

        {/* Animated Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: SILK_EASE }}
              className="overflow-hidden border-t border-gold/15 bg-ivory lg:hidden"
            >
              <div className="max-h-[82vh] overflow-y-auto px-5 py-6">
                <div className="mx-auto max-w-xl space-y-5">
                  {MAIN_NAV.map((item) => (
                    <div key={item.href} className="border-b border-gold/15 pb-4 last:border-b-0">
                      <Link
                        href={item.href}
                        className="flex items-center gap-2 font-serif text-xl font-medium text-graphite"
                      >
                        {item.accent === "birch" && (
                          <span className="h-1.5 w-1.5 rounded-full bg-birch" />
                        )}
                        {item.label}
                      </Link>
                      {item.children && (
                        <div className="mt-2 grid grid-cols-1 gap-1.5 pl-3 sm:grid-cols-2">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="py-1 text-sm text-muted hover:text-gold"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="pt-2">
                    <Link
                      href="/pomoshch"
                      className="inline-block border border-gold bg-pure px-5 py-2.5 text-sm text-graphite"
                    >
                      Помощь храму
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Smooth Animated Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-graphite/30 px-4 pt-28 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: SILK_EASE }}
              className="w-full max-w-lg border border-gold/25 bg-ivory p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span className="accent-kicker">Поиск по сайту</span>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-muted transition-colors hover:text-graphite"
                  aria-label="Закрыть поиск"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <form onSubmit={handleSearchSubmit} className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Расписание, крещение, воскресная школа..."
                  autoFocus
                  className="w-full border border-gold/30 bg-pure px-4 py-2.5 text-sm text-graphite outline-none transition-colors focus:border-gold"
                />
                <button
                  type="submit"
                  className="shrink-0 border border-gold bg-gold px-5 py-2.5 text-xs tracking-wide text-pure transition-opacity hover:opacity-90"
                >
                  Найти
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
