"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");

const Favs = require("../js/favoriten.js");
const Fmt = require("../js/format.js");
const ACTIVITIES = require("../js/data.js");

// einfacher Ersatz für localStorage
function fakeStorage(start) {
  const d = Object.assign({}, start);
  return {
    getItem: (k) => (k in d ? d[k] : null),
    setItem: (k, v) => { d[k] = String(v); },
    daten: d
  };
}

test("Favoriten: hinzufügen, entfernen, umschalten (ohne Doppelte)", () => {
  const f = Favs.create(fakeStorage());
  assert.equal(f.count(), 0);
  f.add("a01"); f.add("a01"); f.add("a02");
  assert.deepEqual(f.list(), ["a01", "a02"]);
  assert.equal(f.toggle("a01"), false);
  assert.equal(f.toggle("a03"), true);
  assert.deepEqual(f.list(), ["a02", "a03"]);
  f.remove("gibt-es-nicht");
  assert.equal(f.count(), 2);
});

test("Testfall 2: Favoriten bleiben nach dem Neuladen erhalten (neuer Speicher-Zugriff auf dieselben Daten)", () => {
  const speicher = fakeStorage();
  const vorher = Favs.create(speicher);
  vorher.add("a05");
  vorher.add("a09");
  const nachher = Favs.create(speicher); // entspricht dem Neuladen der Seite
  assert.deepEqual(nachher.list(), ["a05", "a09"]);
  assert.ok(nachher.has("a05"));
});

test("Favoriten: neuLaden übernimmt Änderungen aus einem anderen Tab", () => {
  const speicher = fakeStorage();
  const a = Favs.create(speicher);
  const b = Favs.create(speicher);
  a.add("a01");
  assert.equal(b.count(), 0);
  b.neuLaden();
  assert.deepEqual(b.list(), ["a01"]);
});

test("Favoriten: kaputte oder fremde Daten im Speicher werden ignoriert", () => {
  assert.deepEqual(Favs.create(fakeStorage({ [Favs.KEY]: "{kaputt" })).list(), []);
  assert.deepEqual(Favs.create(fakeStorage({ [Favs.KEY]: '{"a":1}' })).list(), []);
  assert.deepEqual(Favs.create(fakeStorage({ [Favs.KEY]: '["a01",1,"",null,"a01","a02"]' })).list(), ["a01", "a02"]);
});

test("Favoriten: ohne nutzbaren Speicher läuft es weiter (nur ohne Dauerhaftigkeit)", () => {
  const kaputt = { getItem() { throw new Error("blockiert"); }, setItem() { throw new Error("blockiert"); } };
  const f = Favs.create(kaputt);
  f.add("a01");
  assert.ok(f.has("a01"));
  const ohne = Favs.create(null);
  ohne.add("a02");
  assert.deepEqual(ohne.list(), ["a02"]);
});

test("Favoriten: gespeichert werden nur IDs (keine persönlichen Daten)", () => {
  const speicher = fakeStorage();
  Favs.create(speicher).add("a07");
  assert.equal(speicher.daten[Favs.KEY], '["a07"]');
});

test("Format: Dauer, Personen und Kosten", () => {
  assert.equal(Fmt.formatDauer(45), "45 min");
  assert.equal(Fmt.formatDauer(150), "2,5 Std.");
  assert.equal(Fmt.formatPersonen(1, 1), "Allein");
  assert.equal(Fmt.formatPersonen(2, 2), "Zu zweit");
  assert.equal(Fmt.formatPersonen(1, 6), "1–6 Personen");
  assert.equal(Fmt.formatPersonen(6, Infinity), "Ab 6 Personen");
  assert.equal(Fmt.formatKosten(0), "kostenlos");
  assert.equal(Fmt.formatKosten(8), "8 € pro Person");
});

test("Format: jede Aktivität hat einen Ort-Namen und ein Ersatz-Emoji", () => {
  for (const a of ACTIVITIES) {
    assert.ok(Fmt.ORT_NAMEN[a.ort], `${a.id}: Ort-Name fehlt`);
    assert.ok(Fmt.emojiFuer(a), `${a.id}: Emoji fehlt`);
  }
  assert.equal(Fmt.emojiFuer({ kategorien: [] }), "✨");
  assert.equal(Fmt.emojiFuer({ kategorien: ["cozy"], emoji: "🌌" }), "🌌"); // eigenes Emoji hat Vorrang
  assert.equal(Fmt.emojiFuer({ kategorien: ["cozy"] }), "🛋️"); // sonst das der ersten Kategorie
});
