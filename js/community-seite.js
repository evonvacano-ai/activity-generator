/* Community-Seite: Vorschlagsformular (landet unveröffentlicht in Supabase) und Liste der freigegebenen Vorschläge. */
(function () {
  "use strict";

  var Fmt = window.ActivityFormat;
  var Ui = window.ActivityUi;
  var Api = window.ActivityApi;
  var el = Ui.el;
  var CONFIG = window.PLANLESS_CONFIG || {};
  var favoriten = window.ActivityFavs.create(window.ActivityFavs.browserSpeicher());

  var WARTEZEIT_MS = 60 * 1000; // Mindestabstand zwischen zwei Vorschlägen (einfacher Spam-Schutz)
  var SPEICHER_SCHLUESSEL = "planless.vorschlag.zuletzt";

  var form = document.getElementById("vorschlag-form");
  var fehlerBox = document.getElementById("vorschlag-fehler");
  var erfolg = document.getElementById("vorschlag-erfolg");
  var btnSenden = document.getElementById("vorschlag-senden");
  var liste = document.getElementById("community-liste");
  var zaehler = document.getElementById("v-beschreibung-zaehler");

  // Feldname (wie in api.pruefeVorschlag) -> Element-Id des Fehlertextes und des Eingabefelds
  var FELDER = {
    titel: { fehler: "v-titel-fehler", eingabe: "v-titel" },
    beschreibung: { fehler: "v-beschreibung-fehler", eingabe: "v-beschreibung" },
    ort: { fehler: "v-ort-fehler", eingabe: "v-ort" },
    dauerMin: { fehler: "v-dauer-fehler", eingabe: "v-dauer" },
    kosten: { fehler: "v-kosten-fehler", eingabe: "v-kosten" },
    personenMin: { fehler: "v-pmin-fehler", eingabe: "v-pmin" },
    personenMax: { fehler: "v-pmax-fehler", eingabe: "v-pmax" },
    tageszeiten: { fehler: "v-tageszeiten-fehler", eingabe: null },
    anzeigename: { fehler: "v-name-fehler", eingabe: "v-name" }
  };

  /* ---------- Speicher für die Wartezeit (darf fehlen, z. B. im privaten Modus) ---------- */
  function letzterVersand() {
    try { return Number(window.localStorage.getItem(SPEICHER_SCHLUESSEL)) || 0; } catch (e) { return 0; }
  }
  function merkeVersand() {
    try { window.localStorage.setItem(SPEICHER_SCHLUESSEL, String(Date.now())); } catch (e) { /* egal */ }
  }

  /* ---------- Formular ---------- */
  function leseEingabe() {
    var d = new FormData(form);
    return {
      titel: d.get("titel"),
      beschreibung: d.get("beschreibung"),
      tageszeiten: d.getAll("tageszeiten"),
      personenMin: d.get("personenMin"),
      personenMax: d.get("personenMax"),
      kosten: d.get("kosten"),
      ort: d.get("ort"),
      dauerMin: d.get("dauerMin"),
      kategorien: d.getAll("kategorien"),
      anzeigename: d.get("anzeigename")
    };
  }

  function loescheFehler() {
    fehlerBox.hidden = true;
    fehlerBox.textContent = "";
    Object.keys(FELDER).forEach(function (name) {
      var f = FELDER[name];
      var p = document.getElementById(f.fehler);
      p.hidden = true;
      p.textContent = "";
      if (f.eingabe) document.getElementById(f.eingabe).removeAttribute("aria-invalid");
    });
  }

  function zeigeFeldfehler(fehler) {
    var namen = Object.keys(fehler);
    var ersterFokus = null;
    namen.forEach(function (name) {
      var f = FELDER[name];
      if (!f) return;
      var p = document.getElementById(f.fehler);
      p.textContent = fehler[name];
      p.hidden = false;
      if (f.eingabe) {
        var eingabe = document.getElementById(f.eingabe);
        eingabe.setAttribute("aria-invalid", "true");
        if (!ersterFokus) ersterFokus = eingabe;
      } else if (!ersterFokus) {
        ersterFokus = form.querySelector('input[name="' + name + '"]');
      }
    });
    fehlerBox.textContent = namen.length === 1
      ? "Bitte korrigiere das markierte Feld."
      : "Bitte korrigiere die " + namen.length + " markierten Felder.";
    fehlerBox.hidden = false;
    if (ersterFokus) ersterFokus.focus();
  }

  function zeigeAllgemeinenFehler(text) {
    fehlerBox.textContent = text;
    fehlerBox.hidden = false;
    fehlerBox.focus();
  }

  function zeigeErfolg() {
    form.hidden = true;
    erfolg.hidden = false;
    erfolg.focus();
  }

  function neuerVorschlag() {
    form.reset();
    aktualisiereZaehler();
    loescheFehler();
    erfolg.hidden = true;
    form.hidden = false;
    document.getElementById("v-titel").focus();
  }

  function aktualisiereZaehler() {
    zaehler.textContent = document.getElementById("v-beschreibung").value.length + " / 1000 Zeichen";
  }

  function absenden(ereignis) {
    ereignis.preventDefault();
    loescheFehler();

    var eingabe = leseEingabe();
    var ergebnis = Api.pruefeVorschlag(eingabe);
    if (!ergebnis.zeile) {
      zeigeFeldfehler(ergebnis.fehler);
      return;
    }

    // Honeypot: Bots füllen das versteckte Feld aus. Sie bekommen eine Erfolgsmeldung, aber nichts wird gesendet.
    if (document.getElementById("v-website").value) {
      zeigeErfolg();
      return;
    }

    var warten = WARTEZEIT_MS - (Date.now() - letzterVersand());
    if (warten > 0) {
      zeigeAllgemeinenFehler("Bitte warte noch " + Math.ceil(warten / 1000) + " Sekunden, bevor du einen weiteren Vorschlag sendest.");
      return;
    }

    if (!CONFIG.SUPABASE_URL || !CONFIG.SUPABASE_ANON_KEY) {
      zeigeAllgemeinenFehler("Die Datenbank ist noch nicht eingerichtet. Dein Vorschlag konnte nicht gespeichert werden.");
      return;
    }

    btnSenden.disabled = true;
    btnSenden.textContent = "Wird gesendet …";
    Api.sendeVorschlag(CONFIG, ergebnis.zeile).then(function () {
      merkeVersand();
      zeigeErfolg();
    }, function (fehler) {
      if (window.console) console.error("Senden des Vorschlags fehlgeschlagen:", fehler);
      zeigeAllgemeinenFehler("Dein Vorschlag konnte nicht gespeichert werden. Bitte prüfe deine Internetverbindung und versuche es noch einmal. Deine Eingaben bleiben erhalten.");
    }).then(function () {
      btnSenden.disabled = false;
      btnSenden.textContent = "Vorschlag senden";
    });
  }

  /* ---------- Liste der freigegebenen Vorschläge ---------- */
  function baueKarte(a) {
    var karte = el("article", "fav-karte");

    var kopf = el("div", "fav-bild");
    kopf.appendChild(Ui.baueFoto(a));
    kopf.appendChild(el("span", "fav-ort", Fmt.ORT_NAMEN[a.ort] || ""));
    karte.appendChild(kopf);

    var text = el("div", "fav-text");
    var tags = Ui.tagListe(a);
    if (tags) text.appendChild(tags);
    text.appendChild(el("h3", null, a.titel));
    var herkunft = Ui.communityEtikett(a);
    if (herkunft) text.appendChild(herkunft);
    text.appendChild(Ui.infoListe(a));
    text.appendChild(el("p", "beschreibung", a.beschreibung));
    karte.appendChild(text);
    return karte;
  }

  function zeigeListe(aktivitaeten) {
    if (aktivitaeten.length === 0) {
      var k = el("div", "leer-karte fav-leer");
      k.appendChild(el("h3", null, "Noch keine Ideen"));
      k.appendChild(el("p", null, "Sei die*der Erste und schlag oben eine Aktivität vor."));
      liste.replaceChildren(k);
      return;
    }
    var raster = el("div", "fav-raster");
    aktivitaeten.forEach(function (a) { raster.appendChild(baueKarte(a)); });
    liste.replaceChildren(raster);
  }

  function zeigeListenfehler(fehler) {
    var k = el("div", "leer-karte");
    k.appendChild(el("h3", null, "Ideen konnten nicht geladen werden"));
    k.appendChild(el("p", null, "Bitte prüfe deine Internetverbindung und versuche es noch einmal."));
    var b = el("button", "btn btn-sekundaer", "Erneut versuchen");
    b.type = "button";
    b.addEventListener("click", ladeListe);
    k.appendChild(b);
    liste.replaceChildren(k);
    if (window.console) console.error("Laden der Community-Ideen fehlgeschlagen:", fehler);
  }

  function ladeListe() {
    if (!CONFIG.SUPABASE_URL || !CONFIG.SUPABASE_ANON_KEY) {
      zeigeListe([]);
      return;
    }
    liste.replaceChildren(el("p", "leer-text", "Ideen werden geladen …"));
    Api.ladeCommunityAktivitaeten(CONFIG).then(zeigeListe, zeigeListenfehler);
  }

  form.addEventListener("submit", absenden);
  document.getElementById("noch-einer").addEventListener("click", neuerVorschlag);
  document.getElementById("v-beschreibung").addEventListener("input", aktualisiereZaehler);

  Ui.zeigeFavoritenZahl(favoriten.count());
  ladeListe();
})();
