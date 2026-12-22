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
    kosten: 7.5, ort: "zuhause", dauerMin: 90, kategorien: ["cozy"], bild: undefined, emoji: undefined, jahreszeiten: undefined
  });
  assert.equal(Api.mapZeile({ ...ZEILE, bild: "images/a01.jpg" }).bild, "images/a01.jpg");
  assert.equal(Api.mapZeile({ ...ZEILE, emoji: "🍿" }).emoji, "🍿");
  assert.deepEqual(Api.mapZeile({ ...ZEILE, jahreszeiten: ["sommer"] }).jahreszeiten, ["sommer"]);
  assert.equal(Api.mapZeile({ ...ZEILE, jahreszeiten: [] }).jahreszeiten, undefined); // leer = ganzjährig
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

test("seed.sql und schema.sql kennen die Spalte emoji, jede Aktivität hat ein Emoji im Seed", () => {
  const sql = fs.readFileSync(path.join(__dirname, "../supabase/seed.sql"), "utf8");
  const schema = fs.readFileSync(path.join(__dirname, "../supabase/schema.sql"), "utf8");
  assert.ok(/kategorien, bild, emoji, jahreszeiten\)/.test(sql), "emoji/jahreszeiten fehlen in der Spaltenliste des Seeds");
  assert.ok(/emoji=excluded\.emoji, jahreszeiten=excluded\.jahreszeiten/.test(sql), "emoji/jahreszeiten werden bei erneutem Ausführen nicht aktualisiert");
  assert.ok(/add column if not exists emoji/.test(schema), "Migration für bestehende Datenbanken fehlt");
  assert.ok(/add column if not exists jahreszeiten/.test(schema), "Migration der Jahreszeiten fehlt");
  const community = fs.readFileSync(path.join(__dirname, "../supabase/community.sql"), "utf8");
  assert.ok(/add column if not exists jahreszeiten/.test(community), "suggestions: Spalte jahreszeiten fehlt");
  assert.ok(!/grant insert \([^)]*jahreszeiten/.test(community), "Browser darf jahreszeiten nicht schreiben");
  for (const a of ACTIVITIES) assert.ok(sql.includes(`'${a.emoji}', array[`), `${a.id}: Emoji fehlt im Seed`);
});

// ---------- Community ----------
const GUELTIG = {
  titel: "  Sternegucken  ", beschreibung: "Decke mitnehmen und Sternschnuppen zählen.", tageszeiten: ["nachts", "abends"],
  personenMin: "1", personenMax: "4", kosten: "2,5", ort: "draussen", dauerMin: "90", kategorien: ["cozy"], anzeigename: " "
};

test("pruefeVorschlag: gültige Eingabe wird bereinigt in eine Datenbankzeile umgewandelt", () => {
  const r = Api.pruefeVorschlag(GUELTIG);
  assert.deepEqual(r.fehler, {});
  assert.deepEqual(r.zeile, {
    titel: "Sternegucken", beschreibung: "Decke mitnehmen und Sternschnuppen zählen.", tageszeiten: ["nachts", "abends"],
    personen_min: 1, personen_max: 4, kosten: 2.5, ort: "draussen", dauer_min: 90, kategorien: ["cozy"], anzeigename: null
  });
  assert.equal(Api.pruefeVorschlag({ ...GUELTIG, kosten: "0" }).zeile.kosten, 0);
  assert.equal(Api.pruefeVorschlag({ ...GUELTIG, anzeigename: "Mia" }).zeile.anzeigename, "Mia");
});

test("pruefeVorschlag: leere und ungültige Eingaben liefern Fehler pro Feld", () => {
  const r = Api.pruefeVorschlag({});
  assert.equal(r.zeile, null);
  for (const f of ["titel", "beschreibung", "tageszeiten", "personenMin", "personenMax", "kosten", "ort", "dauerMin"]) {
    assert.ok(r.fehler[f], `${f} sollte einen Fehler haben`);
  }
  assert.ok(Api.pruefeVorschlag({ ...GUELTIG, titel: "x".repeat(121) }).fehler.titel);
  assert.ok(Api.pruefeVorschlag({ ...GUELTIG, beschreibung: "x".repeat(1001) }).fehler.beschreibung);
  assert.ok(Api.pruefeVorschlag({ ...GUELTIG, titel: "   " }).fehler.titel);
  assert.ok(Api.pruefeVorschlag({ ...GUELTIG, personenMin: "5", personenMax: "3" }).fehler.personenMax);
  assert.ok(Api.pruefeVorschlag({ ...GUELTIG, kosten: "-1" }).fehler.kosten);
  assert.ok(Api.pruefeVorschlag({ ...GUELTIG, kosten: "" }).fehler.kosten);
  assert.ok(Api.pruefeVorschlag({ ...GUELTIG, ort: "mond" }).fehler.ort);
  assert.ok(Api.pruefeVorschlag({ ...GUELTIG, tageszeiten: ["mittags"] }).fehler.tageszeiten);
  assert.ok(Api.pruefeVorschlag({ ...GUELTIG, anzeigename: "x".repeat(41) }).fehler.anzeigename);
  assert.ok(Api.pruefeVorschlag({ ...GUELTIG, personenMin: "1.5" }).fehler.personenMin);
});

