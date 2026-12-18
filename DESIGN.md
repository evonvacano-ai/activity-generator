# DESIGN.md – Gestaltung des Activity-Generators

Dieses Dokument legt Look and Feel der Website fest. Inhaltliche Grundlage ist `SPEC.md`.
Der erste Entwurf umfasst **nur das Frontend** ohne Datenbankanbindung. Weitere Funktionen kommen schrittweise dazu.

## 1. Grundentscheidungen

| Thema | Entscheidung |
|---|---|
| Stimmung | Cozy und warm: weiche Erdtöne, runde Formen, sanfte Schatten, freundliche Texte |
| Bedienung der Filter | Alles auf einer Seite, darunter ein großer Button "Aktivität generieren" |
| Farbmodus | Hell und dunkel, automatisch nach Geräteeinstellung (`prefers-color-scheme`) |
| Geräte | Desktop first, danach Anpassung für Tablet und Smartphone |
| Sprache | Deutsch, du-Ansprache |

## 2. Umfang des ersten Entwurfs

Enthalten:
- Kopfbereich mit Titel und kurzem Einleitungssatz
- Filterbereich (siehe Abschnitt 5)
- Ergebniskarte mit Titel, Beschreibung, geschätzten Kosten und Dauer
- Button "Andere Aktivität" für einen neuen Vorschlag mit denselben Filtern
- Hinweis, wenn keine Aktivität zu den Filtern passt

Noch nicht enthalten (später, laut SPEC.md): Liken und Favoritenliste, Teilen, eigene Aktivitäten vorschlagen, Kommentare.
In der Ergebniskarte wird dafür Platz in der unteren Leiste eingeplant, die Buttons erscheinen aber erst mit der jeweiligen Funktion.

Datenbasis im ersten Entwurf: eine kleine feste Liste von Beispiel-Aktivitäten im Code. Sie wird später durch die Datenbank ersetzt.

## 3. Farben

Farben sind als CSS-Variablen definiert, damit der Wechsel zwischen hell und dunkel an einer Stelle passiert.

| Variable | Hell | Dunkel | Verwendung |
|---|---|---|---|
| `--bg` | `#FBF4EA` | `#231A15` | Seitenhintergrund |
| `--surface` | `#FFFBF5` | `#2E231C` | Karten, Filterbereich |
| `--text` | `#3B2A20` | `#F3E6D6` | Haupttext |
| `--text-muted` | `#7A6657` | `#B9A28E` | Nebentexte, Beschriftungen |
| `--primary` | `#B25427` | `#E08A5F` | Hauptbutton, aktive Chips (Terrakotta) |
| `--primary-hover` | `#9A4520` | `#EBA07A` | Hover und Fokus |
| `--on-primary` | `#FFFFFF` | `#231A15` | Text auf Primärfarbe |
| `--accent-sage` | `#8DA17D` | `#A3B894` | Dekor, Kategorie-Chips (Salbei) |
| `--accent-honey` | `#E9B44C` | `#F0C36A` | Hervorhebungen, Kostenanzeige (Honig) |
| `--border` | `#EADBC8` | `#44352B` | Rahmen, Trennlinien |
| `--control-border` | `#9C8068` | `#8A7463` | Rahmen von Chips und Platzhalter (mind. 3 : 1) |
| `--on-sage` | `#26301F` | `#1E2819` | Text auf Kategorie-Tags |
| `--on-honey` | `#3B2A20` | `#231A15` | Text auf Info-Pillen |

Hinweis: Textfarben auf den Hintergründen erreichen mindestens Kontrast 4,5 : 1, Rahmen von Bedienelementen mindestens 3 : 1 (WCAG AA). Das prüft `tests/contrast.test.js` automatisch gegen die Werte in `css/style.css`.

## 4. Typografie, Form und Bewegung

- Überschriften: **Cantata One** (Serifenschrift, nur ein Schnitt: Regular), Fallback `Georgia, serif`
- Fließtext und Bedienelemente: **Smooch Sans** (schmale Sans, variabel, Gewichte 100–900), Fallback `system-ui, sans-serif`
- Gewicht für Fließtext: 400, für Beschriftungen und Buttons 600
- Größen (Desktop): H1 3 rem, H2 1,75 rem, Text 1,25 rem (20 px), Beschriftungen 1,125 rem. Smooch Sans ist schmal und wirkt kleiner als andere Schriften, deshalb sind die Größen höher gewählt.
- Einbindung: Schriftdateien (`.woff2`) liegen im Projekt unter `fonts/` und werden per `@font-face` mit `font-display: swap` geladen (kein Google-Fonts-Link, aus Datenschutzgründen)
- Ecken: Karten 20 px, Buttons und Chips voll abgerundet (Pill-Form)
- Schatten: weich und warm, z. B. `0 8px 24px rgba(59, 42, 32, 0.10)` (im Dunkelmodus schwächer)
- Abstände: Raster mit 8 px
- Bewegung: kurze, sanfte Übergänge (150–250 ms) beim Hover und beim Erscheinen der Ergebniskarte; bei `prefers-reduced-motion` entfallen Animationen

