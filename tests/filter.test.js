"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");

const ACTIVITIES = require("../js/data.js");
const F = require("../js/filter.js");

// kleine feste Testdaten für gezielte Einzelfälle
function akt(id, extra) {
  return Object.assign(
    {
      id, titel: id, beschreibung: "x", tageszeiten: ["abends"], personenMin: 1, personenMax: 4,
      kosten: 0, ort: "zuhause", dauerMin: 60, kategorien: []
    },
    extra
  );
}

test("Daten: Pflichtfelder, gültige Werte und eindeutige IDs", () => {
  const ids = new Set();
  for (const a of ACTIVITIES) {
    assert.ok(a.id && !ids.has(a.id), `ID doppelt oder leer: ${a.id}`);
    ids.add(a.id);
    assert.ok(a.titel && a.beschreibung, `${a.id}: Titel/Beschreibung fehlt`);
    assert.ok(a.tageszeiten.length > 0 && a.tageszeiten.every((t) => F.TAGESZEITEN.includes(t)), `${a.id}: Tageszeiten`);
    assert.ok(Number.isInteger(a.personenMin) && Number.isInteger(a.personenMax) && a.personenMin >= 1 && a.personenMin <= a.personenMax, `${a.id}: Personen`);
    assert.ok(typeof a.kosten === "number" && a.kosten >= 0, `${a.id}: Kosten`);
    assert.ok(F.ORTE.includes(a.ort), `${a.id}: Ort`);
    assert.ok(Number.isInteger(a.dauerMin) && a.dauerMin > 0, `${a.id}: Dauer`);
    assert.ok(a.kategorien.every((k) => F.KATEGORIEN.includes(k)), `${a.id}: Kategorien`);
  }
});

test("Daten: angegebene Bilder existieren und sind in CREDITS.md nachgewiesen", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const root = path.join(__dirname, "..");
  const credits = fs.readFileSync(path.join(root, "images", "CREDITS.md"), "utf8");
  let mitBild = 0;
  for (const a of ACTIVITIES) {
    if (!a.bild) continue;
    mitBild++;
    assert.ok(/^images\/[\w-]+\.(jpg|webp|png)$/.test(a.bild), `${a.id}: ungültiger Bildpfad ${a.bild}`);
    assert.ok(fs.existsSync(path.join(root, a.bild)), `${a.id}: Datei fehlt: ${a.bild}`);
    assert.ok(credits.includes(path.basename(a.bild)), `${a.id}: nicht in images/CREDITS.md`);
  }
  assert.ok(mitBild > 0, "mindestens ein Bild erwartet");
});

test("Daten: Beispiel-Aktivität 'Pasta selbst machen' aus dem Mockup", () => {
  const p = ACTIVITIES.find((a) => a.titel === "Pasta selbst machen");
  assert.ok(p);
  assert.equal(p.dauerMin, 90);
  assert.equal(p.kosten, 8);
  assert.ok(p.personenMin <= 2 && p.personenMax >= 2, "geeignet zu zweit");
  assert.ok(p.kategorien.includes("cozy"));
});

test("Daten: jeder Filterwert hat mindestens eine Aktivität", () => {
  for (const t of F.TAGESZEITEN) assert.ok(F.filterActivities(ACTIVITIES, { tageszeit: t }).length > 0, t);
  for (const o of F.ORTE) assert.ok(F.filterActivities(ACTIVITIES, { ort: o }).length > 0, o);
  for (const k of F.KATEGORIEN) assert.ok(F.filterActivities(ACTIVITIES, { kategorien: [k] }).length > 0, k);
  for (const p of Object.keys(F.PERSONEN_BEREICHE)) assert.ok(F.filterActivities(ACTIVITIES, { personen: p }).length > 0, p);
  for (const d of Object.keys(F.DAUER_BEREICHE)) assert.ok(F.filterActivities(ACTIVITIES, { dauer: d }).length > 0, d);
  for (const b of [0, 10, 25, 50]) assert.ok(F.filterActivities(ACTIVITIES, { budget: b }).length > 0, String(b));
});

