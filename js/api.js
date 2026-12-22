/* Datenzugriff: lädt die Aktivitäten aus Supabase (REST-Schnittstelle, ohne SDK).
 * Läuft im Browser (window.ActivityApi) und in Node (module.exports) für die Tests. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ActivityApi = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  /** Wandelt eine Datenbankzeile (snake_case) in das Format um, das filter.js und app.js erwarten. */
  function mapZeile(z) {
    return {
      id: z.id,
      titel: z.titel,
      beschreibung: z.beschreibung,
      tageszeiten: z.tageszeiten || [],
      personenMin: z.personen_min,
      personenMax: z.personen_max,
      kosten: Number(z.kosten), // numeric kommt je nach Konfiguration als Zahl oder Text an
      ort: z.ort,
      dauerMin: z.dauer_min,
      kategorien: z.kategorien || [],
      bild: z.bild || undefined,
      emoji: z.emoji || undefined,
      jahreszeiten: z.jahreszeiten && z.jahreszeiten.length ? z.jahreszeiten : undefined // fehlt = ganzjährig
    };
  }

  /**
   * Lädt alle Aktivitäten. config: { SUPABASE_URL, SUPABASE_ANON_KEY }, fetchFn austauschbar (Tests).
   * Wirft einen Error mit verständlicher Meldung, wenn etwas schiefgeht.
   */
  function ladeAktivitaeten(config, fetchFn) {
    var cfg = config || {};
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) {
      return Promise.reject(new Error("Supabase ist noch nicht eingerichtet (js/config.js)."));
    }
    var f = fetchFn || fetch;
    var url = cfg.SUPABASE_URL.replace(/\/+$/, "") + "/rest/v1/activities?select=*&order=id";
    return f(url, {
      headers: { apikey: cfg.SUPABASE_ANON_KEY, Authorization: "Bearer " + cfg.SUPABASE_ANON_KEY }
    }).then(function (antwort) {
      if (!antwort.ok) throw new Error("Die Datenbank antwortet mit Fehler " + antwort.status + ".");
      return antwort.json();
    }).then(function (zeilen) {
      if (!Array.isArray(zeilen)) throw new Error("Unerwartete Antwort der Datenbank.");
      return zeilen.map(mapZeile);
    });
  }

  var TAGESZEITEN = ["morgens", "nachmittags", "abends", "nachts"];
  var ORTE = ["zuhause", "draussen", "stadt"];
  var KATEGORIEN = ["cozy", "partytime", "social", "sporty", "creative", "foodie"];

  function basisUrl(cfg) {
    return cfg.SUPABASE_URL.replace(/\/+$/, "") + "/rest/v1/";
  }

  function kopf(cfg, extra) {
    var h = { apikey: cfg.SUPABASE_ANON_KEY, Authorization: "Bearer " + cfg.SUPABASE_ANON_KEY };
    for (var k in extra) h[k] = extra[k];
    return h;
  }

  /** Wandelt eine freigegebene Vorschlags-Zeile um (wie mapZeile, plus community-Kennzeichen und Anzeigename). */
  function mapVorschlag(z) {
    var a = mapZeile(z);
    a.community = true;
    a.anzeigename = z.anzeigename || undefined;
    return a;
  }

  /** Lädt die freigegebenen Community-Vorschläge (neueste zuerst). */
  function ladeCommunityAktivitaeten(config, fetchFn) {
    var cfg = config || {};
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) {
      return Promise.reject(new Error("Supabase ist noch nicht eingerichtet (js/config.js)."));
    }
    var f = fetchFn || fetch;
    var url = basisUrl(cfg) + "suggestions?select=*&freigegeben=eq.true&order=created_at.desc";
    return f(url, { headers: kopf(cfg, {}) }).then(function (antwort) {
      if (!antwort.ok) throw new Error("Die Datenbank antwortet mit Fehler " + antwort.status + ".");
      return antwort.json();
    }).then(function (zeilen) {
      if (!Array.isArray(zeilen)) throw new Error("Unerwartete Antwort der Datenbank.");
      return zeilen.map(mapVorschlag);
    });
  }

  /**
   * Lädt Aktivitäten UND freigegebene Community-Vorschläge für den Generator.
   * Schlägt nur die Community-Abfrage fehl (z. B. Tabelle fehlt noch), bleiben die normalen Aktivitäten nutzbar.
   */
  function ladeAlleAktivitaeten(config, fetchFn) {
    return Promise.all([
      ladeAktivitaeten(config, fetchFn),
      ladeCommunityAktivitaeten(config, fetchFn).catch(function (fehler) {
        if (typeof console !== "undefined") console.warn("Community-Vorschläge nicht geladen:", fehler);
        return [];
      })
    ]).then(function (teile) {
      return teile[0].concat(teile[1]);
    });
  }

  function textOderLeer(w) {
    return typeof w === "string" ? w.trim() : "";
  }

  function liste(w, erlaubt) {
    if (!Array.isArray(w)) return [];
    return w.filter(function (x) { return erlaubt.indexOf(x) !== -1; });
  }

  /**
   * Prüft einen Vorschlag aus dem Formular (gleiche Grenzen wie supabase/community.sql).
   * eingabe: { titel, beschreibung, tageszeiten[], personenMin, personenMax, kosten, ort, dauerMin, kategorien[], anzeigename }
   * Rückgabe: { fehler: { feldname: "Meldung" }, zeile: Datenbankzeile oder null }
   */
  function pruefeVorschlag(eingabe) {
    var e = eingabe || {};
    var fehler = {};
    var titel = textOderLeer(e.titel);
    var beschreibung = textOderLeer(e.beschreibung);
    var name = textOderLeer(e.anzeigename);
    var tageszeiten = liste(e.tageszeiten, TAGESZEITEN);
    var kategorien = liste(e.kategorien, KATEGORIEN);
    var pMin = Number(e.personenMin);
    var pMax = Number(e.personenMax);
    var kosten = Number(String(e.kosten === undefined || e.kosten === null ? "" : e.kosten).replace(",", "."));
    var dauer = Number(e.dauerMin);

    if (!titel) fehler.titel = "Bitte gib einen Titel ein.";
    else if (titel.length > 120) fehler.titel = "Der Titel darf höchstens 120 Zeichen lang sein.";
    if (!beschreibung) fehler.beschreibung = "Bitte beschreibe die Aktivität kurz.";
    else if (beschreibung.length > 1000) fehler.beschreibung = "Die Beschreibung darf höchstens 1000 Zeichen lang sein.";
    if (tageszeiten.length === 0) fehler.tageszeiten = "Bitte wähle mindestens eine Tageszeit.";
    if (!(Number.isInteger(pMin) && pMin >= 1 && pMin <= 100)) fehler.personenMin = "Bitte gib eine Zahl von 1 bis 100 ein.";
    if (!(Number.isInteger(pMax) && pMax >= 1 && pMax <= 100)) fehler.personenMax = "Bitte gib eine Zahl von 1 bis 100 ein.";
    else if (!fehler.personenMin && pMax < pMin) fehler.personenMax = "Das Maximum darf nicht kleiner als das Minimum sein.";
    if (!(String(e.kosten === undefined || e.kosten === null ? "" : e.kosten).trim() !== "" && isFinite(kosten) && kosten >= 0 && kosten <= 1000)) {
      fehler.kosten = "Bitte gib die Kosten pro Person von 0 bis 1000 € ein (0 = kostenlos).";
    }
    if (ORTE.indexOf(e.ort) === -1) fehler.ort = "Bitte wähle einen Ort.";
    if (!(Number.isInteger(dauer) && dauer >= 1 && dauer <= 1440)) fehler.dauerMin = "Bitte wähle eine Dauer.";
    if (name.length > 40) fehler.anzeigename = "Der Name darf höchstens 40 Zeichen lang sein.";

    if (Object.keys(fehler).length) return { fehler: fehler, zeile: null };
    return {
      fehler: {},
      zeile: {
        titel: titel,
        beschreibung: beschreibung,
        tageszeiten: tageszeiten,
        personen_min: pMin,
        personen_max: pMax,
        kosten: Math.round(kosten * 100) / 100,
        ort: e.ort,
        dauer_min: dauer,
        kategorien: kategorien,
        anzeigename: name || null
      }
    };
  }

  /** Schickt einen geprüften Vorschlag (Datenbankzeile aus pruefeVorschlag) an Supabase. Er ist danach unveröffentlicht. */
  function sendeVorschlag(config, zeile, fetchFn) {
    var cfg = config || {};
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) {
      return Promise.reject(new Error("Supabase ist noch nicht eingerichtet (js/config.js)."));
    }
    var f = fetchFn || fetch;
    return f(basisUrl(cfg) + "suggestions", {
      method: "POST",
      headers: kopf(cfg, { "Content-Type": "application/json", Prefer: "return=minimal" }),
      body: JSON.stringify(zeile)
    }).then(function (antwort) {
      if (!antwort.ok) throw new Error("Der Vorschlag konnte nicht gespeichert werden (Fehler " + antwort.status + ").");
      return true;
    });
  }

  return {
    mapZeile: mapZeile,
    mapVorschlag: mapVorschlag,
    ladeAktivitaeten: ladeAktivitaeten,
    ladeCommunityAktivitaeten: ladeCommunityAktivitaeten,
    ladeAlleAktivitaeten: ladeAlleAktivitaeten,
    pruefeVorschlag: pruefeVorschlag,
    sendeVorschlag: sendeVorschlag
  };
});
