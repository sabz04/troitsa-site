"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function SupportForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-sm border border-birch/60 bg-birch-soft/45 p-6 text-graphite">
        <div className="flex items-center gap-2 font-serif text-2xl font-medium">
          <CheckCircle2 className="h-5 w-5 text-birch" />
          <span>Обращение принято (демо-режим)</span>
        </div>
        <p className="mt-2 text-sm text-muted">
          Спасибо, {name}. В боевой версии заявка сохранится в PostgreSQL и придёт ответственному
          координатору прихода.
        </p>
        <button
          type="button"
          onClick={() => {
            setName("");
            setContact("");
            setMessage("");
            setSent(false);
          }}
          className="mt-4 border border-gold/50 bg-pure px-4 py-2 text-xs text-graphite hover:bg-ivory"
        >
          Отправить ещё одно обращение
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="block text-xs text-muted">Ваше имя *</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Например, Елена"
          className="mt-1.5 w-full rounded-sm border border-gold/30 bg-ivory/60 px-4 py-2.5 text-sm text-graphite outline-none focus:border-gold focus:bg-pure"
        />
      </div>
      <div>
        <label className="block text-xs text-muted">Телефон или email для связи</label>
        <input
          type="text"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="+7 (999) 000-00-00"
          className="mt-1.5 w-full rounded-sm border border-gold/30 bg-ivory/60 px-4 py-2.5 text-sm text-graphite outline-none focus:border-gold focus:bg-pure"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="block text-xs text-muted">Сообщение или имена на поминовение *</label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Напишите ваш вопрос, просьбу о поддержке или имена для молитвы..."
          className="mt-1.5 w-full rounded-sm border border-gold/30 bg-ivory/60 px-4 py-2.5 text-sm text-graphite outline-none focus:border-gold focus:bg-pure"
        />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="rounded-sm border border-gold bg-gold px-6 py-3 text-xs font-medium tracking-wide text-pure transition-opacity hover:opacity-90"
        >
          Отправить обращение
        </button>
      </div>
    </form>
  );
}
