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
      bild: z.bild || undefined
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

  return { mapZeile: mapZeile, ladeAktivitaeten: ladeAktivitaeten };
});
