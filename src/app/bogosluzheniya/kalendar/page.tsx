import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { OrthodoxCrossDivider } from "@/components/Ornaments";
import { SCHEDULE_DAYS } from "@/data/site";

export default function KalendarPage() {
  const today = SCHEDULE_DAYS[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="text-xs text-muted">
        <Link href="/" className="hover:text-gold">
          Главная
        </Link>
        <span className="mx-2 text-gold/60">/</span>
        <Link href="/bogosluzheniya" className="hover:text-gold">
          Богослужения
        </Link>
        <span className="mx-2 text-gold/60">/</span>
        <span className="text-graphite">Православный календарь</span>
      </div>

      <div className="mt-8 rounded-sm border border-gold/25 bg-pure p-6 sm:p-10">
        <div className="text-center">
          <span className="accent-kicker">Православный календарь</span>
          <h1 className="mt-3 font-serif text-4xl font-medium text-graphite sm:text-5xl">
            {today.dateLabel} · {today.weekday}
          </h1>
          <div className="mt-2 text-sm text-muted">23 ноября по старому стилю</div>
          <div className="mt-5">
            <OrthodoxCrossDivider />
          </div>
        </div>

        <div className="mt-8 rounded-sm bg-ivory p-6">
          <div className="font-serif text-2xl font-medium text-graphite">{today.dayTitle}</div>
          <p className="mt-2 text-sm leading-relaxed text-muted">{today.feastNote}</p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-sm border border-birch/45 bg-birch-soft/65 px-3 py-1.5 text-xs text-graphite">
            <span className="h-1.5 w-1.5 rounded-full bg-birch" />
            <span>{today.fastNote}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-gold/20 p-5">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-gold uppercase">
              <BookOpen className="h-4 w-4" />
              <span>Евангельские и Апостольские чтения</span>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-graphite/90">
              <li>• Ефесянам, VI, 10–17 (зач. 233)</li>
              <li>• От Луки, XIII, 10–17 (зач. 71)</li>
              <li>• Благоверному князю: Галатам, V, 22 – VI, 2</li>
            </ul>
          </div>

          <div className="rounded-sm border border-gold/20 p-5">
            <div className="text-xs font-medium tracking-wider text-gold uppercase">
              Ближайшие праздники декабря
            </div>
            <ul className="mt-3 space-y-2 text-sm text-graphite/90">
              <li>• 13 декабря — Апостола Андрея Первозванного</li>
              <li>• 19 декабря — Святителя Николая Чудотворца (престольный придел)</li>
              <li>• 25 декабря — Святителя Спиридона Тримифунтского</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gold/20 pt-6">
          <Link
            href="/bogosluzheniya"
            className="inline-flex items-center gap-2 text-sm text-gold hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Перейти к расписанию богослужений</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
