# Planless? (Activity-Generator)

Eine kleine Website für Leute, die Langeweile haben und Ideen für ihre Freizeit suchen. Du wählst Tageszeit, Ort,
Personenanzahl, Budget pro Person, Dauer und Kategorien und bekommst eine zufällige, passende Aktivität vorgeschlagen.

**Live ansehen:** https://evonvacano-ai.github.io/activity-generator/

Projektidee und Testfälle stehen in [SPEC.md](SPEC.md), die Gestaltung in [DESIGN.md](DESIGN.md), jeder Entwicklungsschritt mit
Prompts, Prüfungen und Entscheidungen in [LOG.md](LOG.md).

## Was die Seite kann

- **Generator:** Filter nach Tageszeit, Ort, Personenzahl, Budget, Dauer und Kategorien. Passend zur aktuellen Jahreszeit (nach dem Datum des Geräts) gibt es zufällige Vorschläge, "Andere Idee" liefert den nächsten.
- **Favoriten:** Mit "Merken" speicherst du Ideen im Browser (`localStorage`), ohne Anmeldung. Sie stehen auf `favoriten.html`.
- **Teilen:** Jede Aktivität lässt sich per Link teilen (`index.html?a=ID`, Teilen-Menü des Geräts oder Link kopieren).
- **Ideen einreichen** (`community.html`): Eigene Aktivitäten vorschlagen, anonym. Sie erscheinen erst nach einer Freigabe von Hand im Supabase-Dashboard, dann auch im Generator.
- **Datenschutz:** `datenschutz.html`.
- **Noch nicht umgesetzt:** Likes als Zähler in der Datenbank und Kommentare.

Die Aktivitäten liegen in einer Datenbank bei Supabase (nur Lesen für den Browser). Solange in `js/config.js` keine Zugangsdaten
stehen, nutzt die Seite die Beispielliste aus `js/data.js`.

## Lokal ausprobieren

`index.html` im Browser öffnen (Doppelklick genügt) oder mit einem kleinen Server ausliefern:

```
python3 -m http.server 8000
```

und dann http://localhost:8000 öffnen. Schriften liegen in `fonts/`, externe Anfragen gehen nur an die eigene Supabase-URL.

## Eigene Datenbank einrichten (optional)

Das brauchst du nur, wenn du eine eigene Kopie der Datenbank betreiben willst. Zum Ansehen der Seite genügt der Link oben.

1. Kostenloses Projekt auf supabase.com anlegen (Region in Europa, z. B. Frankfurt).
2. Im *SQL Editor* nacheinander ausführen: `supabase/schema.sql`, `supabase/community.sql` (Tabelle für Vorschläge) und `supabase/seed.sql` (Aktivitäten).
3. Unter *Project Settings → API* die Project URL und den `anon`/`publishable` Key in `js/config.js` eintragen.
   Der `service_role`/`secret` Key gehört **nie** in dieses Projekt oder nach Git.

Der Browser darf Aktivitäten nur lesen und Vorschläge nur einreichen (Row Level Security, siehe die SQL-Dateien). Alle SQL-Dateien lassen sich gefahrlos erneut ausführen.

**Aktivitäten ergänzen oder ändern:** Zuerst in `js/data.js` eintragen (mit `emoji`, optional `jahreszeiten` und `bild`), dann `supabase/seed.sql` daraus neu erzeugen und im SQL Editor ausführen.

- **Jahreszeiten:** Jede Aktivität hat `jahreszeiten` (`fruehling`, `sommer`, `herbst`, `winter`). Die Seite zeigt nur Ideen, die zur aktuellen Jahreszeit passen (meteorologisch: März bis Mai Frühling, Juni bis August Sommer, September bis November Herbst, sonst Winter). Fehlt die Angabe, gilt eine Aktivität ganzjährig, das gilt auch für neue Vorschläge (von Hand im Dashboard einschränkbar). Favoriten und geteilte Links zeigen die Aktivität unabhängig von der Jahreszeit.
- **Emoji:** Ohne Foto erscheint auf dem Polaroid das `emoji` der Aktivität, fehlt es (z. B. bei Vorschlägen), das Emoji der ersten Kategorie.

