"use strict";
// Prüft die Farbpaare aus css/style.css nach WCAG 2.x (Text: mind. 4,5 : 1, Bedienelemente: mind. 3 : 1).
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.join(__dirname, "..", "css", "style.css"), "utf8");

function variablen(block) {
  const v = {};
  for (const m of block.matchAll(/--([a-z-]+):\s*(#[0-9A-Fa-f]{6})\s*;/g)) v[m[1]] = m[2];
  return v;
}

const hell = variablen(css.match(/:root\s*{([^}]*)}/)[1]);
const dunkel = variablen(css.match(/@media \(prefers-color-scheme: dark\)\s*{\s*:root\s*{([^}]*)}/)[1]);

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

// [Vordergrund, Hintergrund, Mindestwert, Beschreibung]
const PAARE = [
  ["text", "bg", 4.5, "Haupttext auf Seitenhintergrund"],
  ["text", "surface", 4.5, "Haupttext auf Karte"],
  ["text-muted", "bg", 4.5, "Nebentext auf Seitenhintergrund"],
  ["text-muted", "surface", 4.5, "Nebentext auf Karte"],
  ["on-primary", "primary", 4.5, "Text auf aktivem Chip/Button"],
  ["on-primary", "primary-hover", 4.5, "Text auf Button im Hover"],
  ["primary", "surface", 4.5, "Rahmenbutton-Text auf Karte"],
  ["primary", "bg", 4.5, "Fokusrahmen/Text in Primärfarbe auf Hintergrund"],
  ["on-sage", "accent-sage", 4.5, "Text auf Kategorie-Tag"],
  ["on-honey", "accent-honey", 4.5, "Text auf Info-Pille"],
  ["control-border", "surface", 3, "Rahmen der Chips auf Karte"],
  ["control-border", "bg", 3, "Rahmen des Platzhalters auf Hintergrund"],
  ["primary", "surface", 3, "Fokusrahmen auf Karte"]
];

for (const [name, farben] of [["hell", hell], ["dunkel", dunkel]]) {
  for (const [fg, bg, min, was] of PAARE) {
    test(`Kontrast ${name}: ${was} (${fg} auf ${bg})`, () => {
      assert.ok(farben[fg] && farben[bg], `Variable fehlt: ${fg} oder ${bg}`);
      const k = kontrast(farben[fg], farben[bg]);
      assert.ok(k >= min, `${k.toFixed(2)} : 1 ist kleiner als ${min} : 1 (${farben[fg]} auf ${farben[bg]})`);
    });
  }
}
