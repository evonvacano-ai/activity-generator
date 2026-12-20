/* Oberfläche von Planless?: liest die Filter, zeigt Vorschläge an. */
(function () {
  "use strict";

  var Filter = window.ActivityFilter;
  var Api = window.ActivityApi;
  var CONFIG = window.PLANLESS_CONFIG || {};
  var AKTIVITAETEN = []; // wird beim Start aus Supabase geladen (ohne Zugangsdaten: lokale Beispieldaten)

  var form = document.getElementById("filter");
  var ausgabe = document.getElementById("ergebnis");
  var btnGenerieren = document.getElementById("generieren");
  var btnZuruecksetzen = document.getElementById("zuruecksetzen");

  var KATEGORIE_NAMEN = {
    cozy: "Cozy", partytime: "Partytime", social: "Social",
    sporty: "Sporty", creative: "Creative", foodie: "Foodie"
  };
  var ORT_NAMEN = { zuhause: "Zuhause", draussen: "Draußen", stadt: "In der Stadt" };

  // Ersatz für das Foto, wenn zu einer Aktivität (noch) kein Bild vorhanden ist
  var KATEGORIE_EMOJI = {
    cozy: "🛋️", partytime: "🪩", social: "🎲", sporty: "🚴", creative: "🎨", foodie: "🍝"
  };
  var STANDARD_EMOJI = "✨";

  var SVG_ANFANG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICON_DAUER = SVG_ANFANG + '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  var ICON_PERSONEN = SVG_ANFANG +
    '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/>' +
    '<path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M17.5 14.4c2.4.7 4 2.6 4 5.6"/></svg>';
  var ICON_KOSTEN = SVG_ANFANG +
    '<circle cx="12" cy="12" r="9"/><path d="M15.5 9A4 4 0 0 0 9 10.5v3A4 4 0 0 0 15.5 15M7 11h6M7 13h6"/></svg>';
  var ICON_HERZ = SVG_ANFANG +
    '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/></svg>';
  var ICON_TEILEN = SVG_ANFANG + '<path d="M21 3L10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/></svg>';

  var letzteId = null;

  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function leseAuswahl() {
    var daten = new FormData(form);
    function wert(name) {
      var w = daten.get(name);
      return w ? w : null;
    }
    var budget = daten.get("budget");
    return {
      tageszeit: wert("tageszeit"),
      personen: wert("personen"),
      budget: budget === null || budget === "" ? null : Number(budget),
      ort: wert("ort"),
      dauer: wert("dauer"),
      kategorien: daten.getAll("kategorien")
    };
  }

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

  function infoPunkt(icon, text) {
    var li = el("li", "info");
    li.insertAdjacentHTML("beforeend", icon);
    li.appendChild(el("span", null, text));
    return li;
  }

  function leiseButton(icon, text) {
    var b = el("button", "btn btn-leise");
    b.type = "button";
    b.disabled = true; // folgt mit Favoriten bzw. Teilen-Funktion
    b.title = "Kommt bald";
    b.insertAdjacentHTML("beforeend", icon);
    b.appendChild(el("span", null, text));
    var sr = el("span", "sr-only", " (kommt bald)");
    b.appendChild(sr);
    return b;
  }

  function ersetzeInhalt(knoten, fokusZiel) {
    ausgabe.replaceChildren(knoten);
    if (fokusZiel) {
      var b = knoten.querySelector(fokusZiel);
      if (b && !b.disabled) b.focus();
    }
  }

  function leereAusgabe() {
    ausgabe.replaceChildren();
  }

  function zeigeLaden() {
    var p = el("p", "leer-text", "Aktivitäten werden geladen …");
    ausgabe.replaceChildren(p);
  }

  function zeigeLadefehler(fehler) {
    var karte = el("div", "leer-karte");
    karte.appendChild(el("h2", null, "Aktivitäten konnten nicht geladen werden"));
    karte.appendChild(el("p", null, "Bitte prüfe deine Internetverbindung und versuche es noch einmal."));
    var btn = el("button", "btn btn-sekundaer", "Erneut versuchen");
    btn.type = "button";
    btn.addEventListener("click", ladeDaten);
    karte.appendChild(btn);
    ausgabe.replaceChildren(karte);
    if (window.console) console.error("Laden der Aktivitäten fehlgeschlagen:", fehler);
  }

  function ladeDaten() {
    btnGenerieren.disabled = true;
    zeigeLaden();
    var quelle = CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY
      ? Api.ladeAktivitaeten(CONFIG)
      : Promise.resolve(window.ACTIVITIES || []); // Fallback, solange Supabase nicht eingerichtet ist
    quelle.then(function (liste) {
      AKTIVITAETEN = liste;
      btnGenerieren.disabled = false;
      leereAusgabe();
    }, zeigeLadefehler);
  }

  function zeigeLeer(mitFokus) {
    var karte = el("div", "leer-karte");
    karte.appendChild(el("h2", null, "Hmm, nichts gefunden"));
    karte.appendChild(el("p", null, "Dazu fällt uns gerade nichts ein. Probier es mit weniger Filtern."));
    var btn = el("button", "btn btn-sekundaer", "Filter zurücksetzen");
    btn.type = "button";
    btn.addEventListener("click", zuruecksetzen);
    karte.appendChild(btn);
    ersetzeInhalt(karte, mitFokus ? "button" : null);
  }

  function baueFoto(a) {
    var foto = el("div", "foto");
    var emoji = KATEGORIE_EMOJI[a.kategorien[0]] || STANDARD_EMOJI;
    function zeigeEmoji() {
      foto.replaceChildren();
      var s = el("span", null, emoji);
      s.setAttribute("aria-hidden", "true");
      foto.appendChild(s);
    }
    if (a.bild) {
      var img = el("img");
      img.src = a.bild;
      img.alt = "";
      img.loading = "lazy";
      img.addEventListener("error", zeigeEmoji);
      foto.appendChild(img);
    } else {
      zeigeEmoji();
    }
    return foto;
  }

  function zeigeAktivitaet(a, anzahlTreffer, mitFokus) {
    var karte = el("article", "ergebnis-karte");
    var inhalt = el("div", "ergebnis-inhalt");

    // Polaroid mit Foto (oder Emoji) und Ort als Bildunterschrift
    var polaroid = el("figure", "polaroid");
    polaroid.appendChild(baueFoto(a));
    polaroid.appendChild(el("figcaption", null, ORT_NAMEN[a.ort] || ""));
    inhalt.appendChild(polaroid);

    var text = el("div", "ergebnis-text");
    if (a.kategorien.length) {
      var tags = el("ul", "tags");
      a.kategorien.forEach(function (k) {
        tags.appendChild(el("li", "tag", KATEGORIE_NAMEN[k] || k));
      });
      text.appendChild(tags);
    }
    text.appendChild(el("h2", null, a.titel));

    var infos = el("ul", "infos");
    infos.appendChild(infoPunkt(ICON_DAUER, formatDauer(a.dauerMin)));
    infos.appendChild(infoPunkt(ICON_PERSONEN, formatPersonen(a.personenMin, a.personenMax)));
    infos.appendChild(infoPunkt(ICON_KOSTEN, formatKosten(a.kosten)));
    text.appendChild(infos);

    text.appendChild(el("p", "beschreibung", a.beschreibung));

    // Platz für spätere Funktionen (Favoriten, Teilen)
    var leiste = el("div", "karten-leiste");
    leiste.appendChild(leiseButton(ICON_HERZ, "Merken"));
    leiste.appendChild(leiseButton(ICON_TEILEN, "Teilen"));
    text.appendChild(leiste);
    inhalt.appendChild(text);
    karte.appendChild(inhalt);

    var unten = el("div", "unten");
    var reihe = el("div", "unten-reihe");
    var andere = el("button", "btn btn-sekundaer", "Andere Idee");
    andere.type = "button";
    if (anzahlTreffer < 2) {
      andere.disabled = true;
    } else {
      andere.addEventListener("click", generieren);
    }
    reihe.appendChild(andere);
    var reset = el("button", "btn btn-text", "Filter zurücksetzen");
    reset.type = "button";
    reset.addEventListener("click", zuruecksetzen);
    reihe.appendChild(reset);
    unten.appendChild(reihe);
    unten.appendChild(
      el(
        "p",
        "treffer-hinweis",
        anzahlTreffer < 2 ? "Das ist die einzige passende Aktivität." : anzahlTreffer + " passende Aktivitäten"
      )
    );
    karte.appendChild(unten);

    ersetzeInhalt(karte, mitFokus ? ".btn-sekundaer" : null);
  }

  function scrolleInsBild() {
    var reduziert = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var r = ausgabe.getBoundingClientRect();
    var hoehe = window.innerHeight;
    if (r.top >= 0 && r.bottom <= hoehe) return; // schon komplett sichtbar
    // Ist das Ergebnis höher als der Bildschirm, oben ausrichten, sonst nur so weit wie nötig scrollen
    var block = r.height > hoehe * 0.9 ? "start" : "nearest";
    ausgabe.scrollIntoView({ behavior: reduziert ? "auto" : "smooth", block: block });
  }

  function generieren() {
    // Fokus nur nachführen, wenn die Bedienung bereits im Ergebnisbereich war (Tastatur)
    var mitFokus = ausgabe.contains(document.activeElement);

    var treffer = Filter.filterActivities(AKTIVITAETEN, leseAuswahl());
    if (treffer.length === 0) {
      letzteId = null;
      zeigeLeer(mitFokus);
    } else {
      var a = Filter.pickRandom(treffer, letzteId);
      letzteId = a.id;
      zeigeAktivitaet(a, treffer.length, mitFokus);
    }
    scrolleInsBild();
  }

  function zuruecksetzen() {
    form.reset();
    letzteId = null;
    leereAusgabe();
    btnGenerieren.focus();
  }

  btnGenerieren.addEventListener("click", generieren);
  btnZuruecksetzen.addEventListener("click", zuruecksetzen);

  ladeDaten();
})();
