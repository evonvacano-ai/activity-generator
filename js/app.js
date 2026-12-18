/* Oberfläche des Activity-Generators: liest die Filter, zeigt Vorschläge an. */
(function () {
  "use strict";

  var Filter = window.ActivityFilter;
  var AKTIVITAETEN = window.ACTIVITIES;

  var form = document.getElementById("filter");
  var ausgabe = document.getElementById("ergebnis");
  var btnGenerieren = document.getElementById("generieren");
  var btnZuruecksetzen = document.getElementById("zuruecksetzen");

  var KATEGORIE_NAMEN = { zuhause: "Zuhause", cozy: "Cozy", party: "Party", social: "Social" };

  var ICON_KOSTEN =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="9"/><path d="M15.5 9.2A4 4 0 0 0 9 10.5v3a4 4 0 0 0 6.5 1.3M7 11h6M7 13h6"/></svg>';
  var ICON_DAUER =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';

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
    return euro === 0 ? "kostenlos" : "ca. " + euro.toLocaleString("de-DE") + " €";
  }

  function formatDauer(minuten) {
    if (minuten < 60) return "ca. " + minuten + " Min.";
    var std = Math.round((minuten / 60) * 2) / 2; // auf halbe Stunden runden
    return "ca. " + std.toLocaleString("de-DE") + " Std.";
  }

  function infoPunkt(icon, text) {
    var li = el("li", "info");
    li.insertAdjacentHTML("beforeend", icon);
    li.appendChild(el("span", null, text));
    return li;
  }

  function ersetzeInhalt(knoten, mitFokusAufButton) {
    ausgabe.replaceChildren(knoten);
    if (mitFokusAufButton) {
      var b = knoten.querySelector("button");
      if (b && !b.disabled) b.focus();
    }
  }

  function zeigePlatzhalter() {
    var karte = el("div", "karte platzhalter");
    karte.appendChild(el("p", null, "Wähle deine Filter und lass dich überraschen."));
    ersetzeInhalt(karte, false);
  }

  function zeigeLeer(mitFokus) {
    var karte = el("div", "karte leer-karte");
    karte.appendChild(el("h2", null, "Hmm, nichts gefunden"));
    karte.appendChild(el("p", null, "Dazu fällt uns gerade nichts ein. Probier es mit weniger Filtern."));
    var btn = el("button", "btn btn-sekundaer", "Filter zurücksetzen");
    btn.type = "button";
    btn.addEventListener("click", zuruecksetzen);
    karte.appendChild(btn);
    ersetzeInhalt(karte, mitFokus);
  }

  function zeigeAktivitaet(a, anzahlTreffer, mitFokus) {
    var karte = el("article", "karte ergebnis-karte");

    if (a.kategorien.length) {
      var tags = el("ul", "tags");
      a.kategorien.forEach(function (k) {
        tags.appendChild(el("li", "tag", KATEGORIE_NAMEN[k] || k));
      });
      karte.appendChild(tags);
    }

    karte.appendChild(el("h2", null, a.titel));
    karte.appendChild(el("p", "beschreibung", a.beschreibung));

    var infos = el("ul", "infos");
    infos.appendChild(infoPunkt(ICON_KOSTEN, formatKosten(a.kosten)));
    infos.appendChild(infoPunkt(ICON_DAUER, formatDauer(a.dauerMin)));
    karte.appendChild(infos);

    // Platz für spätere Buttons (Liken, Teilen) in dieser Leiste
    var leiste = el("div", "karten-leiste");
    var andere = el("button", "btn btn-sekundaer", "Andere Aktivität");
    andere.type = "button";
    if (anzahlTreffer < 2) {
      andere.disabled = true;
    } else {
      andere.addEventListener("click", generieren);
    }
    leiste.appendChild(andere);
    leiste.appendChild(
      el(
        "span",
        "treffer-hinweis",
        anzahlTreffer < 2 ? "Das ist die einzige passende Aktivität." : anzahlTreffer + " passende Aktivitäten"
      )
    );
    karte.appendChild(leiste);

    ersetzeInhalt(karte, mitFokus);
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

    // Einspaltiges Layout: Ergebnis liegt unter den Filtern, daher ins Bild scrollen
    if (window.matchMedia("(max-width: 899px)").matches) {
      var reduziert = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      ausgabe.scrollIntoView({ behavior: reduziert ? "auto" : "smooth", block: "start" });
    }
  }

  function zuruecksetzen() {
    form.reset();
    letzteId = null;
    zeigePlatzhalter();
    btnGenerieren.focus();
  }

  btnGenerieren.addEventListener("click", generieren);
  btnZuruecksetzen.addEventListener("click", zuruecksetzen);
})();
