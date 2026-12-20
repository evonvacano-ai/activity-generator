"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");

const Api = require("../js/api.js");
const ACTIVITIES = require("../js/data.js");
const fs = require("node:fs");
const path = require("node:path");

const CFG = { SUPABASE_URL: "https://x.supabase.co/", SUPABASE_ANON_KEY: "anon" };
const ZEILE = {
  id: "a01", titel: "T", beschreibung: "B", tageszeiten: ["abends"], personen_min: 2, personen_max: 4,
  kosten: "7.50", ort: "zuhause", dauer_min: 90, kategorien: ["cozy"], bild: null, created_at: "2026-12-20"
};

test("mapZeile: snake_case wird zu den Feldern der Oberfläche, kosten wird Zahl, bild null entfällt", () => {
  const a = Api.mapZeile(ZEILE);
  assert.deepEqual(a, {
    id: "a01", titel: "T", beschreibung: "B", tageszeiten: ["abends"], personenMin: 2, personenMax: 4,
    kosten: 7.5, ort: "zuhause", dauerMin: 90, kategorien: ["cozy"], bild: undefined
  });
  assert.equal(Api.mapZeile({ ...ZEILE, bild: "images/a01.jpg" }).bild, "images/a01.jpg");
});

test("ladeAktivitaeten: ruft die REST-URL mit Schlüssel auf und mappt die Zeilen", async () => {
  let aufruf;
  const fake = async (url, opt) => {
    aufruf = { url, opt };
    return { ok: true, status: 200, json: async () => [ZEILE] };
  };
  const res = await Api.ladeAktivitaeten(CFG, fake);
  assert.equal(aufruf.url, "https://x.supabase.co/rest/v1/activities?select=*&order=id");
  assert.equal(aufruf.opt.headers.apikey, "anon");
  assert.equal(res.length, 1);
  assert.equal(res[0].personenMin, 2);
});

test("ladeAktivitaeten: Fehler bei fehlender Konfiguration, HTTP-Fehler und falscher Antwort", async () => {
  await assert.rejects(Api.ladeAktivitaeten({}, async () => {}), /nicht eingerichtet/);
  await assert.rejects(Api.ladeAktivitaeten(CFG, async () => ({ ok: false, status: 401 })), /401/);
  await assert.rejects(Api.ladeAktivitaeten(CFG, async () => ({ ok: true, json: async () => ({}) })), /Unerwartete/);
  await assert.rejects(Api.ladeAktivitaeten(CFG, async () => { throw new TypeError("offline"); }), /offline/);
});

test("seed.sql enthält alle Beispiel-Aktivitäten aus js/data.js", () => {
  const sql = fs.readFileSync(path.join(__dirname, "../supabase/seed.sql"), "utf8");
  for (const a of ACTIVITIES) assert.ok(sql.includes(`('${a.id}',`), `${a.id} fehlt im Seed`);
});
