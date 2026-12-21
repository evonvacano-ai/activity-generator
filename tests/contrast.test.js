"use strict";
// Prüft die Farbpaare aus css/style.css nach WCAG 2.x (Text: mind. 4,5 : 1, Bedienelemente: mind. 3 : 1).
// Es gibt nur einen Hellmodus.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.join(__dirname, "..", "css", "style.css"), "utf8");

const farben = {};
for (const m of css.match(/:root\s*{([^}]*)}/)[1].matchAll(/--([a-z-]+):\s*(#[0-9A-Fa-f]{6})\s*;/g)) farben[m[1]] = m[2];

function luminanz(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function kontrast(a, b) {
  const [l1, l2] = [luminanz(a), luminanz(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

test("Farben entsprechen dem Farbkonzept", () => {
  assert.equal(farben["highlight"].toUpperCase(), "#FFF0AD"); // Buttergelb
  assert.equal(farben["primary"].toUpperCase(), "#293DB8"); // Royalblau
  assert.equal(farben["bg"].toUpperCase(), "#FAF8F3"); // Warmes Cremeweiß
  assert.equal(farben["surface-blue"].toUpperCase(), "#E4EDFA"); // Hellblau
  assert.equal(farben["text"].toUpperCase(), "#242424"); // Anthrazit
  assert.equal(farben["accent-rose"].toUpperCase(), "#F2C6D0"); // Altrosa
});

// [Vordergrund, Hintergrund, Mindestwert, Beschreibung]
const PAARE = [
  ["text", "bg", 4.5, "Fließtext auf Seitenhintergrund"],
  ["text", "surface", 4.5, "Text auf Chips, Dropdowns und Polaroid"],
  ["text", "surface-blue", 4.5, "Text im Ergebnisbereich"],
  ["text", "accent-rose", 4.5, "Text auf gewähltem Chip und Tag"],
  ["text", "highlight", 4.5, "Text auf aktiver Nav-Pille"],
  ["text-muted", "bg", 4.5, "Nebentext auf Seitenhintergrund"],
  ["fehler", "surface", 4.5, "Fehlertext im Formular auf Weiß"],
  ["fehler", "bg", 4.5, "Fehlertext im Formular auf Creme"],
  ["text-muted", "surface", 4.5, "Nebentext auf weißen Flächen"],
  ["text-muted", "surface-blue", 4.5, "Nebentext im Ergebnisbereich"],
  ["primary", "bg", 4.5, "Überschriften in Royalblau auf Seitenhintergrund"],
  ["primary", "surface", 4.5, "Text der Rahmen-Buttons auf Weiß"],
  ["primary", "surface-blue", 4.5, "Überschriften im Ergebnisbereich"],
  ["primary", "highlight", 4.5, "Blau auf Buttergelb (Hover Rahmen-Button)"],
  ["primary", "accent-rose", 4.5, "Haken im gewählten Chip"],
  ["highlight", "primary", 4.5, "Gelber Text auf blauem Hauptbutton"],
  ["highlight", "primary-hover", 4.5, "Gelber Text auf Hauptbutton im Hover"],
  ["control-border", "bg", 3, "Rahmen von Dropdowns und Chips auf Seitenhintergrund"],
  ["control-border", "surface", 3, "Rahmen auf weißen Flächen"],
  ["control-border", "surface-blue", 3, "Trennlinie im Ergebnisbereich"],
  ["primary", "bg", 3, "Fokusrahmen auf Seitenhintergrund"],
  ["primary", "surface-blue", 3, "Fokusrahmen im Ergebnisbereich"]
];

for (const [fg, bg, min, was] of PAARE) {
  test(`Kontrast: ${was} (${fg} auf ${bg}, mind. ${min} : 1)`, () => {
    assert.ok(farben[fg] && farben[bg], `Variable fehlt: ${fg} oder ${bg}`);
    const k = kontrast(farben[fg], farben[bg]);
    assert.ok(k >= min, `${k.toFixed(2)} : 1 ist kleiner als ${min} : 1 (${farben[fg]} auf ${farben[bg]})`);
  });
}

test("Dokumentiert: Buttergelb ist als Text oder Rahmen auf Creme zu schwach", () => {
  // Nur zur Absicherung der Designregel aus DESIGN.md: Buttergelb darf nicht als Schrift auf Creme/Weiß stehen.
  assert.ok(kontrast(farben["highlight"], farben["bg"]) < 1.5);
});
