# DESIGN.md – Gestaltung von Planless?

Dieses Dokument legt Look and Feel der Website fest. Grundlage ist das eigene Mockup (`design/planlos.png`) und das Farbkonzept
(`design/Farbkonzept.jpg`). Inhaltliche Grundlage ist `SPEC.md`. Die Daten kommen seit Schritt 7 aus Supabase (nur Lesen). Favoriten werden im Browser gespeichert (`localStorage`).
Weitere Funktionen kommen schrittweise dazu.

## 1. Grundentscheidungen

| Thema | Entscheidung |
|---|---|
| Name | **Planless?** (Arbeitstitel im Projekt: Activity-Generator) |
| Stimmung | Modern und clean: Cremeweiß und Hellblau, kräftiges Royalblau, Buttergelb und Altrosa als Akzente, große Fläche statt vieler Dekoration, Schreibschrift nur für Logo und Überschriften |
| Bedienung der Filter | Alles auf einer Seite, darunter der große Button "Make my day". Hauptbutton auf einem Laptop eventuell erst nach etwas Scrollen sichtbar (wegen der großzügigen Abstände) |
| Farbmodus | Nur hell. Ein Dunkelmodus ist vorerst gestrichen und kann später ergänzt werden |
| Geräte | Desktop first, danach Anpassung für Tablet und Smartphone |
| Sprache | Claim und Hauptbutton englisch ("Less scrolling. More living.", "Make my day", "What's the vibe?"), alle Bedienelemente, Beschriftungen und Meldungen deutsch mit du-Ansprache |

## 2. Umfang

Enthalten:
- Navigation: **Entdecken**, **Favoriten** (mit Zähler der gemerkten Aktivitäten) und **Ideen einreichen**
- Kopfbereich über die volle Breite mit Logo "Planless?", Claim und Einleitungssatz
- Filterbereich als weiße Karte (siehe Abschnitt 5)
- Ergebnis als Polaroid mit Foto, Titel, Beschreibung, Dauer, Personenanzahl und Kosten pro Person
- Button "Andere Idee" für einen neuen Vorschlag mit denselben Filtern, Link "Filter zurücksetzen"
- Hinweis, wenn keine Aktivität zu den Filtern passt
- **Merken:** Schalter im Ergebnis ("Merken" / "Gemerkt"), speichert die Aktivität im Browser
- **Favoritenseite** (`favoriten.html`): Karten der gemerkten Aktivitäten, Entfernen mit "Rückgängig", leerer Zustand
- **Seite "Ideen einreichen"** (`community.html`, früher "Community"): Vorschlagsformular (Titel, Beschreibung, Ort, Dauer, Kosten, Personen, Tageszeit, Kategorien, optionaler Name) in der weißen Karte über dem Kopfbereich, darunter die freigegebenen Vorschläge als Karten wie bei den Favoriten. Fehler stehen direkt am Feld (Rot, mit Text), nach dem Absenden erscheint eine Bestätigung. Freigegebene Vorschläge erscheinen auch im Generator mit dem Etikett "Von der Community"

- **Jahreszeit:** Kein eigener Filter. Der Generator schlägt automatisch nur Aktivitäten vor, die zur aktuellen Jahreszeit passen (Datum des Geräts). Favoriten und geteilte Links ignorieren die Jahreszeit.
- **Teilen:** Button "Teilen" im Ergebnis. Auf dem Handy öffnet er das Teilen-Menü des Geräts, sonst kopiert er Text und Link in die Zwischenablage (Rückmeldung "Link kopiert" im Button). Der Link zeigt auf genau eine Aktivität (`index.html?a=ID`). Wer ihn öffnet, sieht die Aktivität mit dem Hinweis "Jemand hat dir diese Idee geschickt." und dem Button "Eigene Idee finden". Text: "Wie wäre es mit: <Titel>? Planless hat's vorgeschlagen."

Noch nicht enthalten (später, laut SPEC.md): Kommentare.
Datenschutz: `datenschutz.html` (gleicher Kopfbereich wie die anderen Seiten, lesbarer Textblock mit neun Abschnitten), verlinkt im Fußbereich aller Seiten und im Hinweis unter dem Vorschlagsformular. Ein Impressum gibt es vorerst bewusst nicht.

