import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { SCHEDULE_DAYS } from "@/data/site";

export default function BogosluzheniyaPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="text-xs text-muted">
        <Link href="/" className="hover:text-gold">
          Главная
        </Link>
        <span className="mx-2 text-gold/60">/</span>
        <span className="text-graphite">Богослужения</span>
      </div>

      <div className="mt-6 flex flex-col justify-between gap-4 border-b border-gold/25 pb-8 md:flex-row md:items-end">
        <div>
          <span className="accent-kicker">Богослужения</span>
          <h1 className="mt-2 font-serif text-4xl font-medium text-graphite sm:text-5xl">
            Расписание богослужений
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Храм открыт ежедневно с 08:00 до 19:30. Актуальное расписание на ближайшую седмицу и
            праздничные дни.
          </p>
        </div>
        <Link
          href="/bogosluzheniya/kalendar"
          className="inline-flex items-center gap-2 self-start rounded-sm border border-gold/60 bg-pure px-5 py-3 text-xs font-medium text-graphite transition-colors hover:bg-gold hover:text-pure md:self-auto"
        >
          <Calendar className="h-4 w-4" />
          <span>Православный календарь</span>
        </Link>
      </div>

      {/* Days list */}
      <div className="mt-10 space-y-5">
        {SCHEDULE_DAYS.map((day) => (
          <div
            key={day.id}
            className="grid gap-6 rounded-sm border border-gold/20 bg-pure p-6 sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-gold uppercase">
                <span>{day.weekday}</span>
                {day.isFeast && <span className="h-1.5 w-1.5 rounded-full bg-gold" />}
              </div>
              <div className="mt-1 font-serif text-3xl font-medium text-graphite">
                {day.dateLabel}
              </div>
              <p className="mt-2 text-sm text-graphite/85">{day.dayTitle}</p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-sm bg-birch-soft/65 px-2.5 py-1 text-xs text-graphite">
                <span className="h-1.5 w-1.5 rounded-full bg-birch" />
                <span>{day.fastNote}</span>
              </div>
            </div>

            <div className="divide-y divide-gold/15 lg:col-span-8">
              {day.services.map((s, idx) => (
                <div key={idx} className="flex items-start gap-5 py-3.5 first:pt-0 last:pb-0">
                  <div className="flex w-20 shrink-0 items-center gap-1.5 font-serif text-xl font-medium text-gold">
                    <Clock className="h-4 w-4 opacity-70" />
                    <span>{s.time}</span>
                  </div>
                  <div>
                    <div className="text-base font-medium text-graphite">{s.title}</div>
                    {s.note && <div className="mt-0.5 text-sm text-muted">{s.note}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Regular note */}
      <div className="mt-10 rounded-sm border border-gold/20 bg-limestone/50 p-6 text-sm leading-relaxed text-muted sm:p-8">
        <div className="font-serif text-2xl font-medium text-graphite">
          Обычный порядок богослужений
        </div>
        <p className="mt-2">
          По средам, пятницам и субботам Утреня и Божественная литургия начинаются в 08:00. По
          воскресным и великим праздничным дням Божественная литургия совершается в 09:00, а
          накануне вечером в 18:00 служится Всенощное бдение.
        </p>
      </div>
    </div>
  );
}
