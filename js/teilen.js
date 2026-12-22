/* Teilen: baut den Link zu einer Aktivität und liest die Aktivität aus einem geöffneten Link.
 * Läuft im Browser (window.ActivityShare) und in Node (module.exports) für die Tests. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ActivityShare = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var PARAMETER = "a";

  /** Link zur Seite mit der Aktivität, z. B. https://…/index.html?a=a05 (Suche und Anker der aktuellen Adresse entfallen). */
  function baueLink(seitenAdresse, id) {
    var basis = String(seitenAdresse).split("#")[0].split("?")[0];
    return basis + "?" + PARAMETER + "=" + encodeURIComponent(id);
  }

  /** Liest die Aktivitäts-ID aus dem Suchteil einer Adresse ("?a=a05"); null, wenn keine (brauchbare) ID drinsteht. */
  function leseId(suche) {
    var teile = String(suche || "").replace(/^\?/, "").split("&");
    for (var i = 0; i < teile.length; i++) {
      var kv = teile[i].split("=");
      if (kv[0] !== PARAMETER || kv.length < 2) continue;
      try {
        var wert = decodeURIComponent(kv.slice(1).join("=").replace(/\+/g, " "));
        return wert.trim() ? wert.trim() : null;
      } catch (e) {
        return null; // kaputte Prozent-Kodierung
      }
    }
    return null;
  }

  /** Text, der zusammen mit dem Link verschickt wird. */
  function baueText(titel) {
    return "Wie wäre es mit: " + titel + "? Planless hat\u2019s vorgeschlagen.";
  }

  /**
   * Teilt die Aktivität. Zuerst das Teilen-Menü des Geräts (Web Share API), sonst Link in die Zwischenablage.
   * umgebung: { navigator, seitenAdresse, promptFn } (austauschbar für Tests).
   * Rückgabe (Promise): "geteilt" | "kopiert" | "abgebrochen" | "manuell".
   */
  function teile(a, umgebung) {
    var nav = umgebung.navigator || {};
    var link = baueLink(umgebung.seitenAdresse, a.id);
    var text = baueText(a.titel);

    function kopieren() {
      if (nav.clipboard && nav.clipboard.writeText) {
        return nav.clipboard.writeText(text + "\n" + link).then(
          function () { return "kopiert"; },
          function () { return manuell(); }
        );
      }
      return Promise.resolve(manuell());
    }
    function manuell() {
      // Letzter Ausweg (z. B. ohne HTTPS): Link zum Selbstkopieren anzeigen
      if (umgebung.promptFn) umgebung.promptFn("Link zum Kopieren:", link);
      return "manuell";
    }

    if (typeof nav.share === "function") {
      return nav.share({ title: a.titel, text: text, url: link }).then(
        function () { return "geteilt"; },
        function (fehler) {
          if (fehler && fehler.name === "AbortError") return "abgebrochen"; // Menü wurde geschlossen
          return kopieren();
        }
      );
    }
    return kopieren();
  }

  return { PARAMETER: PARAMETER, baueLink: baueLink, leseId: leseId, baueText: baueText, teile: teile };
});
