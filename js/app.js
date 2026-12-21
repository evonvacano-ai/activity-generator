/* Oberfläche von Planless? (Entdecken): liest die Filter, zeigt Vorschläge an, merkt Favoriten. */
(function () {
  "use strict";

  var Filter = window.ActivityFilter;
  var Fmt = window.ActivityFormat;
  var Ui = window.ActivityUi;
  var Api = window.ActivityApi;
  var el = Ui.el;
  var CONFIG = window.PLANLESS_CONFIG || {};
  var favoriten = window.ActivityFavs.create(window.ActivityFavs.browserSpeicher());
  var AKTIVITAETEN = []; // wird beim Start aus Supabase geladen (ohne Zugangsdaten: lokale Beispieldaten)

  var form = document.getElementById("filter");
  var ausgabe = document.getElementById("ergebnis");
  var btnGenerieren = document.getElementById("generieren");
  var btnZuruecksetzen = document.getElementById("zuruecksetzen");

  var letzteId = null;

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

  /** "Merken"-Schalter: speichert die Aktivität in den Favoriten (aria-pressed zeigt den Zustand an). */
  function merkenButton(a) {
    var b = el("button", "btn btn-leise btn-merken");
    b.type = "button";
    function aktualisieren() {
      var gemerkt = favoriten.has(a.id);
      b.setAttribute("aria-pressed", gemerkt ? "true" : "false");
      b.replaceChildren();
      b.insertAdjacentHTML("beforeend", gemerkt ? Ui.ICONS.herzVoll : Ui.ICONS.herz);
      b.appendChild(el("span", null, gemerkt ? "Gemerkt" : "Merken"));
    }
    b.addEventListener("click", function () {
      favoriten.toggle(a.id);
      aktualisieren();
      Ui.zeigeFavoritenZahl(favoriten.count());
    });
    aktualisieren();
    return b;
  }

  function teilenButton() {
    var b = el("button", "btn btn-leise");
    b.type = "button";
    b.disabled = true; // folgt mit der Teilen-Funktion
    b.title = "Kommt bald";
    b.insertAdjacentHTML("beforeend", Ui.ICONS.teilen);
    b.appendChild(el("span", null, "Teilen"));
    b.appendChild(el("span", "sr-only", " (kommt bald)"));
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
    ausgabe.replaceChildren(el("p", "leer-text", "Aktivitäten werden geladen …"));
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
      ? Api.ladeAlleAktivitaeten(CONFIG)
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

  function zeigeAktivitaet(a, anzahlTreffer, mitFokus) {
    var karte = el("article", "ergebnis-karte");
    var inhalt = el("div", "ergebnis-inhalt");

    // Polaroid mit Foto (oder Emoji) und Ort als Bildunterschrift
    var polaroid = el("figure", "polaroid");
    polaroid.appendChild(Ui.baueFoto(a));
    polaroid.appendChild(el("figcaption", null, Fmt.ORT_NAMEN[a.ort] || ""));
    inhalt.appendChild(polaroid);

    var text = el("div", "ergebnis-text");
    var tags = Ui.tagListe(a);
    if (tags) text.appendChild(tags);
    text.appendChild(el("h2", null, a.titel));
    var herkunft = Ui.communityEtikett(a);
    if (herkunft) text.appendChild(herkunft);
    text.appendChild(Ui.infoListe(a));
    text.appendChild(el("p", "beschreibung", a.beschreibung));

    var leiste = el("div", "karten-leiste");
    leiste.appendChild(merkenButton(a));
    leiste.appendChild(teilenButton());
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

  Ui.zeigeFavoritenZahl(favoriten.count());
  ladeDaten();
})();
