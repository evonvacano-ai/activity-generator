/* Filterlogik des Activity-Generators (ohne DOM).
 * Läuft im Browser (window.ActivityFilter) und in Node (module.exports) für die Tests. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ActivityFilter = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var TAGESZEITEN = ["morgens", "nachmittags", "abends", "nachts"];
  var ORTE = ["zuhause", "draussen", "stadt"];
  var KATEGORIEN = ["cozy", "partytime", "social", "sporty", "creative", "foodie"];
  var JAHRESZEITEN = ["fruehling", "sommer", "herbst", "winter"];

  /** Meteorologische Jahreszeit zu einem Datum: Frühling März bis Mai, Sommer Juni bis August, Herbst September bis November, sonst Winter. */
  function aktuelleJahreszeit(datum) {
    var monat = (datum || new Date()).getMonth(); // 0 = Januar
    if (monat >= 2 && monat <= 4) return "fruehling";
    if (monat >= 5 && monat <= 7) return "sommer";
    if (monat >= 8 && monat <= 10) return "herbst";
    return "winter";
  }

  // Bereiche der Filter-Chips. "Egal" wird als null/leer dargestellt und ignoriert den Filter.
  var PERSONEN_BEREICHE = {
    allein: { min: 1, max: 1 },
    zweit: { min: 2, max: 2 },
    gruppe: { min: 3, max: 5 },
    gross: { min: 6, max: Infinity }
  };
  var DAUER_BEREICHE = {
    kurz: { min: 0, max: 60 }, // bis 1 Std.
    mittel: { min: 61, max: 180 }, // 1-3 Std.
    halbtag: { min: 181, max: 360 }, // halber Tag
    ganztag: { min: 361, max: Infinity } // ganzer Tag
  };

  /**
   * Gibt alle Aktivitäten zurück, die zur Auswahl passen.
   * auswahl: { tageszeit, personen, budget, ort, dauer, kategorien, jahreszeit } – leere Werte (null/undefined/[]) bedeuten "Egal".
   * jahreszeit: nur Aktivitäten, die in dieser Jahreszeit passen. Fehlt bei einer Aktivität die Angabe `jahreszeiten`, gilt sie ganzjährig.
   * Kategorien: mindestens eine der gewählten Kategorien muss zur Aktivität passen (ODER).
   */
  function filterActivities(activities, auswahl) {
    var a = auswahl || {};
    return activities.filter(function (act) {
      if (a.tageszeit && act.tageszeiten.indexOf(a.tageszeit) === -1) return false;

      if (a.personen) {
        var p = PERSONEN_BEREICHE[a.personen];
        if (!p || act.personenMax < p.min || act.personenMin > p.max) return false;
      }

      if (typeof a.budget === "number" && act.kosten > a.budget) return false;

      if (a.ort && act.ort !== a.ort) return false;

      if (a.jahreszeit && act.jahreszeiten && act.jahreszeiten.length && act.jahreszeiten.indexOf(a.jahreszeit) === -1) return false;

      if (a.dauer) {
        var d = DAUER_BEREICHE[a.dauer];
        if (!d || act.dauerMin < d.min || act.dauerMin > d.max) return false;
      }

      if (a.kategorien && a.kategorien.length) {
        var passt = a.kategorien.some(function (k) {
          return act.kategorien.indexOf(k) !== -1;
        });
        if (!passt) return false;
      }

      return true;
    });
  }

  /**
   * Wählt zufällig eine Aktivität aus den Treffern.
   * Gibt nie zweimal hintereinander dieselbe zurück, solange es mehr als einen Treffer gibt.
   * rng ist austauschbar (für Tests), Standard ist Math.random.
   */
  function pickRandom(treffer, letzteId, rng) {
    if (!treffer || treffer.length === 0) return null;
    var zufall = rng || Math.random;
    var pool = treffer.filter(function (act) {
      return act.id !== letzteId;
    });
    if (pool.length === 0) pool = treffer;
    var index = Math.min(Math.floor(zufall() * pool.length), pool.length - 1);
    return pool[index];
  }

  return {
    TAGESZEITEN: TAGESZEITEN,
    ORTE: ORTE,
    KATEGORIEN: KATEGORIEN,
    JAHRESZEITEN: JAHRESZEITEN,
    aktuelleJahreszeit: aktuelleJahreszeit,
    PERSONEN_BEREICHE: PERSONEN_BEREICHE,
    DAUER_BEREICHE: DAUER_BEREICHE,
    filterActivities: filterActivities,
    pickRandom: pickRandom
  };
});
