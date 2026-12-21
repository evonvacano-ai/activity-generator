/* Favoritenseite: zeigt die gemerkten Aktivitäten, Entfernen mit Rückgängig. */
(function () {
  "use strict";

  var Fmt = window.ActivityFormat;
  var Ui = window.ActivityUi;
  var Api = window.ActivityApi;
  var el = Ui.el;
  var CONFIG = window.PLANLESS_CONFIG || {};
  var favoriten = window.ActivityFavs.create(window.ActivityFavs.browserSpeicher());

  var liste = document.getElementById("fav-liste");
  var anzahlText = document.getElementById("fav-anzahl");
  var meldung = document.getElementById("fav-meldung");

  var alle = null; // alle Aktivitäten (null = noch nicht geladen)

  function sagMeldung(text, undoId) {
    meldung.replaceChildren();
    if (!text) return;
    meldung.appendChild(el("span", null, text));
    if (undoId) {
      var b = el("button", "btn btn-text", "Rückgängig");
      b.type = "button";
      b.addEventListener("click", function () {
        favoriten.add(undoId);
        sagMeldung("");
        zeige();
      });
      meldung.appendChild(b);
    }
  }

  function baueKarte(a) {
    var karte = el("article", "fav-karte");

    var kopf = el("div", "fav-bild");
    kopf.appendChild(Ui.baueFoto(a));
    var weg = el("button", "fav-herz");
    weg.type = "button";
    weg.setAttribute("aria-label", "Aus Favoriten entfernen: " + a.titel);
    weg.insertAdjacentHTML("beforeend", Ui.ICONS.herzVoll);
    weg.addEventListener("click", function () {
      favoriten.remove(a.id);
      sagMeldung("„" + a.titel + "“ wurde entfernt.", a.id);
      zeige();
      var rueck = meldung.querySelector("button");
      if (rueck) rueck.focus();
    });
    kopf.appendChild(weg);
    kopf.appendChild(el("span", "fav-ort", Fmt.ORT_NAMEN[a.ort] || ""));
    karte.appendChild(kopf);

    var text = el("div", "fav-text");
    var tags = Ui.tagListe(a);
    if (tags) text.appendChild(tags);
    text.appendChild(el("h2", null, a.titel));
    var herkunft = Ui.communityEtikett(a);
    if (herkunft) text.appendChild(herkunft);
    text.appendChild(Ui.infoListe(a));
    text.appendChild(el("p", "beschreibung", a.beschreibung));
    karte.appendChild(text);
    return karte;
  }

  function zeigeLeer() {
    var k = el("div", "leer-karte fav-leer");
    var herz = el("div", "fav-leer-herz");
    herz.setAttribute("aria-hidden", "true");
    herz.insertAdjacentHTML("beforeend", Ui.ICONS.herz);
    k.appendChild(herz);
    k.appendChild(el("h2", null, "Noch nichts gemerkt"));
    k.appendChild(el("p", null, "Tippe bei einer Idee auf „Merken“, dann findest du sie hier wieder."));
    var a = el("a", "btn btn-primaer btn-link", "Ideen entdecken");
    a.href = "index.html";
    k.appendChild(a);
    liste.replaceChildren(k);
  }

  function zeige() {
    Ui.zeigeFavoritenZahl(favoriten.count());
    if (alle === null) return;
    var nachId = {};
    alle.forEach(function (a) { nachId[a.id] = a; });
    // neueste Favoriten zuerst, Aktivitäten, die es nicht mehr gibt, werden übersprungen
    var treffer = favoriten.list().reverse().map(function (id) { return nachId[id]; }).filter(Boolean);

    anzahlText.textContent = treffer.length === 0 ? "" : treffer.length === 1 ? "1 Favorit" : treffer.length + " Favoriten";
    if (treffer.length === 0) {
      zeigeLeer();
      return;
    }
    var raster = el("div", "fav-raster");
    treffer.forEach(function (a) { raster.appendChild(baueKarte(a)); });
    liste.replaceChildren(raster);
  }

  function zeigeFehler(fehler) {
    var k = el("div", "leer-karte");
    k.appendChild(el("h2", null, "Favoriten konnten nicht geladen werden"));
    k.appendChild(el("p", null, "Bitte prüfe deine Internetverbindung und versuche es noch einmal."));
    var b = el("button", "btn btn-sekundaer", "Erneut versuchen");
    b.type = "button";
    b.addEventListener("click", lade);
    k.appendChild(b);
    liste.replaceChildren(k);
    if (window.console) console.error("Laden der Aktivitäten fehlgeschlagen:", fehler);
  }

  function lade() {
    liste.replaceChildren(el("p", "leer-text", "Favoriten werden geladen …"));
    var quelle = CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY
      ? Api.ladeAlleAktivitaeten(CONFIG)
      : Promise.resolve(window.ACTIVITIES || []);
    quelle.then(function (l) { alle = l; zeige(); }, zeigeFehler);
  }

  // Änderungen aus einem anderen Tab übernehmen
  window.addEventListener("storage", function () {
    favoriten.neuLaden();
    zeige();
  });

  Ui.zeigeFavoritenZahl(favoriten.count());
  lade();
})();
