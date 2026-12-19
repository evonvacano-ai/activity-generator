# Schriften

Selbst gehostet, damit beim Seitenaufruf keine Daten an Dritte (z. B. Google) übertragen werden.
Beide Schriften stehen unter der SIL Open Font License 1.1 (https://openfontlicense.org), Nutzung und Weitergabe auf Websites sind erlaubt.

| Datei | Schrift | Verwendung |
|---|---|---|
| `dancing-script-700.woff2` | Dancing Script, Bold (700), Latin-Subset | Logo und Überschriften in Schreibschrift |
| `dm-sans-variable.woff2` | DM Sans, variabel (Gewichte 100–1000), Latin-Subset | Fließtext und Bedienelemente |

Quelle: Fontsource (https://fontsource.org), geladen über jsDelivr:
- https://cdn.jsdelivr.net/fontsource/fonts/dancing-script@latest/latin-700-normal.woff2
- https://cdn.jsdelivr.net/fontsource/fonts/dm-sans:vf@latest/latin-wght-normal.woff2

Der Latin-Subset enthält die deutschen Umlaute, ß und das Eurozeichen.

## Hinweis zu Moontime und Licorice

Im Mockup ist als Schreibschrift **Moontime** vorgesehen. Sie ist nicht bei Google Fonts oder Fontsource erhältlich
und laut den Download-Seiten nur für den privaten Gebrauch frei (kommerziell kostenpflichtig). Ein erster Ersatz war
**Licorice** (OFL), sie war aber bei kleinen Überschriften und langen Titeln zu fein. Nach einem Vergleich mehrerer freier
Schreibschriften (`design/schriftvergleich.png`) wird jetzt **Dancing Script Bold** verwendet.
Ein Tausch ist über die CSS-Variable `--font-script` und den `@font-face`-Block in `css/style.css` möglich.
