"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SCHEDULE_DAYS } from "@/data/site";
import { SILK_EASE } from "./Motion";

export function ScheduleWidget() {
  const [activeId, setActiveId] = useState(SCHEDULE_DAYS[0].id);
  const current = SCHEDULE_DAYS.find((d) => d.id === activeId) ?? SCHEDULE_DAYS[0];

  return (
    <div className="border border-gold/20 bg-pure px-6 py-10 sm:px-10 sm:py-12">
      <div className="flex flex-col justify-between gap-4 border-b border-gold/15 pb-7 sm:flex-row sm:items-end">
        <div>
          <span className="accent-kicker">Богослужения</span>
          <h2 className="mt-2 font-serif text-3xl font-medium text-graphite sm:text-4xl">
            Расписание служб
          </h2>
        </div>
        <div className="flex items-center gap-6 text-xs tracking-wide text-gold">
          <Link href="/bogosluzheniya/kalendar" className="transition-opacity hover:opacity-75">
            Православный календарь
          </Link>
          <Link href="/bogosluzheniya" className="group inline-flex items-center gap-1 transition-opacity hover:opacity-75">
            <span>Всё расписание</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      {/* Sliding-underline horizontal date tabs */}
      <div className="mt-6 flex gap-7 overflow-x-auto border-b border-gold/15">
        {SCHEDULE_DAYS.map((day) => {
          const isSelected = day.id === current.id;
          return (
            <button
              key={day.id}
              type="button"
              onClick={() => setActiveId(day.id)}
              className={`relative shrink-0 pb-3.5 text-left transition-colors duration-300 ${
                isSelected ? "text-graphite" : "text-muted hover:text-graphite"
              }`}
            >
              <div className="text-[11px] uppercase tracking-wider text-gold/80">
                {day.weekday}
              </div>
              <div className="mt-0.5 font-serif text-xl font-medium">{day.dateLabel}</div>
              {isSelected && (
                <motion.span
                  layoutId="schedule-day-underline"
                  transition={{ duration: 0.45, ease: SILK_EASE }}
                  className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gold"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Smooth crossfade between selected days */}
      <div className="mt-8 min-h-[168px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: SILK_EASE }}
            className="grid gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <h3 className="font-serif text-2xl font-medium leading-snug text-graphite">
                {current.dayTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{current.feastNote}</p>
              <p className="mt-4 text-xs text-birch">{current.fastNote}</p>
            </div>

            <div className="divide-y divide-gold/15 lg:col-span-7">
              {current.services.map((service, idx) => (
                <motion.div
                  key={`${current.id}-${idx}`}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.38, delay: idx * 0.06, ease: SILK_EASE }}
                  className="flex items-baseline gap-6 py-4 first:pt-0 last:pb-0"
                >
                  <div className="w-16 shrink-0 font-serif text-xl text-gold">{service.time}</div>
                  <div>
                    <div className="text-[15px] text-graphite">{service.title}</div>
                    {service.note && <div className="mt-1 text-xs text-muted">{service.note}</div>}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
