/* Datenschutzseite: zeigt nur den Zähler der Favoriten in der Navigation. */
(function () {
  "use strict";
  var favoriten = window.ActivityFavs.create(window.ActivityFavs.browserSpeicher());
  window.ActivityUi.zeigeFavoritenZahl(favoriten.count());
})();
