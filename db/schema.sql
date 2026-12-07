-- Run once against the database in DATABASE_URL:
--   psql "$DATABASE_URL" -f db/schema.sql
-- PostgreSQL 13+ ships gen_random_uuid(); on older servers uncomment pgcrypto.

-- create extension if not exists pgcrypto;

create table if not exists submissions (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  email       text not null,
  company     text,
  need        text not null,
  budget      text not null,
  timeline    text not null,
  message     text,
  source      text,
  ip_hash     text not null,
  user_agent  text
);

create index if not exists submissions_created_at_idx
  on submissions (created_at desc);

-- The plan keeps leads for twelve months, then deletes them.
-- Run from cron monthly:
--   delete from submissions where created_at < now() - interval '12 months';
