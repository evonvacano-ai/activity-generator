"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");

const Share = require("../js/teilen.js");

test("Link: Adresse der Seite plus ?a=ID, alte Suche und Anker entfallen", () => {
  assert.equal(Share.baueLink("https://beispiel.de/index.html", "a05"), "https://beispiel.de/index.html?a=a05");
  assert.equal(Share.baueLink("https://beispiel.de/index.html?a=a01#x", "a05"), "https://beispiel.de/index.html?a=a05");
  assert.equal(Share.baueLink("https://beispiel.de/", "3f2c-uuid"), "https://beispiel.de/?a=3f2c-uuid");
});

test("Link: Sonderzeichen in der ID werden kodiert und beim Lesen wieder zurückgewandelt", () => {
  const link = Share.baueLink("https://beispiel.de/", "a b&c=d");
  assert.equal(link, "https://beispiel.de/?a=a%20b%26c%3Dd");
  assert.equal(Share.leseId(link.slice(link.indexOf("?"))), "a b&c=d");
});

test("ID lesen: mit und ohne Fragezeichen, mit weiteren Parametern", () => {
  assert.equal(Share.leseId("?a=a05"), "a05");
  assert.equal(Share.leseId("a=a05"), "a05");
  assert.equal(Share.leseId("?x=1&a=a07&y=2"), "a07");
});

test("ID lesen: nichts, leer oder kaputt ergibt null", () => {
  assert.equal(Share.leseId(""), null);
  assert.equal(Share.leseId(undefined), null);
  assert.equal(Share.leseId("?b=1"), null);
  assert.equal(Share.leseId("?a="), null);
  assert.equal(Share.leseId("?a=%20"), null);
  assert.equal(Share.leseId("?a=%E0%A4%A"), null); // ungültige Prozent-Kodierung
  assert.equal(Share.leseId("?a"), null);
});

test("Text: wie mit der Entwicklerin abgestimmt", () => {
  assert.equal(Share.baueText("Picknick im Park"), "Wie wäre es mit: Picknick im Park? Planless hat\u2019s vorgeschlagen.");
});

const AKT = { id: "a12", titel: "Picknick im Park" };
const ADRESSE = "https://beispiel.de/index.html";

test("Teilen: Teilen-Menü des Geräts hat Vorrang", async () => {
  let gesendet = null;
  const nav = { share: (d) => { gesendet = d; return Promise.resolve(); }, clipboard: { writeText: () => assert.fail("nicht kopieren") } };
  assert.equal(await Share.teile(AKT, { navigator: nav, seitenAdresse: ADRESSE }), "geteilt");
  assert.deepEqual(gesendet, { title: "Picknick im Park", text: Share.baueText("Picknick im Park"), url: ADRESSE + "?a=a12" });
});

test("Teilen: Menü geschlossen (AbortError) kopiert nichts", async () => {
  const nav = {
    share: () => Promise.reject(Object.assign(new Error("x"), { name: "AbortError" })),
    clipboard: { writeText: () => assert.fail("nicht kopieren") }
  };
  assert.equal(await Share.teile(AKT, { navigator: nav, seitenAdresse: ADRESSE }), "abgebrochen");
});

test("Teilen: ohne Teilen-Menü wird Text und Link kopiert", async () => {
  let kopiert = null;
  const nav = { clipboard: { writeText: (t) => { kopiert = t; return Promise.resolve(); } } };
  assert.equal(await Share.teile(AKT, { navigator: nav, seitenAdresse: ADRESSE }), "kopiert");
  assert.equal(kopiert, Share.baueText("Picknick im Park") + "\n" + ADRESSE + "?a=a12");
});

test("Teilen: anderer Fehler beim Teilen-Menü führt zum Kopieren", async () => {
  let kopiert = false;
  const nav = {
    share: () => Promise.reject(Object.assign(new Error("x"), { name: "NotAllowedError" })),
    clipboard: { writeText: () => { kopiert = true; return Promise.resolve(); } }
  };
  assert.equal(await Share.teile(AKT, { navigator: nav, seitenAdresse: ADRESSE }), "kopiert");
  assert.ok(kopiert);
});

test("Teilen: Zwischenablage verweigert oder fehlt, dann Link zum Selbstkopieren", async () => {
  const gezeigt = [];
  const promptFn = (t, w) => gezeigt.push(w);
  const verweigert = { clipboard: { writeText: () => Promise.reject(new Error("verweigert")) } };
  assert.equal(await Share.teile(AKT, { navigator: verweigert, seitenAdresse: ADRESSE, promptFn }), "manuell");
  assert.equal(await Share.teile(AKT, { navigator: {}, seitenAdresse: ADRESSE, promptFn }), "manuell");
  assert.deepEqual(gezeigt, [ADRESSE + "?a=a12", ADRESSE + "?a=a12"]);
});
