# Planless? (Activity-Generator)

Eine kleine Website für Leute, die Langeweile haben und Ideen für ihre Freizeit suchen. Du wählst Tageszeit, Ort,
Personenanzahl, Budget pro Person, Dauer und Kategorien und bekommst eine zufällige, passende Aktivität vorgeschlagen.
Projektidee und Testfälle stehen in [SPEC.md](SPEC.md), Gestaltung in [DESIGN.md](DESIGN.md).

**Stand:** Frontend mit Supabase-Anbindung für die Aktivitäten (nur Lesen). Solange in `js/config.js` keine Zugangsdaten stehen, nutzt die Seite die Beispielliste aus `js/data.js`.
Favoriten, Teilen, eigene Vorschläge und Kommentare folgen später (die Buttons und Menüpunkte sind schon sichtbar, aber deaktiviert).

## Starten

`index.html` im Browser öffnen (Doppelklick genügt). Alternativ lokal ausliefern:

```
python3 -m http.server 8000
```

und dann http://localhost:8000 öffnen. Schriften liegen in `fonts/`; externe Anfragen gehen nur an die eigene Supabase-URL.

## Supabase einrichten

1. Kostenloses Projekt auf supabase.com anlegen (Region Frankfurt).
2. Im *SQL Editor* nacheinander `supabase/schema.sql` und `supabase/seed.sql` ausführen.
3. Unter *Project Settings → API* die Project URL und den `anon`/`publishable` Key in `js/config.js` eintragen.
   Der `service_role`/`secret` Key gehört **nie** in dieses Projekt oder nach Git.

Der Browser darf Aktivitäten nur lesen (Row Level Security, siehe `schema.sql`).

## Tests

Benötigt Node.js (ab Version 20), keine weiteren Pakete:

```
node --test
```

Geprüft werden die Filterlogik (u. a. Testfall 1 aus der SPEC.md), die Beispieldaten samt Bildnachweisen und die Farbkontraste.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html`, `css/style.css` | Seite und Gestaltung |
| `js/data.js` | Beispiel-Aktivitäten (Fallback und Quelle für `supabase/seed.sql`) |
| `js/config.js`, `js/api.js` | Supabase-Zugangsdaten und Laden der Aktivitäten |
| `supabase/` | Datenbankschema und Beispieldaten (SQL) |
| `js/filter.js` | Filter und Zufallsauswahl (ohne DOM, getestet) |
| `js/app.js` | Bedienung der Oberfläche |
| `fonts/` | Licorice und DM Sans (selbst gehostet) |
| `images/` | Fotos zu den Aktivitäten (Pexels) und `CREDITS.md` |
| `tests/` | Automatische Tests |
| `LOG.md`, `sessions/` | Entwicklungslog und exportierte Sitzungen |