Datenbasis: Tabelle `activities` in Supabase (Lesen). Ohne Zugangsdaten in `js/config.js` dient die Beispielliste `js/data.js` als Rückfall.
Community: Tabelle `suggestions` in Supabase. Der Browser darf Vorschläge nur einreichen (immer unveröffentlicht) und nur freigegebene lesen. Freigabe von Hand im Supabase-Dashboard (Spalte `freigegeben`).
Favoriten: nur die IDs der Aktivitäten im `localStorage` des Browsers (Schlüssel `planless.favoriten.v1`), ohne Anmeldung, nicht geräteübergreifend.

## 3. Farben

Farben sind als CSS-Variablen in `css/style.css` definiert. Die ersten sechs stammen aus dem Farbkonzept.

| Variable | Name | Hex | Verwendung |
|---|---|---|---|
| `--highlight` | Buttergelb | `#FFF0AD` | Highlights, aktive Nav-Pille, Text auf Royalblau, Glow hinter Logo und Polaroid |
| `--primary` | Royalblau | `#293DB8` | Logo, Buttons, Überschriften, Fokusrahmen |
| `--bg` | Warmes Cremeweiß | `#FAF8F3` | Seitenhintergrund |
| `--surface-blue` | Hellblau | `#E4EDFA` | Ergebnisbereich |
| `--text` | Anthrazit | `#242424` | Fließtext |
| `--accent-rose` | Altrosa | `#F2C6D0` | gewählte Chips, Kategorie-Tags |
| `--surface` | Weiß (Ergänzung) | `#FFFFFF` | Chips, Dropdowns, Polaroid |
| `--text-muted` | Grau (Ergänzung) | `#565656` | Nebentexte |
| `--primary-hover` | Dunkleres Blau (Ergänzung) | `#1F2F96` | Hauptbutton im Hover |
| `--control-border` | Blaugrau (Ergänzung) | `#6B79C4` | Rahmen von Dropdowns, Chips, Nav-Pillen |

**Regeln aus der Kontrastprüfung:**
- Buttergelb hat auf Cremeweiß nur etwa 1,1 : 1 und darf deshalb **nie** als Schrift oder Rahmen auf hellem Grund stehen. Auf Royalblau erreicht es etwa 7,5 : 1 (Hauptbutton).
- Weiße Flächen auf Cremeweiß (etwa 1,06 : 1) sind nicht als Bedienelement erkennbar. Chips, Dropdowns und Nav-Pillen bekommen deshalb einen Rahmen in `--control-border` (mind. 3 : 1).
- Altrosa hat auf Cremeweiß nur etwa 1,4 : 1. Gewählte Chips tragen deshalb zusätzlich einen blauen Rahmen und einen Haken.
- Textfarben erreichen mindestens 4,5 : 1, Rahmen von Bedienelementen mindestens 3 : 1 (WCAG AA). Das prüft `tests/contrast.test.js` automatisch gegen die Werte in `css/style.css`.

## 4. Typografie, Form und Bewegung

- **Schreibschrift** (Logo, "What's the vibe?", "Worauf hast du Lust?", Ergebnistitel, Bildunterschrift am Polaroid): **Reenie Beanie** (SIL OFL), eine dünne Handschrift, die nur groß eingesetzt wird.
  Im Mockup ist Moontime vorgesehen. Sie ist nicht frei lizenziert (nur privat kostenlos, nicht bei Google Fonts). Die erste Ersatzschrift Licorice war zu fein und schlecht lesbar,
  deshalb wurde nach einem Vergleich (`design/schriftvergleich.png`) zunächst Dancing Script Bold gewählt. Sie wirkte nicht modern genug, nach einem zweiten Vergleich
  (`design/schriftvergleich-2.png`) wird jetzt Reenie Beanie ausprobiert. Ein Tausch ist über `--font-script` möglich, siehe `fonts/README.md`.
