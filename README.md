# Planless? (Activity-Generator)

Eine kleine Website für Leute, die Langeweile haben und Ideen für ihre Freizeit suchen. Du wählst Tageszeit, Ort,
Personenanzahl, Budget pro Person, Dauer und Kategorien und bekommst eine zufällige, passende Aktivität vorgeschlagen.
Projektidee und Testfälle stehen in [SPEC.md](SPEC.md), Gestaltung in [DESIGN.md](DESIGN.md).

**Stand:** Frontend mit Supabase-Anbindung für die Aktivitäten (nur Lesen). Solange in `js/config.js` keine Zugangsdaten stehen, nutzt die Seite die Beispielliste aus `js/data.js`.
Favoriten ("Merken") werden im Browser gespeichert (`localStorage`), ohne Anmeldung, und auf der Seite `favoriten.html` angezeigt. Auf `community.html` (Menüpunkt "Ideen einreichen") können eigene Aktivitäten vorgeschlagen werden (anonym, erst nach Freigabe im Supabase-Dashboard sichtbar, dann auch im Generator). Aktivitäten lassen sich per Link teilen (`index.html?a=ID`, Teilen-Menü des Geräts oder Link kopieren). Likes in der Datenbank und Kommentare sind vorerst nicht umgesetzt.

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

**Aktivitäten ergänzen oder ändern:** Neue Einträge zuerst in `js/data.js` anlegen (mit passendem `emoji`) und `supabase/seed.sql` daraus neu erzeugen. Dann im SQL Editor erst `schema.sql` (legt bei bestehenden Datenbanken die Spalten `emoji` und `jahreszeiten` an), bei Bedarf `community.sql` (Spalte `jahreszeiten` bei den Vorschlägen) und danach `seed.sql` ausführen. Beides lässt sich gefahrlos wiederholen.

**Jahreszeiten:** Jede Aktivität hat `jahreszeiten` (`fruehling`, `sommer`, `herbst`, `winter`). Die Seite schlägt automatisch nur Aktivitäten vor, die zur aktuellen Jahreszeit passen (meteorologisch: März bis Mai Frühling, Juni bis August Sommer, September bis November Herbst, sonst Winter). Fehlt die Angabe, gilt eine Aktivität ganzjährig, das gilt auch für neue Community-Vorschläge (Einschränken von Hand im Supabase-Dashboard). Favoriten und geteilte Links zeigen die Aktivität unabhängig von der Jahreszeit. Ohne Foto erscheint auf dem Polaroid das `emoji` der Aktivität, fehlt es (z. B. bei Community-Vorschlägen), das Emoji der ersten Kategorie.

## Tests

Benötigt Node.js (ab Version 20), keine weiteren Pakete:

```
node --test
```

Geprüft werden die Filterlogik (u. a. Testfall 1 aus der SPEC.md), die Favoriten (Testfall 2), die Anbindung an Supabase samt Community-Vorschlägen, das Teilen (Links und Teilen-Ablauf), die Beispieldaten samt Bildnachweisen und die Farbkontraste.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html`, `favoriten.html`, `community.html`, `datenschutz.html`, `css/style.css` | Seiten und Gestaltung |
| `js/data.js` | Beispiel-Aktivitäten (Fallback und Quelle für `supabase/seed.sql`) |
| `js/config.js`, `js/api.js` | Supabase-Zugangsdaten und Laden der Aktivitäten |
| `supabase/` | Datenbankschema und Beispieldaten (SQL) |
| `js/filter.js` | Filter und Zufallsauswahl (ohne DOM, getestet) |
| `js/format.js`, `js/favoriten.js`, `js/teilen.js` | Formatierung, Favoriten-Speicher und Teilen-Links (ohne DOM, getestet) |
| `js/ui.js` | Gemeinsame Bausteine der Oberfläche (Icons, Foto, Zähler) |
| `js/app.js`, `js/favoriten-seite.js`, `js/community-seite.js` | Bedienung der Seiten Entdecken, Favoriten und Ideen einreichen (`community.html`) |
| `fonts/` | Reenie Beanie und DM Sans (selbst gehostet) |
| `images/` | Fotos zu den Aktivitäten (Pexels) und `CREDITS.md` |
| `tests/` | Automatische Tests |
| `LOG.md`, `sessions/` | Entwicklungslog und exportierte Sitzungen |

## Ausblick (offene Entscheidungen)

- **Likes und Favoriten ohne Registrierung:** vorerst entschieden: nur `localStorage` (einfach, ohne Konto, aber nicht geräteübergreifend, auf der Favoritenseite steht ein Hinweis). Likes als Zähler in der Datenbank (anonyme Supabase-Anmeldung mit Row Level Security) wären später möglich.
- **Eigene Vorschläge:** umgesetzt mit der Tabelle `suggestions` (`supabase/community.sql`, nach `schema.sql` ausführen). **Kommentare:** vorerst nicht umgesetzt, später möglich als Tabelle `comments` mit denselben Regeln.
- **Bilder:** Aktuell steht in der Spalte `bild` nur ein Pfad (`images/…`), die Dateien liegen im Projekt. Bei vielen Aktivitäten oder Bildern von Nutzer*innen wäre Supabase Storage (öffentlicher Bucket, URL in `bild`) sinnvoll. Dann auch: Dateigröße und Typ begrenzen, Bilder vor dem Hochladen verkleinern, Rechte klären (bisher `images/CREDITS.md`).
- **Viele Aktivitäten:** Bisher lädt `js/api.js` alle Zeilen auf einmal. Bei sehr großen Datenmengen sollte der Filter in der Datenbank laufen und nur die nötigen Spalten geladen werden.
- **Veröffentlichung, Datenschutz und Impressum:** Die Seite liegt auf GitHub Pages (https://evonvacano-ai.github.io/activity-generator/). Die Datenschutzerklärung steht in `datenschutz.html` (verantwortlich: Name und E-Mail, ohne Anschrift; Einschätzung der Übermittlung in die USA nicht rechtlich geprüft). Ein Impressum gibt es vorerst bewusst nicht, ob es nötig ist, hängt davon ab, ob das Angebot als geschäftsmäßig gilt. Beides rechtlich prüfen lassen, wenn die Seite breiter genutzt wird.
