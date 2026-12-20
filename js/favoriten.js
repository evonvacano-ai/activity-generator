/* Favoriten: merkt sich Aktivitäts-IDs im Browser (localStorage), ohne Anmeldung.
 * Läuft im Browser (window.ActivityFavs) und in Node (module.exports) für die Tests. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ActivityFavs = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var KEY = "planless.favoriten.v1";

  /**
   * Erzeugt einen Favoriten-Speicher. storage: Objekt mit getItem/setItem (z. B. localStorage).
   * Ist der Speicher nicht verfügbar (privater Modus, blockiert), läuft alles weiter, nur ohne Dauerhaftigkeit.
   */
  function create(storage) {
    var ids = laden();

    function laden() {
      try {
        var roh = storage && storage.getItem(KEY);
        var liste = roh ? JSON.parse(roh) : [];
        if (!Array.isArray(liste)) return [];
        var gesehen = {};
        return liste.filter(function (id) {
          if (typeof id !== "string" || id === "" || gesehen[id]) return false;
          gesehen[id] = true;
          return true;
        });
      } catch (e) {
        return [];
      }
    }

    function speichern() {
      try {
        if (storage) storage.setItem(KEY, JSON.stringify(ids));
        return true;
      } catch (e) {
        return false; // z. B. Speicher voll oder blockiert, die Liste gilt dann nur bis zum Neuladen
      }
    }

    return {
      /** Aktuelle Liste neu aus dem Speicher lesen (z. B. nach Änderung in einem anderen Tab). */
      neuLaden: function () { ids = laden(); },
      list: function () { return ids.slice(); },
      count: function () { return ids.length; },
      has: function (id) { return ids.indexOf(id) !== -1; },
      add: function (id) {
        if (ids.indexOf(id) === -1) { ids.push(id); speichern(); }
      },
      remove: function (id) {
        var i = ids.indexOf(id);
        if (i !== -1) { ids.splice(i, 1); speichern(); }
      },
      /** Schaltet um und gibt zurück, ob die Aktivität danach gemerkt ist. */
      toggle: function (id) {
        if (this.has(id)) { this.remove(id); return false; }
        this.add(id);
        return true;
      }
    };
  }

  function browserSpeicher() {
    try {
      var s = window.localStorage;
      s.getItem(KEY); // wirft bei blockiertem Speicher
      return s;
    } catch (e) {
      return null;
    }
  }

  return { KEY: KEY, create: create, browserSpeicher: browserSpeicher };
});
