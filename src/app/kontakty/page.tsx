import Link from "next/link";
import { MapPin, Phone, Mail, Clock, TrainFront } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { SupportForm } from "@/components/SupportForm";

export default function KontaktyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="text-xs text-muted">
        <Link href="/" className="hover:text-gold">
          Главная
        </Link>
        <span className="mx-2 text-gold/60">/</span>
        <span className="text-graphite">Контакты</span>
      </div>

      <div className="mt-6 max-w-2xl">
        <span className="accent-kicker">Контакты</span>
        <h1 className="mt-2 font-serif text-4xl font-medium text-graphite sm:text-5xl">
          Как нас найти и связаться с приходом
        </h1>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-sm border border-gold/25 bg-pure p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-medium text-graphite">
              {SITE_INFO.fullName}
            </h2>
            <p className="mt-1 text-xs text-muted">{SITE_INFO.eparchy}</p>

            <div className="mt-6 space-y-4 text-sm text-graphite">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{SITE_INFO.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <TrainFront className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{SITE_INFO.metro}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{SITE_INFO.openHours}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div className="space-y-1">
                  {SITE_INFO.phones.map((ph) => (
                    <div key={ph}>{ph}</div>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${SITE_INFO.email}`} className="text-gold hover:underline">
                  {SITE_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-sm border border-gold/20 bg-limestone/45 p-6 text-sm text-muted">
            <div className="font-serif text-xl font-medium text-graphite">Как дойти от метро</div>
            <p className="mt-2 leading-relaxed">
              От станции метро «Шаболовская» выйдите на улицу Шаболовка и пройдите около 500 метров
              в сторону центра (по направлению к Калужской площади). Храм расположен по правой
              стороне улицы.
            </p>
          </div>
        </div>

        <div className="space-y-8 lg:col-span-7">
          {/* Map embed */}
          <div className="overflow-hidden rounded-sm border border-gold/25 bg-pure">
            <iframe
              title="Храм Живоначальной Троицы на Шаболовке на карте"
              src="https://yandex.ru/map-widget/v1/?ll=37.609585%2C55.721912&z=16&pt=37.609585,55.721912,pm2gnm"
              className="h-[340px] w-full border-0"
              loading="lazy"
            />
          </div>

          {/* Contact form */}
          <div className="rounded-sm border border-gold/25 bg-pure p-6 sm:p-8">
            <span className="accent-kicker">Написать в канцелярию</span>
            <h2 className="mt-2 font-serif text-3xl font-medium text-graphite">
              Задать вопрос приходу
            </h2>
            <div className="mt-5">
              <SupportForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
