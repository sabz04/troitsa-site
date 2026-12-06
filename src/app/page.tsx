import Link from "next/link";
import { OrthodoxCrossDivider, TempleEmblem } from "@/components/Ornaments";
import { ScheduleWidget } from "@/components/ScheduleWidget";
import { NewsSection } from "@/components/NewsSection";
import {
  DrawRule,
  HeroReveal,
  ParallaxHeroImage,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motion";
import { SITE_INFO } from "@/data/site";
import { assetPath } from "@/lib/assets";

export default function HomePage() {
  return (
    <div>
      {/* 1. Calm, airy Hero with silk staggered entrance & scroll parallax */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <HeroReveal delay={0.05}>
              <span className="accent-kicker">Москва · основан в 1699 году</span>
            </HeroReveal>

            <HeroReveal delay={0.14} y={24}>
              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.08] text-graphite sm:text-5xl lg:text-[3.5rem]">
                Храм Живоначальной Троицы на Шаболовке
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.24}>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
                Московский приход с более чем трёхвековой историей. Храм открыт ежедневно для
                молитвы, участия в Таинствах и живого приходского общения.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.34}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/bogosluzheniya"
                  className="border border-gold bg-gold px-6 py-3 text-xs tracking-wide text-pure transition-all duration-300 hover:bg-graphite hover:border-graphite"
                >
                  Расписание богослужений
                </Link>
                <Link
                  href="/o-hrame"
                  className="border border-gold/55 bg-pure px-6 py-3 text-xs tracking-wide text-graphite transition-all duration-300 hover:border-gold hover:bg-ivory"
                >
                  О храме
                </Link>
              </div>
            </HeroReveal>
          </div>

          <div className="lg:col-span-6">
            <ParallaxHeroImage
              src="/images/temple-angle.jpg"
              alt="Храм Живоначальной Троицы на Шаболовке"
            />
          </div>
        </div>
      </section>

      {/* 2. Gospel Quote Card — exact visual echo of Slide 13 with self-drawing Orthodox cross */}
      <section className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        <Reveal y={26} duration={0.85}>
          <div className="bg-pure px-6 py-14 text-center sm:px-16 sm:py-20">
            <div className="accent-kicker">Слово Евангелия</div>
            <div className="mt-4">
              <OrthodoxCrossDivider />
            </div>
            <blockquote className="mt-6 font-serif text-4xl font-medium text-graphite sm:text-5xl lg:text-[3.3rem]">
              «Да будут все едино»
            </blockquote>
            <div className="mt-4 text-sm text-gold">Евангелие от Иоанна, 17:21</div>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-graphite/80 sm:text-base">
              Вера, любовь и единство — основа жизни прихода.
            </p>
            <div className="mt-9">
              <Link
                href="/o-hrame"
                className="inline-block border border-gold/65 bg-pure px-7 py-3 text-xs tracking-wide text-graphite transition-all duration-300 hover:border-gold hover:bg-gold hover:text-pure"
              >
                Узнать о храме
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Schedule Widget */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <Reveal>
          <ScheduleWidget />
        </Reveal>
      </section>

      {/* 4. Dual Visual Editorial Showcase (Mount Angel Abbey reference, Slide 8) */}
      <section className="bg-limestone/45 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-xl text-center">
            <TempleEmblem animateDraw className="mx-auto h-14 w-24 text-gold" />
            <h2 className="mt-4 font-serif text-3xl font-medium text-graphite sm:text-4xl">
              Наследие и община
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Архитектурное наследие, святыни и живая приходская жизнь на Шаболовке.
            </p>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-8 md:grid-cols-2" stagger={0.14}>
            <StaggerItem>
              <Link
                href="/o-hrame"
                className="group relative flex min-h-[380px] flex-col items-center justify-end overflow-hidden bg-graphite p-10 text-center text-pure"
              >
                <img
                  src={assetPath("/images/heritage-1891.png")}
                  alt="История Храма Троицы на Шаболовке"
                  className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite/85 via-graphite/35 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                <div className="relative z-10 max-w-sm transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <h3 className="font-serif text-3xl font-medium text-pure">О храме и святынях</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/90">
                    История с 1699 года, духовенство, чтимые иконы и 3D-экскурсия.
                  </p>
                  <span className="mt-6 inline-block border border-ivory/65 px-5 py-2 text-[11px] tracking-[0.16em] uppercase transition-all duration-300 group-hover:border-ivory group-hover:bg-ivory group-hover:text-graphite">
                    Подробнее
                  </span>
                </div>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link
                href="/zhizn-prihoda"
                className="group relative flex min-h-[380px] flex-col items-center justify-end overflow-hidden bg-graphite p-10 text-center text-pure"
              >
                <img
                  src={assetPath("/images/candles.jpg")}
                  alt="Жизнь прихода"
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite/85 via-graphite/35 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                <div className="relative z-10 max-w-sm transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <h3 className="font-serif text-3xl font-medium text-pure">Жизнь прихода</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/90">
                    Воскресная школа, молодёжное объединение, хор и служба «Чистое сердце».
                  </p>
                  <span className="mt-6 inline-block border border-ivory/65 px-5 py-2 text-[11px] tracking-[0.16em] uppercase transition-all duration-300 group-hover:border-ivory group-hover:bg-ivory group-hover:text-graphite">
                    Подробнее
                  </span>
                </div>
              </Link>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* 5. News & Events */}
      <NewsSection />

      {/* 6. Sacraments (minimal editorial columns) */}
      <section className="border-t border-gold/15 bg-pure py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="accent-kicker">Таинства</span>
                <h2 className="mt-2 font-serif text-3xl font-medium text-graphite sm:text-4xl">
                  Подготовка к Таинствам
                </h2>
              </div>
              <Link href="/tainstva" className="group inline-flex items-center gap-1 text-xs text-gold">
                <span>Все материалы</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </Reveal>

          <DrawRule className="mt-8" />

          <StaggerGroup className="mt-10 grid gap-8 md:grid-cols-3" stagger={0.1}>
            {[
              {
                num: "01",
                title: "Крещение",
                desc: "Огласительные беседы, советы родителям и крёстным, порядок записи.",
                href: "/tainstva/kreshchenie",
              },
              {
                num: "02",
                title: "Венчание",
                desc: "Календарь венчальных дней, духовная подготовка и беседа со священником.",
                href: "/tainstva/venchanie",
              },
              {
                num: "03",
                title: "О таинствах",
                desc: "Подготовка к Исповеди, Причастию, Соборованию и вызов священника на дом.",
                href: "/tainstva/informaciya",
              },
            ].map((item) => (
              <StaggerItem key={item.href}>
                <Link
                  href={item.href}
                  className="group block transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="font-accent text-xs font-light tracking-[0.2em] text-gold">
                    {item.num}
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-graphite transition-colors duration-300 group-hover:text-gold">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.desc}</p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 7. Delicate Birch-accented SVO support section */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="border-t-2 border-birch bg-pure px-6 py-12 sm:px-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2 text-xs text-birch">
                  <span className="h-1.5 w-1.5 rounded-full bg-birch" />
                  <span className="font-accent tracking-[0.16em] uppercase">Помощь и поддержка</span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-medium text-graphite sm:text-4xl">
                  Участникам СВО и их семьям
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Молитвенное поминовение, духовные беседы со священником и адресная забота о
                  семьях силами приходской службы «Чистое сердце».
                </p>
                <Link
                  href="/svo"
                  className="mt-6 inline-block border border-birch px-6 py-2.5 text-xs tracking-wide text-graphite transition-all duration-300 hover:bg-birch-soft/75"
                >
                  Перейти в раздел
                </Link>
              </div>

              <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:col-span-7" stagger={0.08}>
                {[
                  { title: "Духовная поддержка", href: "/svo/duhovnaya-podderzhka" },
                  { title: "Поддержка семей", href: "/svo/podderzhka-semej" },
                  { title: "Полезная информация", href: "/svo/poleznaya-informaciya" },
                  { title: "Контакты для обращения", href: "/svo/kontakty" },
                ].map((item) => (
                  <StaggerItem key={item.href}>
                    <Link
                      href={item.href}
                      className="group block border-b border-birch/40 pb-4 transition-all duration-300 hover:border-birch"
                    >
                      <div className="font-serif text-xl font-medium text-graphite transition-colors duration-300 group-hover:text-gold">
                        {item.title}
                      </div>
                      <div className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
                        <span>Подробнее</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </div>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. Calm Support & Contacts footer lead-in */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <DrawRule />
        <StaggerGroup className="grid gap-8 pt-14 md:grid-cols-2" stagger={0.12}>
          <StaggerItem>
            <span className="accent-kicker">Помощь храму</span>
            <h2 className="mt-2 font-serif text-3xl font-medium text-graphite">
              Поддержать храм
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Ваши пожертвования помогают поддерживать благолепие храма, воскресную школу и
              социальное служение.
            </p>
            <Link
              href="/pomoshch"
              className="mt-6 inline-block border border-gold/65 bg-pure px-6 py-2.5 text-xs tracking-wide text-graphite transition-all duration-300 hover:border-gold hover:bg-gold hover:text-pure"
            >
              Реквизиты для пожертвований
            </Link>
          </StaggerItem>

          <StaggerItem>
            <span className="accent-kicker">Контакты</span>
            <h2 className="mt-2 font-serif text-3xl font-medium text-graphite">Как добраться</h2>
            <div className="mt-3 space-y-1.5 text-sm text-muted">
              <div className="text-graphite">{SITE_INFO.address}</div>
              <div>{SITE_INFO.metro}</div>
              <div>{SITE_INFO.openHours}</div>
              <div className="pt-1 text-graphite">{SITE_INFO.phones.join(" · ")}</div>
            </div>
            <Link
              href="/kontakty"
              className="group mt-6 inline-flex items-center gap-1 text-xs text-gold"
            >
              <span>Схема проезда и форма связи</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </StaggerItem>
        </StaggerGroup>
      </section>
    </div>
  );
}
