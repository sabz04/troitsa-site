"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Copy, Check, HeartHandshake } from "lucide-react";

const REQUISITES = [
  { label: "Получатель", value: "Местная религиозная организация Православный приход храма Живоначальной Троицы на Шаболовке г. Москвы" },
  { label: "ИНН / КПП", value: "7706000000 / 770601001 (мок-данные, будут заменены на официальные)" },
  { label: "Расчётный счёт", value: "40703810000000000000" },
  { label: "Банк получателя", value: "ПАО Сбербанк, г. Москва" },
  { label: "БИК", value: "044525225" },
  { label: "Назначение платежа", value: "Добровольное пожертвование на уставную деятельность храма. НДС не облагается." },
];

export default function PomoshchPage() {
  const [amount, setAmount] = useState("500");
  const [purpose, setPurpose] = useState("На уставную деятельность храма");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [mockDonated, setMockDonated] = useState(false);

  const copyValue = (key: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="text-xs text-muted">
        <Link href="/" className="hover:text-gold">
          Главная
        </Link>
        <span className="mx-2 text-gold/60">/</span>
        <span className="text-graphite">Помощь храму</span>
      </div>

      <div className="mt-6 max-w-2xl">
        <span className="accent-kicker">Помощь храму</span>
        <h1 className="mt-2 font-serif text-4xl font-medium text-graphite sm:text-5xl">
          Поддержать храм и дела милосердия
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Храм Живоначальной Троицы на Шаболовке существует благодаря добровольным пожертвованиям
          прихожан и благотворителей. Благодарим каждого за участие и молитву.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Donation mock card */}
        <div className="rounded-sm border border-gold/25 bg-pure p-6 sm:p-8 lg:col-span-6">
          <div className="flex items-center gap-2 font-serif text-2xl font-medium text-graphite">
            <HeartHandshake className="h-5 w-5 text-gold" />
            <span>Онлайн-пожертвование (прототип)</span>
          </div>

          <div className="mt-6">
            <div className="text-xs text-muted">Назначение пожертвования</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                "На уставную деятельность храма",
                "Служба милосердия «Чистое сердце»",
                "Воскресная школа",
                "Помощь семьям участников СВО",
              ].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPurpose(p)}
                  className={`rounded-sm border px-3 py-1.5 text-xs transition-colors ${
                    purpose === p
                      ? "border-gold bg-ivory font-medium text-graphite"
                      : "border-gold/20 text-muted hover:border-gold/50"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="text-xs text-muted">Сумма пожертвования, ₽</div>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {["300", "500", "1000", "3000"].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(val)}
                  className={`rounded-sm border py-2.5 text-sm transition-colors ${
                    amount === val
                      ? "border-gold bg-gold text-pure"
                      : "border-gold/25 bg-pure text-graphite hover:border-gold"
                  }`}
                >
                  {val} ₽
                </button>
              ))}
            </div>
            <input
              type="number"
              min="50"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-3 w-full rounded-sm border border-gold/30 bg-ivory/60 px-4 py-2.5 text-sm text-graphite outline-none focus:border-gold focus:bg-pure"
              placeholder="Другая сумма"
            />
          </div>

          <button
            type="button"
            onClick={() => setMockDonated(true)}
            className="mt-6 w-full rounded-sm border border-gold bg-gold py-3.5 text-sm font-medium text-pure transition-opacity hover:opacity-90"
          >
            Пожертвовать {amount || "0"} ₽
          </button>

          {mockDonated && (
            <div className="mt-4 rounded-sm border border-birch/50 bg-birch-soft/45 p-4 text-xs leading-relaxed text-graphite">
              Это демонстрация интерфейса (назначение: «{purpose}», сумма: {amount} ₽). После
              согласования с приходом сюда можно подключить СБП / банковский эквайринг или оставить
              только QR-код и реквизиты.
            </div>
          )}
        </div>

        {/* Bank requisites */}
        <div className="rounded-sm border border-gold/25 bg-pure p-6 sm:p-8 lg:col-span-6">
          <span className="accent-kicker">Банковский перевод</span>
          <h2 className="mt-2 font-serif text-3xl font-medium text-graphite">
            Реквизиты для пожертвований
          </h2>
          <div className="mt-6 divide-y divide-gold/15">
            {REQUISITES.map((item) => (
              <div key={item.label} className="flex items-start justify-between gap-4 py-3.5">
                <div>
                  <div className="text-xs text-muted">{item.label}</div>
                  <div className="mt-0.5 text-sm text-graphite">{item.value}</div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(item.label, item.value)}
                  className="shrink-0 rounded-sm border border-gold/25 p-2 text-gold hover:bg-ivory"
                  title="Скопировать"
                >
                  {copiedKey === item.label ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
