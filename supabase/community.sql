-- Planless? – Community: von Nutzer*innen vorgeschlagene Aktivitäten
-- Im Supabase-Dashboard unter "SQL Editor" ausführen (nach schema.sql). Mehrfaches Ausführen ist unkritisch.
--
-- Ablauf: Der Browser darf Vorschläge nur EINFÜGEN (immer unveröffentlicht) und nur FREIGEGEBENE lesen.
-- Freigegeben wird von Hand im Dashboard (Table Editor > suggestions > Spalte "freigegeben" auf true).

create table if not exists public.suggestions (
  id            uuid primary key default gen_random_uuid(),
  titel         text not null check (char_length(btrim(titel)) between 1 and 120),
  beschreibung  text not null check (char_length(btrim(beschreibung)) between 1 and 1000),
  tageszeiten   text[] not null check (
                  cardinality(tageszeiten) > 0
                  and tageszeiten <@ array['morgens','nachmittags','abends','nachts']::text[]),
  personen_min  integer not null check (personen_min between 1 and 100),
  personen_max  integer not null check (personen_max >= personen_min and personen_max <= 100),
  kosten        numeric(6,2) not null check (kosten >= 0 and kosten <= 1000),
  ort           text not null check (ort in ('zuhause','draussen','stadt')),
  dauer_min     integer not null check (dauer_min between 1 and 1440),
  kategorien    text[] not null default '{}' check (
                  kategorien <@ array['cozy','partytime','social','sporty','creative','foodie']::text[]),
  anzeigename   text check (anzeigename is null or char_length(btrim(anzeigename)) between 1 and 40),
  freigegeben   boolean not null default false,
  created_at    timestamptz not null default now()
);

-- Jahreszeiten: Neue Vorschläge gelten ganzjährig. Beim Freigeben kann man sie im Dashboard von Hand einschränken
-- (Spalte "jahreszeiten", z. B. {sommer}). Der Browser darf die Spalte nicht schreiben (siehe grant unten).
alter table public.suggestions add column if not exists jahreszeiten text[] not null
  default array['fruehling','sommer','herbst','winter']::text[]
  check (cardinality(jahreszeiten) > 0
         and jahreszeiten <@ array['fruehling','sommer','herbst','winter']::text[]);

alter table public.suggestions enable row level security;

-- Einfügen: erlaubt, aber nie als freigegeben.
drop policy if exists "Vorschläge dürfen eingereicht werden" on public.suggestions;
create policy "Vorschläge dürfen eingereicht werden"
  on public.suggestions for insert
  to anon, authenticated
  with check (freigegeben = false);

-- Lesen: nur freigegebene Vorschläge.
drop policy if exists "Freigegebene Vorschläge sind öffentlich lesbar" on public.suggestions;
create policy "Freigegebene Vorschläge sind öffentlich lesbar"
  on public.suggestions for select
  to anon, authenticated
  using (freigegeben = true);

-- Absichtlich keine update/delete-Policy.

-- Tabellenrechte: Der Browser darf nur die Spalten des Formulars schreiben (nicht id, freigegeben, created_at).
grant select on public.suggestions to anon, authenticated;
grant insert (titel, beschreibung, tageszeiten, personen_min, personen_max, kosten, ort, dauer_min, kategorien, anzeigename)
  on public.suggestions to anon, authenticated;