## Tests

Benötigt Node.js (ab Version 20), keine weiteren Pakete:

```
node --test
```

Geprüft werden die Filterlogik (u. a. Testfall 1 aus der SPEC.md), die Favoriten (Testfall 2), die Anbindung an Supabase samt Community-Vorschlägen, das Teilen (Links und Teilen-Ablauf), die Jahreszeiten, die Beispieldaten samt Bildnachweisen, die Datenschutzseite (Links, keine fremden Server, erwähnte Speicherungen) und die Farbkontraste.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html`, `favoriten.html`, `community.html`, `datenschutz.html`, `css/style.css` | Seiten und Gestaltung |
| `js/data.js` | Beispiel-Aktivitäten (Fallback und Quelle für `supabase/seed.sql`) |
| `js/config.js`, `js/api.js` | Supabase-Zugangsdaten und Laden der Aktivitäten |
| `js/filter.js` | Filter, Jahreszeit und Zufallsauswahl (ohne DOM, getestet) |
| `js/format.js`, `js/favoriten.js`, `js/teilen.js` | Formatierung, Favoriten-Speicher und Teilen-Links (ohne DOM, getestet) |
| `js/ui.js` | Gemeinsame Bausteine der Oberfläche (Icons, Foto, Zähler) |
| `js/app.js`, `js/favoriten-seite.js`, `js/community-seite.js`, `js/datenschutz-seite.js` | Bedienung der einzelnen Seiten |
| `supabase/` | Datenbankschema, Tabelle für Vorschläge und Beispieldaten (SQL) |
| `fonts/` | Reenie Beanie und DM Sans (selbst gehostet), mit Lizenzhinweis |
| `images/` | Fotos zu den Aktivitäten (Pexels) und `CREDITS.md` |
| `design/` | Entwürfe und Vergleiche aus der Gestaltung (Farbkonzept, Schriftvergleiche, Mockup) |
| `tests/` | Automatische Tests |
| `SPEC.md`, `DESIGN.md` | Projektidee und Gestaltung |
| `CLAUDE.md` | Arbeitsanweisungen für die Zusammenarbeit mit Claude Code |
| `LOG.md`, `sessions/` | Entwicklungslog und exportierte Sitzungen |

## Ausblick (offene Entscheidungen)

- **Likes und Favoriten ohne Registrierung:** vorerst entschieden: nur `localStorage` (einfach, ohne Konto, aber nicht geräteübergreifend, auf der Favoritenseite steht ein Hinweis). Likes als Zähler in der Datenbank (anonyme Supabase-Anmeldung mit Row Level Security) wären später möglich.
- **Eigene Vorschläge:** umgesetzt mit der Tabelle `suggestions` (`supabase/community.sql`, nach `schema.sql` ausführen). **Kommentare:** vorerst nicht umgesetzt, später möglich als Tabelle `comments` mit denselben Regeln.
- **Bilder:** Aktuell steht in der Spalte `bild` nur ein Pfad (`images/…`), die Dateien liegen im Projekt. Bei vielen Aktivitäten oder Bildern von Nutzer*innen wäre Supabase Storage (öffentlicher Bucket, URL in `bild`) sinnvoll. Dann auch: Dateigröße und Typ begrenzen, Bilder vor dem Hochladen verkleinern, Rechte klären (bisher `images/CREDITS.md`).
- **Viele Aktivitäten:** Bisher lädt `js/api.js` alle Zeilen auf einmal. Bei sehr großen Datenmengen sollte der Filter in der Datenbank laufen und nur die nötigen Spalten geladen werden.
- **Veröffentlichung, Datenschutz und Impressum:** Die Seite liegt auf GitHub Pages (https://evonvacano-ai.github.io/activity-generator/). Die Datenschutzerklärung steht in `datenschutz.html` (verantwortlich: Name und E-Mail, ohne Anschrift; Einschätzung der Übermittlung in die USA nicht rechtlich geprüft). Ein Impressum gibt es vorerst bewusst nicht, ob es nötig ist, hängt davon ab, ob das Angebot als geschäftsmäßig gilt. Beides rechtlich prüfen lassen, wenn die Seite breiter genutzt wird.