## 5. Layout (Desktop first)

Maximale Inhaltsbreite 1100 px, zentriert. Aufbau von oben nach unten:

1. **Kopfbereich:** Titel "Activity-Generator", darunter ein Satz wie "Keine Idee, was du heute machen sollst? Wir helfen dir."
2. **Hauptbereich in zwei Spalten** (Desktop ab 900 px):
   - Links (ca. 40 %): **Filterkarte**
   - Rechts (ca. 60 %): **Ergebnisbereich** mit Platzhalter ("Wähle deine Filter und lass dich überraschen"), nach dem Generieren die Ergebniskarte
3. **Fußbereich:** kurzer Hinweis, Platz für spätere Links.

### Filterkarte

Jeder Filter hat eine kleine Überschrift und Auswahl-Chips. Standard ist jeweils "Egal".

| Filter | Bedienung | Optionen |
|---|---|---|
| Tageszeit | eine Auswahl | Morgens, Nachmittags, Abends, Nachts, Egal |
| Personenanzahl | eine Auswahl | Allein, Zu zweit, 3–5, 6 oder mehr, Egal |
| Budget | eine Auswahl | Kostenlos, bis 10 €, bis 25 €, bis 50 €, Egal |
| Ort | eine Auswahl | Zuhause, Draußen, In der Stadt, Egal |
| Dauer | eine Auswahl | bis 1 Std., 1–3 Std., halber Tag, ganzer Tag, Egal |
| Kategorien | Mehrfachauswahl | Zuhause, Cozy, Party, Social (später erweiterbar) |

"Egal" ignoriert den jeweiligen Filter. Bei den Kategorien reicht es, wenn eine der gewählten Kategorien zur Aktivität passt (ODER-Verknüpfung), damit nicht zu oft nichts gefunden wird. Aktivitäten ohne Kategorie erscheinen nur, wenn keine Kategorie gewählt ist.

Unter den Filtern: großer Hauptbutton **"Aktivität generieren"** und ein kleiner Textbutton "Filter zurücksetzen".

### Ergebniskarte

- Kleines Label mit den Kategorien (Salbei-Chips)
- Titel der Aktivität (Cantata One, groß)
- Kurze Beschreibung (2–3 Sätze)
- Info-Zeile mit zwei Angaben: **Kosten** (z. B. "ca. 5 €") und **Dauer** (z. B. "ca. 2 Std."), jeweils mit kleinem Icon
- Untere Leiste: Button **"Andere Aktivität"** und Hinweis "N passende Aktivitäten"; Platz für spätere Buttons (Liken, Teilen). Es wird nie zweimal hintereinander dieselbe Aktivität gezeigt. Gibt es nur einen Treffer, ist der Button deaktiviert und der Hinweis lautet "Das ist die einzige passende Aktivität."
- Leerer Zustand: freundliche Meldung "Dazu fällt uns gerade nichts ein. Probier es mit weniger Filtern." plus Button "Filter zurücksetzen"

## 6. Responsives Verhalten

| Breite | Verhalten |
|---|---|
| ab 900 px | Zwei Spalten, wie oben |
| 600–899 px | Eine Spalte: erst Filter, dann Ergebnis; Chips umbrechen; nach dem Generieren wird das Ergebnis ins Bild gescrollt |
| unter 600 px | Eine Spalte, Seitenabstand 16 px, Buttons über die volle Breite, Ergebniskarte erscheint direkt unter dem Button und wird ins Bild gescrollt |

## 7. Barrierefreiheit

- Alle Chips und Buttons per Tastatur erreichbar, sichtbarer Fokusrahmen (2 px in `--primary`)
- Auswahl-Gruppen als semantische Gruppen mit Beschriftung (`fieldset`/`legend` oder `role="group"`)
- Neues Ergebnis wird Screenreadern angekündigt (`aria-live="polite"`)
- Aktive Chips sind nicht nur durch Farbe erkennbar (zusätzlich Haken-Symbol)
- Mindestgröße für Bedienelemente: 44 × 44 px
- Sinnvolle Seitentitel, `lang="de"`

## 8. Offene Punkte

- Konkrete Icons (z. B. eigener Satz oder Icon-Bibliothek)
- Logo oder Illustration im Kopfbereich
- Gestaltung von Favoritenliste, Kommentaren und Vorschlagsformular (mit der jeweiligen Funktion)