- **Fließtext und Bedienelemente:** **DM Sans** (variabel, Gewichte 100–1000), Fallback `system-ui, sans-serif`. Beschriftungen und Buttons 600–700. Fließtext 17 px mit Zeilenhöhe 1,6.
- Größen (Desktop): Logo bis 11,5 rem, Zwischenüberschriften in Schreibschrift 3,5 rem, Ergebnistitel 4,25 rem, Claim bis 2,25 rem (DM Sans 800), Hauptbutton 1,625 rem.
- Einbindung: Schriftdateien (`.woff2`) liegen im Projekt unter `fonts/` und werden per `@font-face` mit `font-display: swap` geladen (kein Google-Fonts-Link, aus Datenschutzgründen).
- Ecken: Ergebnisbereich 32 px, Buttons, Chips, Dropdowns und Nav-Pillen voll abgerundet (Pill-Form).
- Schatten: weich, bläulich (z. B. Hauptbutton `0 12px 32px rgba(41, 61, 184, 0.35)`), Polaroid grau.
- Polaroid: weißer Rahmen, leicht gedreht (-3°), gelber Glow dahinter. Bild quadratisch (600 × 600), Bildunterschrift in Schreibschrift zeigt den Ort ("Zuhause", "Draußen", "In der Stadt"). Ohne Foto erscheint ein Emoji der ersten Kategorie auf Buttergelb.
- Bewegung: kurze, sanfte Übergänge (150–250 ms) beim Hover und beim Erscheinen des Ergebnisses; bei `prefers-reduced-motion` entfallen Animationen.

## 5. Layout (Desktop first)

Maximale Inhaltsbreite 1120 px (Seitenabstand 32 px). Der Kopfbereich geht über die **volle Breite**, Texte sind linksbündig an der Inhaltsspalte ausgerichtet. Großzügige Abstände: zwischen den Hauptabschnitten 72 px, zwischen Feldern 28–32 px, Innenabstand der Karten 56 px. Aufbau von oben nach unten:

1. **Kopfbereich** (volle Breite, hellblau, unten abgerundet, gelber Glow hinter der Überschrift; auf allen drei Seiten gleich hoch, mit gleich großer Überschrift an derselben Stelle):
   - **Navigation** rechts oben: drei Pillen (aktive Seite in Buttergelb, Favoriten mit Zähler, Ideen einreichen)
   - Logo "Planless?" in Schreibschrift, Claim "Less scrolling. More living.", Einleitungssatz
2. **Filterbereich** als weiße Karte, die 88 px in den Kopfbereich hineinragt:
   - Überschrift "What's the vibe?"
   - Fünf Dropdowns nebeneinander, jeweils mit Beschriftung darüber
   - Überschrift "Worauf hast du Lust?" mit sechs Kategorie-Chips (Mehrfachauswahl, linksbündig)
   - Hauptbutton **"Make my day"** mit Textlink "Filter zurücksetzen" daneben
3. **Ergebnisbereich** (erst nach dem Klick sichtbar), hellblaue Fläche:
   - links das Polaroid, rechts Kategorie-Tags, Titel, Info-Zeile, Beschreibung, "Merken" (Schalter) und "Teilen"
   - unten Trennlinie, "Andere Idee", "Filter zurücksetzen" und Hinweis "N passende Aktivitäten"
4. **Fußbereich:** Link "Datenschutz"

### Favoritenseite

- Kopfbereich genau wie auf der Startseite (gleiche Höhe, Überschriftgröße und Position): Überschrift "Favoriten", Claim "Deine gemerkten Ideen.", Einleitungssatz und Hinweis unter der Liste, dass die Favoriten nur in diesem Browser gespeichert sind und beim Löschen von Verlauf und Websitedaten verloren gehen
- Leiste mit Anzahl ("3 Favoriten") und Link "Zurück zum Entdecken"
- Raster aus weißen Karten (3 Spalten Desktop, 2 Tablet, 1 Handy), neueste Favoriten zuerst. Jede Karte: Foto (oder Emoji auf Buttergelb) mit Ort-Etikett, Herz-Button oben rechts zum Entfernen, Kategorie-Tags, Titel in Schreibschrift, Dauer/Personen/Kosten, Beschreibung
- Entfernen blendet eine Meldung mit "Rückgängig" ein (Fokus springt dorthin, Screenreader erhalten die Meldung über `role="status"`)
- Leerer Zustand: Herz-Symbol, "Noch nichts gemerkt", Erklärung und Button "Ideen entdecken"

### Filter

| Filter | Beschriftung | Bedienung | Optionen |
|---|---|---|---|
| Tageszeit | "Tageszeit?" | Dropdown | Egal, Morgens, Nachmittags, Abends, Nachts |
| Ort | "Wo?" | Dropdown | Egal, Zuhause, Draußen, In der Stadt |
| Personenanzahl | "Mit wem?" | Dropdown | Egal, Allein, Zu zweit, 3–5 Personen, 6 oder mehr |
| Budget | "Budget pro Person?" | Dropdown | Egal, Kostenlos, bis 10 €, bis 25 €, bis 50 € |
| Dauer | "Wie lange?" | Dropdown | Egal, bis 1 Std., 1–3 Std., Halber Tag, Ganzer Tag |
| Kategorien | "Worauf hast du Lust?" | Mehrfachauswahl (Chips) | Cozy, Partytime, Social, Sporty, Creative, Foodie |

