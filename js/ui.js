/* Gemeinsame Bausteine der Oberfläche (nur Browser): Icons, Foto, Info-Punkte, Merken-Zähler. */
(function () {
  "use strict";

  var Fmt = window.ActivityFormat;

  var SVG_ANFANG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var HERZ_PFAD = '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/></svg>';
  var ICONS = {
    dauer: SVG_ANFANG + '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    personen: SVG_ANFANG +
      '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/>' +
      '<path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M17.5 14.4c2.4.7 4 2.6 4 5.6"/></svg>',
    kosten: SVG_ANFANG +
      '<circle cx="12" cy="12" r="9"/><path d="M15.5 9A4 4 0 0 0 9 10.5v3A4 4 0 0 0 15.5 15M7 11h6M7 13h6"/></svg>',
    herz: SVG_ANFANG + HERZ_PFAD,
    herzVoll: SVG_ANFANG.replace('fill="none"', 'fill="currentColor"') + HERZ_PFAD,
    teilen: SVG_ANFANG + '<path d="M21 3L10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/></svg>'
  };

  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function infoPunkt(icon, text) {
    var li = el("li", "info");
    li.insertAdjacentHTML("beforeend", icon);
    li.appendChild(el("span", null, text));
    return li;
  }

  function infoListe(a) {
    var infos = el("ul", "infos");
    infos.appendChild(infoPunkt(ICONS.dauer, Fmt.formatDauer(a.dauerMin)));
    infos.appendChild(infoPunkt(ICONS.personen, Fmt.formatPersonen(a.personenMin, a.personenMax)));
    infos.appendChild(infoPunkt(ICONS.kosten, Fmt.formatKosten(a.kosten)));
    return infos;
  }

  function tagListe(a) {
    if (!a.kategorien.length) return null;
    var tags = el("ul", "tags");
    a.kategorien.forEach(function (k) {
      tags.appendChild(el("li", "tag", Fmt.KATEGORIE_NAMEN[k] || k));
    });
    return tags;
  }

  /** Kleines Etikett "Von der Community" (mit Anzeigename, falls angegeben); null bei normalen Aktivitäten. */
  function communityEtikett(a) {
    if (!a.community) return null;
    return el("p", "community-etikett", a.anzeigename ? "Von der Community: " + a.anzeigename : "Von der Community");
  }

  /** Foto der Aktivität; ohne Bild oder bei Ladefehler erscheint ein Emoji. */
  function baueFoto(a) {
    var foto = el("div", "foto");
    var emoji = Fmt.emojiFuer(a);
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

  /** Zeigt die Anzahl der Favoriten in der Navigation (Element mit data-fav-count). */
  function zeigeFavoritenZahl(anzahl) {
    var e = document.querySelector("[data-fav-count]");
    if (!e) return;
    e.hidden = anzahl === 0;
    e.textContent = String(anzahl);
    var sr = document.querySelector("[data-fav-count-sr]");
    if (sr) sr.textContent = anzahl === 0 ? "" : " (" + anzahl + (anzahl === 1 ? " gemerkt)" : " gemerkt)");
  }

  window.ActivityUi = {
    ICONS: ICONS,
    el: el,
    infoListe: infoListe,
    tagListe: tagListe,
    communityEtikett: communityEtikett,
    baueFoto: baueFoto,
    zeigeFavoritenZahl: zeigeFavoritenZahl
  };
})();
