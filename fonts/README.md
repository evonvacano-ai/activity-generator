# Schriften

Selbst gehostet, damit beim Seitenaufruf keine Daten an Dritte (z. B. Google) übertragen werden.
Beide Schriften stehen unter der SIL Open Font License 1.1 (https://openfontlicense.org), Nutzung und Weitergabe auf Websites sind erlaubt.

| Datei | Schrift | Verwendung |
|---|---|---|
| `reenie-beanie-400.woff2` | Reenie Beanie, Regular (400), Latin-Subset | Logo und Überschriften in Schreibschrift |
| `dancing-script-700.woff2` | Dancing Script, Bold (700), Latin-Subset | Nicht mehr eingebunden, nur noch als Rückfall aufbewahrt |
| `dm-sans-variable.woff2` | DM Sans, variabel (Gewichte 100–1000), Latin-Subset | Fließtext und Bedienelemente |

Quelle: Fontsource (https://fontsource.org), geladen über jsDelivr:
- https://cdn.jsdelivr.net/fontsource/fonts/reenie-beanie@latest/latin-400-normal.woff2 (Lizenz OFL-1.1 über die Fontsource-API geprüft)
- https://cdn.jsdelivr.net/fontsource/fonts/dancing-script@latest/latin-700-normal.woff2
- https://cdn.jsdelivr.net/fontsource/fonts/dm-sans:vf@latest/latin-wght-normal.woff2

Der Latin-Subset enthält die deutschen Umlaute, ß und das Eurozeichen.

## Hinweis zu Moontime und Licorice

Im Mockup ist als Schreibschrift **Moontime** vorgesehen. Sie ist nicht bei Google Fonts oder Fontsource erhältlich
und laut den Download-Seiten nur für den privaten Gebrauch frei (kommerziell kostenpflichtig). Ein erster Ersatz war
**Licorice** (OFL), sie war aber bei kleinen Überschriften und langen Titeln zu fein. Nach einem Vergleich mehrerer freier
Schreibschriften (`design/schriftvergleich.png`) wurde zunächst **Dancing Script Bold** verwendet. Weil die Schrift nicht modern und clean genug wirkte,
wurde in einem zweiten Vergleich (`design/schriftvergleich-2.png`, 20 weitere Schriften) **Reenie Beanie** ausprobiert.
Reenie Beanie ist sehr dünn und klein, deshalb wird sie nur in großen Größen eingesetzt (ab ca. 2,5 rem) und mit einem feinen Textrand (`-webkit-text-stroke`) leicht verstärkt.
Ein Tausch ist über die CSS-Variable `--font-script` und den `@font-face`-Block in `css/style.css` möglich.