test("Testfall 1 (SPEC.md): abends, zu zweit, zuhause, max. 10 €", () => {
  const treffer = F.filterActivities(ACTIVITIES, { tageszeit: "abends", personen: "zweit", ort: "zuhause", budget: 10 });
  const passt = (a) => a.tageszeiten.includes("abends") && a.personenMin <= 2 && a.personenMax >= 2 && a.ort === "zuhause" && a.kosten <= 10;

  assert.ok(treffer.length >= 3, "es sollten mehrere Treffer geben");
  assert.ok(treffer.every(passt), "es dürfen nur passende Aktivitäten angezeigt werden");
  // Vollständigkeit: nichts Passendes darf fehlen
  assert.deepEqual(treffer.map((a) => a.id), ACTIVITIES.filter(passt).map((a) => a.id));
  // bewusst nicht passende Beispiele sind ausgeschlossen
  const ids = treffer.map((a) => a.id);
  assert.ok(!ids.includes("a02"), "a02 kostet 15 €");
  assert.ok(!ids.includes("a11"), "a11 ist draußen und morgens");
  assert.ok(!ids.includes("a06"), "a06 ist erst ab 3 Personen");
});

test("Ohne Auswahl bzw. mit 'Egal' werden alle Aktivitäten geliefert", () => {
  assert.equal(F.filterActivities(ACTIVITIES, {}).length, ACTIVITIES.length);
  assert.equal(F.filterActivities(ACTIVITIES).length, ACTIVITIES.length);
  const egal = { tageszeit: null, personen: null, budget: null, ort: null, dauer: null, kategorien: [] };
  assert.equal(F.filterActivities(ACTIVITIES, egal).length, ACTIVITIES.length);
});

test("Tageszeit: Aktivität muss die Tageszeit enthalten", () => {
  const l = [akt("a", { tageszeiten: ["morgens"] }), akt("b", { tageszeiten: ["abends", "nachts"] })];
  assert.deepEqual(F.filterActivities(l, { tageszeit: "nachts" }).map((x) => x.id), ["b"]);
});

test("Personen: Bereiche überschneiden sich", () => {
  const l = [akt("solo", { personenMin: 1, personenMax: 1 }), akt("paar", { personenMin: 2, personenMax: 2 }),
    akt("gruppe", { personenMin: 3, personenMax: 8 }), akt("party", { personenMin: 6, personenMax: 20 })];
  const ids = (p) => F.filterActivities(l, { personen: p }).map((x) => x.id);
  assert.deepEqual(ids("allein"), ["solo"]);
  assert.deepEqual(ids("zweit"), ["paar"]);
  assert.deepEqual(ids("gruppe"), ["gruppe"]);
  assert.deepEqual(ids("gross"), ["gruppe", "party"]);
});

test("Budget: Kosten dürfen das Limit nicht überschreiten, 0 = kostenlos", () => {
  const l = [akt("gratis", { kosten: 0 }), akt("zehn", { kosten: 10 }), akt("elf", { kosten: 11 })];
  const ids = (b) => F.filterActivities(l, { budget: b }).map((x) => x.id);
  assert.deepEqual(ids(0), ["gratis"]);
  assert.deepEqual(ids(10), ["gratis", "zehn"]);
  assert.deepEqual(ids(50), ["gratis", "zehn", "elf"]);
});

