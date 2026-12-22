/* Gemeinsame Formatierung und Namen (ohne DOM, getestet).
 * Läuft im Browser (window.ActivityFormat) und in Node (module.exports). */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ActivityFormat = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var KATEGORIE_NAMEN = {
    cozy: "Cozy", partytime: "Partytime", social: "Social",
    sporty: "Sporty", creative: "Creative", foodie: "Foodie"
  };
  var ORT_NAMEN = { zuhause: "Zuhause", draussen: "Draußen", stadt: "In der Stadt" };

  // Ersatz für das Foto, wenn zu einer Aktivität (noch) kein Bild vorhanden ist: erst das eigene Emoji der Aktivität,
  // fehlt es (z. B. bei Community-Vorschlägen), das Emoji der ersten Kategorie
  var KATEGORIE_EMOJI = {
    cozy: "🛋️", partytime: "🪩", social: "🎲", sporty: "🚴", creative: "🎨", foodie: "🍝"
  };
  var STANDARD_EMOJI = "✨";

  function formatKosten(euro) {
    return euro === 0 ? "kostenlos" : euro.toLocaleString("de-DE") + " € pro Person";
  }

  function formatDauer(minuten) {
    if (minuten < 120) return minuten + " min";
    var std = Math.round((minuten / 60) * 2) / 2; // auf halbe Stunden runden
    return std.toLocaleString("de-DE") + " Std.";
  }

  function formatPersonen(min, max) {
    if (min === max) return min === 1 ? "Allein" : min === 2 ? "Zu zweit" : min + " Personen";
    if (max === Infinity || max >= 20) return "Ab " + min + " Personen";
    if (min === 1) return "1–" + max + " Personen";
    return min + "–" + max + " Personen";
  }

  function emojiFuer(aktivitaet) {
    if (aktivitaet.emoji) return aktivitaet.emoji; // eigenes, zur Aktivität passendes Emoji
    return KATEGORIE_EMOJI[aktivitaet.kategorien[0]] || STANDARD_EMOJI;
  }

  return {
    KATEGORIE_NAMEN: KATEGORIE_NAMEN,
    ORT_NAMEN: ORT_NAMEN,
    formatKosten: formatKosten,
    formatDauer: formatDauer,
    formatPersonen: formatPersonen,
    emojiFuer: emojiFuer
  };
});
