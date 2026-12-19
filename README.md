# Planless? (Activity-Generator)

Eine kleine Website für Leute, die Langeweile haben und Ideen für ihre Freizeit suchen. Du wählst Tageszeit, Ort,
Personenanzahl, Budget pro Person, Dauer und Kategorien und bekommst eine zufällige, passende Aktivität vorgeschlagen.
Projektidee und Testfälle stehen in [SPEC.md](SPEC.md), Gestaltung in [DESIGN.md](DESIGN.md).

**Stand:** Erster Frontend-Entwurf ohne Datenbank. Die Aktivitäten stammen aus einer Beispielliste in `js/data.js`.
Favoriten, Teilen, eigene Vorschläge und Kommentare folgen später (die Buttons und Menüpunkte sind schon sichtbar, aber deaktiviert).

## Starten

`index.html` im Browser öffnen (Doppelklick genügt). Alternativ lokal ausliefern:

```
python3 -m http.server 8000
```

und dann http://localhost:8000 öffnen. Es werden keine externen Dienste geladen, auch die Schriften liegen in `fonts/`.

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
| `js/data.js` | Beispiel-Aktivitäten |
| `js/filter.js` | Filter und Zufallsauswahl (ohne DOM, getestet) |
| `js/app.js` | Bedienung der Oberfläche |
| `fonts/` | Licorice und DM Sans (selbst gehostet) |
| `images/` | Fotos zu den Aktivitäten (Pexels) und `CREDITS.md` |
| `tests/` | Automatische Tests |
| `LOG.md`, `sessions/` | Entwicklungslog und exportierte Sitzungen |
