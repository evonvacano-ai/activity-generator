"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const lies = (f) => fs.readFileSync(path.join(root, f), "utf8");
const SEITEN = ["index.html", "favoriten.html", "community.html", "datenschutz.html"];

test("Datenschutz: jede Seite verlinkt im Fußbereich die Datenschutzerklärung, das Formular auch", () => {
  for (const f of SEITEN) assert.ok(/<footer[\s\S]*href="datenschutz\.html"[\s\S]*<\/footer>/.test(lies(f)), `${f}: Link fehlt`);
  assert.ok(lies("community.html").includes('<a href="datenschutz.html">Datenschutzerklärung</a>'), "Formular verlinkt die Erklärung nicht");
});

test("Datenschutz: Die Seiten laden nichts von fremden Servern (nur normale Links führen nach außen)", () => {
  for (const f of SEITEN) {
    const ohneLinks = lies(f).replace(/<a [^>]*>/g, "");
    assert.ok(!/(src|href)="https?:\/\//.test(ohneLinks), `${f}: externe Ressource`);
  }
  assert.ok(!/@import|url\(\s*["']?https?:/.test(lies("css/style.css")), "CSS lädt etwas von außen");
});

test("Datenschutz: Die Erklärung nennt Hoster, Datenbank, Formular, lokalen Speicher und die Rechte", () => {
  const t = lies("datenschutz.html");
  for (const wort of ["GitHub Pages", "Supabase", "Vorschlag", "localStorage", "Favoriten", "Art. 15 DSGVO", "Aufsichtsbehörde"]) {
    assert.ok(t.includes(wort), `Stichwort fehlt: ${wort}`);
  }
});

test("Datenschutz: Jede Speicherung im Browser ist erwähnt, weitere Speicherarten fallen auf", () => {
  const t = lies("datenschutz.html");
  assert.ok(t.includes("Zeitpunkt deines letzten Vorschlags"), "Wartezeit-Speicher fehlt in der Erklärung");
  for (const f of fs.readdirSync(path.join(root, "js"))) {
    const code = lies("js/" + f);
    if (/sessionStorage|document\.cookie|indexedDB/.test(code)) assert.fail(`js/${f}: weitere Speicherung, Erklärung ergänzen`);
  }
});

test("Datenschutz: Keine offenen Platzhalter in eckigen Klammern", () => {
  const text = lies("datenschutz.html").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ");
  const offen = text.match(/\[[^\]]{2,}\]/g);
  assert.equal(offen, null, "Platzhalter offen: " + (offen || []).join(", "));
});