test("sendeVorschlag: POST an suggestions mit Schlüssel, ohne freigegeben-Feld", async () => {
  let aufruf;
  const fake = async (url, opt) => { aufruf = { url, opt }; return { ok: true, status: 201 }; };
  const zeile = Api.pruefeVorschlag(GUELTIG).zeile;
  assert.equal(await Api.sendeVorschlag(CFG, zeile, fake), true);
  assert.equal(aufruf.url, "https://x.supabase.co/rest/v1/suggestions");
  assert.equal(aufruf.opt.method, "POST");
  assert.equal(aufruf.opt.headers.apikey, "anon");
  assert.equal(aufruf.opt.headers.Prefer, "return=minimal");
  assert.ok(!("freigegeben" in JSON.parse(aufruf.opt.body)));
  await assert.rejects(Api.sendeVorschlag(CFG, zeile, async () => ({ ok: false, status: 403 })), /403/);
  await assert.rejects(Api.sendeVorschlag({}, zeile, fake), /nicht eingerichtet/);
});

test("ladeCommunityAktivitaeten: fragt nur freigegebene ab und kennzeichnet sie als Community", async () => {
  let url;
  const fake = async (u) => { url = u; return { ok: true, status: 200, json: async () => [{ ...ZEILE, id: "uuid-1", anzeigename: "Mia" }] }; };
  const res = await Api.ladeCommunityAktivitaeten(CFG, fake);
  assert.ok(url.includes("/rest/v1/suggestions") && url.includes("freigegeben=eq.true"));
  assert.equal(res[0].community, true);
  assert.equal(res[0].anzeigename, "Mia");
  assert.equal(res[0].kosten, 7.5);
});

test("ladeAlleAktivitaeten: führt beide Quellen zusammen, bleibt bei Community-Fehler nutzbar", async () => {
  const fake = async (url) => url.includes("suggestions")
    ? { ok: true, status: 200, json: async () => [{ ...ZEILE, id: "uuid-1" }] }
    : { ok: true, status: 200, json: async () => [ZEILE] };
  const alle = await Api.ladeAlleAktivitaeten(CFG, fake);
  assert.deepEqual(alle.map((a) => a.id), ["a01", "uuid-1"]);
  assert.equal(alle[0].community, undefined);

  const warn = console.warn; console.warn = () => {};
  try {
    const nurNormal = await Api.ladeAlleAktivitaeten(CFG, async (url) =>
      url.includes("suggestions") ? { ok: false, status: 404 } : { ok: true, status: 200, json: async () => [ZEILE] });
    assert.deepEqual(nurNormal.map((a) => a.id), ["a01"]);
    // Fehler bei den normalen Aktivitäten bleibt ein Fehler
    await assert.rejects(Api.ladeAlleAktivitaeten(CFG, async () => ({ ok: false, status: 500 })), /500/);
  } finally { console.warn = warn; }
});

test("community.sql: RLS, nur freigegebene lesbar, Einfügen nur unveröffentlicht und ohne Schreibrecht auf freigegeben", () => {
  const sql = fs.readFileSync(path.join(__dirname, "../supabase/community.sql"), "utf8");
  assert.match(sql, /enable row level security/);
  assert.match(sql, /for insert[\s\S]*?with check \(freigegeben = false\)/);
  assert.match(sql, /for select[\s\S]*?using \(freigegeben = true\)/);
  assert.doesNotMatch(sql, /for (update|delete)/);
  const insertGrant = sql.match(/grant insert \(([^)]*)\)/)[1];
  assert.ok(!insertGrant.includes("freigegeben"));
});
