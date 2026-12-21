-- Planless? – Datenbankschema (Supabase / PostgreSQL)
-- Im Supabase-Dashboard unter "SQL Editor" ausführen, danach seed.sql.
-- Für die Community-Seite (Vorschläge) zusätzlich community.sql ausführen.

create table if not exists public.activities (
  id            text primary key,
  titel         text not null check (char_length(titel) between 1 and 120),
  beschreibung  text not null check (char_length(beschreibung) between 1 and 1000),
  tageszeiten   text[] not null check (
                  cardinality(tageszeiten) > 0
                  and tageszeiten <@ array['morgens','nachmittags','abends','nachts']::text[]),
  personen_min  integer not null check (personen_min >= 1),
  personen_max  integer not null check (personen_max >= personen_min),
  kosten        numeric(6,2) not null check (kosten >= 0),
  ort           text not null check (ort in ('zuhause','draussen','stadt')),
  dauer_min     integer not null check (dauer_min > 0),
  kategorien    text[] not null default '{}' check (
                  kategorien <@ array['cozy','partytime','social','sporty','creative','foodie']::text[]),
  bild          text,
  created_at    timestamptz not null default now()
);

-- Row Level Security: Der Browser darf Aktivitäten nur LESEN.
alter table public.activities enable row level security;

drop policy if exists "Aktivitäten sind öffentlich lesbar" on public.activities;
create policy "Aktivitäten sind öffentlich lesbar"
  on public.activities for select
  to anon, authenticated
  using (true);
-- Absichtlich keine insert/update/delete-Policy: Schreiben ist für den Browser gesperrt.

-- Tabellenrecht: Neue Tabellen sind für die Data API nicht automatisch freigegeben.
-- Nur Lesen für den Browser (anon) und angemeldete Nutzer; Schreibrechte werden bewusst nicht vergeben.
grant select on public.activities to anon, authenticated;
