import Link from "next/link";
import { MAIN_NAV, SITE_INFO } from "@/data/site";
import { TempleEmblem } from "./Ornaments";

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-limestone/70 text-graphite">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & contacts */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex flex-col items-start">
              <TempleEmblem className="h-14 w-24 text-gold" />
              <div className="mt-3 font-serif text-2xl font-medium text-graphite">
                {SITE_INFO.title}
              </div>
              <div className="font-accent text-[11px] font-light tracking-[0.22em] text-gold uppercase">
                {SITE_INFO.subtitle}
              </div>
            </Link>

            <p className="mt-4 text-xs leading-relaxed text-muted">{SITE_INFO.eparchy}</p>

            <div className="mt-6 space-y-2 text-sm text-graphite">
              <div>{SITE_INFO.address}</div>
              <div className="text-muted">{SITE_INFO.metro}</div>
              <div className="pt-1">
                <a href="tel:+74992363002" className="hover:text-gold">
                  {SITE_INFO.phones[0]}
                </a>
                {" · "}
                <a href="tel:+74992368853" className="hover:text-gold">
                  {SITE_INFO.phones[1]}
                </a>
              </div>
              <div>
                <a href={`mailto:${SITE_INFO.email}`} className="text-gold hover:underline">
                  {SITE_INFO.email}
                </a>
              </div>
              <div className="text-xs text-muted">{SITE_INFO.openHours}</div>
            </div>
          </div>

          {/* Sitemap columns */}
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8">
            {MAIN_NAV.filter((s) => s.children).slice(0, 6).map((section) => (
              <div key={section.href}>
                <Link
                  href={section.href}
                  className="inline-flex items-center gap-2 font-serif text-lg font-medium text-graphite hover:text-gold"
                >
                  {section.accent === "birch" && (
                    <span className="h-2 w-2 rounded-full bg-birch" />
                  )}
                  {section.label}
                </Link>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {section.children!.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} className="transition-colors hover:text-graphite">
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-muted sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {SITE_INFO.fullName}. Все права защищены.
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/pomoshch" className="hover:text-graphite">
              Помощь храму и реквизиты
            </Link>
            <Link href="/poisk" className="hover:text-graphite">
              Поиск по сайту
            </Link>
            <Link href="/kontakty" className="hover:text-graphite">
              Контакты
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