"Egal" ist jeweils vorausgewählt und ignoriert den Filter. Bei den Kategorien reicht es, wenn eine der gewählten Kategorien zur Aktivität passt (ODER-Verknüpfung), damit nicht zu oft nichts gefunden wird. Aktivitäten ohne Kategorie erscheinen nur, wenn keine Kategorie gewählt ist. Kosten sind immer **pro Person** angegeben.

### Ergebnis

- Kleine Tags mit den Kategorien (Altrosa)
- Titel der Aktivität in Schreibschrift
- Info-Zeile mit drei Angaben und Icons: **Dauer** (z. B. "90 min", "2 Std."), **Personenanzahl** (z. B. "Zu zweit", "1–4 Personen"), **Kosten** (z. B. "8 € pro Person", "kostenlos")
- Kurze Beschreibung (2–3 Sätze)
- "Andere Idee" liefert nie zweimal hintereinander dieselbe Aktivität. Gibt es nur einen Treffer, ist der Button deaktiviert und der Hinweis lautet "Das ist die einzige passende Aktivität."
- Leerer Zustand: "Hmm, nichts gefunden. Dazu fällt uns gerade nichts ein. Probier es mit weniger Filtern." plus Button "Filter zurücksetzen"
- Nach dem Klick scrollt die Seite nur so weit, dass das Ergebnis sichtbar ist (bei sehr hohem Ergebnis nach oben ausgerichtet)

## 6. Responsives Verhalten

| Breite | Verhalten |
|---|---|
| ab 1100 px | Fünf Dropdowns nebeneinander, Polaroid links neben dem Text, Favoriten in 3 Spalten |
| 860–1099 px | Drei Dropdowns pro Zeile, Polaroid links neben dem Text |
| 600–859 px | Polaroid über dem Text, Chips umbrechen |
| unter 600 px | Seitenabstand 20 px, zwei Dropdowns pro Zeile, Nav-Pillen zentriert in einer Zeile, Buttons über die volle Breite, Favoriten einspaltig |

## 7. Barrierefreiheit

- Alle Dropdowns, Chips und Buttons per Tastatur erreichbar, sichtbarer Fokusrahmen (3 px in `--primary`)
- Dropdowns mit `label`, Kategorien als `fieldset`/`legend`
- Neues Ergebnis wird Screenreadern angekündigt (`aria-live="polite"`)
- Gewählte Chips sind nicht nur durch Farbe erkennbar (zusätzlich Haken-Symbol und Rahmen)
- Eine Schaltfläche, die gerade nicht benutzbar ist (z. B. "Andere Idee" bei nur einem Treffer), ist deaktiviert
- "Merken" ist ein Schalter (`aria-pressed`), der Zähler in der Navigation wird Screenreadern vorgelesen
- Mindesthöhe für Bedienelemente: 44 px
- Fotos sind dekorativ (`alt=""`), der Titel steht direkt daneben
- Sinnvolle Seitentitel, `lang="de"`

## 8. Offene Punkte

- Moontime statt Dancing Script, sobald eine lizenzierte Datei vorliegt
- Fotos für die übrigen Aktivitäten (bisher 13 von 40, siehe `images/CREDITS.md`)
- Kommentare in der Community und Mobilnavigation bei mehr Menüpunkten (mit der jeweiligen Funktion)
- Favoriten sind nur im Browser gespeichert, eine geräteübergreifende Speicherung (z. B. anonyme Supabase-Anmeldung) ist offen
- Reenie Beanie ist eine Testschrift: bei Bedarf gegen eine besser lesbare Schrift tauschen
- Datenschutzerklärung und Impressum rechtlich prüfen lassen (Datenschutzerklärung ist vorhanden, Impressum bewusst vorerst nicht)
- Entscheidung, ob die handgezeichneten Pfeile über dem Hauptbutton aus dem Mockup noch ergänzt werden (bisher weggelassen, um Platz über dem Seitenumbruch zu sparen)
- Dunkelmodus (bei Bedarf später)
