-- Черновая схема БД PostgreSQL для сайта Храма Живоначальной Троицы на Шаболовке
-- Текущая версия работает на мок-данных (src/data/site.ts) до утверждения макетов Figma.

CREATE TABLE IF NOT EXISTS sections (
  id SERIAL PRIMARY KEY,
  parent_slug VARCHAR(64) NOT NULL, -- o-hrame | bogosluzheniya | zhizn-prihoda | tainstva | svo
  slug VARCHAR(128) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  subtitle TEXT,
  body_markdown TEXT NOT NULL,
  cover_image VARCHAR(512),
  sort_order INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(160) NOT NULL UNIQUE,
  kind VARCHAR(32) NOT NULL CHECK (kind IN ('news', 'announcement', 'event')),
  title VARCHAR(255) NOT NULL,
  excerpt TEXT NOT NULL,
  body_markdown TEXT NOT NULL,
  cover_image VARCHAR(512),
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  event_starts_at TIMESTAMPTZ,
  event_location VARCHAR(255),
  is_archived BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS service_schedule (
  id SERIAL PRIMARY KEY,
  service_date DATE NOT NULL,
  day_title VARCHAR(255) NOT NULL,
  feast_note TEXT,
  fast_note VARCHAR(128),
  is_feast BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS service_items (
  id SERIAL PRIMARY KEY,
  schedule_id INT NOT NULL REFERENCES service_schedule(id) ON DELETE CASCADE,
  starts_at TIME NOT NULL,
  title VARCHAR(255) NOT NULL,
  note TEXT,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS clergy (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  rank VARCHAR(128) NOT NULL,
  role VARCHAR(255),
  bio TEXT,
  photo_url VARCHAR(512),
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS support_requests (
  id SERIAL PRIMARY KEY,
  category VARCHAR(64) NOT NULL, -- svo | sacrament | general
  sender_name VARCHAR(255) NOT NULL,
  contact VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