test("Ort und Dauer", () => {
  const l = [akt("h", { ort: "zuhause", dauerMin: 60 }), akt("s", { ort: "stadt", dauerMin: 61 }),
    akt("d", { ort: "draussen", dauerMin: 360 }), akt("g", { ort: "draussen", dauerMin: 361 })];
  assert.deepEqual(F.filterActivities(l, { ort: "draussen" }).map((x) => x.id), ["d", "g"]);
  assert.deepEqual(F.filterActivities(l, { dauer: "kurz" }).map((x) => x.id), ["h"]);
  assert.deepEqual(F.filterActivities(l, { dauer: "mittel" }).map((x) => x.id), ["s"]);
  assert.deepEqual(F.filterActivities(l, { dauer: "halbtag" }).map((x) => x.id), ["d"]);
  assert.deepEqual(F.filterActivities(l, { dauer: "ganztag" }).map((x) => x.id), ["g"]);
});

test("Kategorien: mindestens eine gewählte Kategorie muss passen (ODER)", () => {
  const l = [akt("c", { kategorien: ["cozy"] }), akt("p", { kategorien: ["party", "social"] }), akt("n", { kategorien: [] })];
  const ids = (k) => F.filterActivities(l, { kategorien: k }).map((x) => x.id);
  assert.deepEqual(ids(["cozy"]), ["c"]);
  assert.deepEqual(ids(["cozy", "party"]), ["c", "p"]);
  assert.deepEqual(ids([]), ["c", "p", "n"]);
});

test("Leere Trefferliste bei unerfüllbaren Filtern", () => {
  assert.deepEqual(F.filterActivities(ACTIVITIES, { ort: "zuhause", dauer: "ganztag", budget: 0, personen: "gross" }), []);
});

test("Unbekannte Filterwerte liefern keine Treffer statt alle", () => {
  assert.deepEqual(F.filterActivities(ACTIVITIES, { personen: "unbekannt" }), []);
  assert.deepEqual(F.filterActivities(ACTIVITIES, { dauer: "unbekannt" }), []);
});

test("pickRandom: leer -> null, ein Treffer -> dieser Treffer", () => {
  assert.equal(F.pickRandom([], null), null);
  assert.equal(F.pickRandom(null, null), null);
  const einer = [akt("x")];
  assert.equal(F.pickRandom(einer, "x").id, "x");
  assert.equal(F.pickRandom(einer, null).id, "x");
});

test("pickRandom: wiederholt bei mehreren Treffern nie direkt dieselbe Aktivität", () => {
  const l = [akt("a"), akt("b"), akt("c")];
  let letzte = null;
  for (let i = 0; i < 500; i++) {
    const n = F.pickRandom(l, letzte);
    assert.notEqual(n.id, letzte);
    letzte = n.id;
  }
});

test("pickRandom: Zufallswert 0.999… führt nicht aus der Liste heraus", () => {
  const l = [akt("a"), akt("b")];
  assert.equal(F.pickRandom(l, null, () => 0.9999999).id, "b");
  assert.equal(F.pickRandom(l, null, () => 1).id, "b");
  assert.equal(F.pickRandom(l, null, () => 0).id, "a");
});

test("Daten: jede Aktivität hat ein eigenes Emoji, und die Filter haben keine leeren Zweierkombinationen", () => {
  for (const a of ACTIVITIES) assert.ok(a.emoji && a.emoji.length <= 16, `${a.id}: Emoji fehlt`);
  const optionen = {
    tageszeit: F.TAGESZEITEN,
    ort: F.ORTE,
    personen: Object.keys(F.PERSONEN_BEREICHE),
    dauer: Object.keys(F.DAUER_BEREICHE),
    budget: [0, 10, 25, 50]
  };
  const felder = Object.keys(optionen);
  for (let i = 0; i < felder.length; i++) {
    for (let j = i + 1; j < felder.length; j++) {
      for (const x of optionen[felder[i]]) {
        for (const y of optionen[felder[j]]) {
          const n = F.filterActivities(ACTIVITIES, { [felder[i]]: x, [felder[j]]: y }).length;
          assert.ok(n > 0, `keine Aktivität für ${felder[i]}=${x} und ${felder[j]}=${y}`);
        }
      }
    }
  }
});

test("Jahreszeit: Datum ergibt die meteorologische Jahreszeit", () => {
  const z = (monat) => F.aktuelleJahreszeit(new Date(2026, monat, 15));
  assert.deepEqual([0, 1, 2, 4, 5, 7, 8, 10, 11].map(z),
    ["winter", "winter", "fruehling", "fruehling", "sommer", "sommer", "herbst", "herbst", "winter"]);
  assert.equal(F.aktuelleJahreszeit(new Date(2026, 11, 22)), "winter");
  assert.ok(["fruehling", "sommer", "herbst", "winter"].includes(F.aktuelleJahreszeit()));
});

test("Jahreszeit: Filter schließt unpassende aus, ohne Angabe gilt eine Aktivität ganzjährig", () => {
  const liste = [
    akt("sommer", { jahreszeiten: ["sommer"] }),
    akt("winter", { jahreszeiten: ["herbst", "winter"] }),
    akt("immer"),
    akt("leer", { jahreszeiten: [] })
  ];
  const ids = (j) => F.filterActivities(liste, { jahreszeit: j }).map((a) => a.id);
  assert.deepEqual(ids("winter"), ["winter", "immer", "leer"]);
  assert.deepEqual(ids("sommer"), ["sommer", "immer", "leer"]);
  assert.deepEqual(ids("fruehling"), ["immer", "leer"]);
  assert.equal(F.filterActivities(liste, {}).length, 4); // ohne Jahreszeit kein Filter
});

test("Daten: Jahreszeiten sind gültig, und in jeder Jahreszeit hat jeder einzelne Filterwert Treffer", () => {
  for (const a of ACTIVITIES) {
    if (a.jahreszeiten === undefined) continue;
    assert.ok(a.jahreszeiten.length > 0 && a.jahreszeiten.every((j) => F.JAHRESZEITEN.includes(j)), `${a.id}: Jahreszeiten`);
  }
  for (const j of F.JAHRESZEITEN) {
    const n = (s) => F.filterActivities(ACTIVITIES, { jahreszeit: j, ...s }).length;
    for (const t of F.TAGESZEITEN) assert.ok(n({ tageszeit: t }) > 0, `${j}: ${t}`);
    for (const o of F.ORTE) assert.ok(n({ ort: o }) > 0, `${j}: ${o}`);
    for (const p of Object.keys(F.PERSONEN_BEREICHE)) assert.ok(n({ personen: p }) > 0, `${j}: ${p}`);
    for (const d of Object.keys(F.DAUER_BEREICHE)) assert.ok(n({ dauer: d }) > 0, `${j}: ${d}`);
    for (const b of [0, 10, 25, 50]) assert.ok(n({ budget: b }) > 0, `${j}: ${b} €`);
    for (const k of F.KATEGORIEN) assert.ok(n({ kategorien: [k] }) > 0, `${j}: ${k}`);
  }
});

test("Daten: in keiner Jahreszeit ist eine Zweierkombination der Filter leer", () => {
  const optionen = {
    tageszeit: F.TAGESZEITEN,
    ort: F.ORTE,
    personen: Object.keys(F.PERSONEN_BEREICHE),
    dauer: Object.keys(F.DAUER_BEREICHE),
    budget: [0, 10, 25, 50]
  };
  const felder = Object.keys(optionen);
  for (const j of F.JAHRESZEITEN) {
    for (let i = 0; i < felder.length; i++) {
      for (let k = i + 1; k < felder.length; k++) {
        for (const x of optionen[felder[i]]) {
          for (const y of optionen[felder[k]]) {
            const n = F.filterActivities(ACTIVITIES, { jahreszeit: j, [felder[i]]: x, [felder[k]]: y }).length;
            assert.ok(n > 0, `${j}: keine Aktivität für ${felder[i]}=${x} und ${felder[k]}=${y}`);
          }
        }
      }
    }
  }
});
