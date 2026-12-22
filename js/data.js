/* Beispiel-Aktivitäten für den ersten Entwurf (später durch eine Datenbank ersetzt).
 * Felder: id, titel, beschreibung, tageszeiten[], personenMin, personenMax,
 *         kosten (in € pro Person, 0 = kostenlos), ort ("zuhause" | "draussen" | "stadt"),
 *         dauerMin (Minuten),
 *         kategorien[] ("cozy" | "partytime" | "social" | "sporty" | "creative" | "foodie"; darf leer sein),
 *         jahreszeiten[] (optional: "fruehling" | "sommer" | "herbst" | "winter"; fehlt die Angabe, gilt die Aktivität ganzjährig),
 *         emoji (optional, passendes Emoji für das Polaroid, wenn kein Foto vorhanden ist),
 *         bild (optional, Pfad zu einem Foto in images/; ohne Bild erscheint ein Emoji auf dem Polaroid). */
(function (root) {
  "use strict";

  var ACTIVITIES = [
    {
      id: "a01", emoji: "🍿", bild: "images/a01.jpg", titel: "Filmabend mit selbstgemachtem Popcorn",
      beschreibung: "Such einen Lieblingsfilm aus, mach Popcorn in der Pfanne und kuschel dich mit Decken aufs Sofa. Wer mag, bekommt noch eine Extraportion Zimtzucker.",
      tageszeiten: ["abends", "nachts"], personenMin: 1, personenMax: 6, kosten: 5, ort: "zuhause", dauerMin: 150, kategorien: ["cozy"]
    },
    {
      id: "a02", emoji: "🍽️", titel: "Dreigängemenü zusammen kochen",
      beschreibung: "Sucht euch Vorspeise, Hauptgang und Dessert aus und kocht alles gemeinsam. Deckt den Tisch schön ein, als wärt ihr im Restaurant.",
      tageszeiten: ["abends"], personenMin: 2, personenMax: 4, kosten: 15, ort: "zuhause", dauerMin: 180, kategorien: ["foodie", "social"]
    },
    {
      id: "a03", emoji: "🎲", titel: "Brettspielabend",
      beschreibung: "Holt die alten Klassiker aus dem Schrank oder probiert ein neues Spiel aus. Snacks und eine Runde Revanche gehören dazu.",
      tageszeiten: ["abends"], personenMin: 2, personenMax: 6, kosten: 0, ort: "zuhause", dauerMin: 120, kategorien: ["social", "cozy"]
    },
    {
      id: "a04", emoji: "🧩", titel: "Puzzle-Abend mit Tee",
      beschreibung: "Ein großes Puzzle, eine Kanne Tee und gute Musik. Perfekt, um runterzukommen und nebenbei zu quatschen.",
      tageszeiten: ["nachmittags", "abends"], personenMin: 1, personenMax: 3, kosten: 0, ort: "zuhause", dauerMin: 120, kategorien: ["cozy"]
    },
    {
      id: "a05", emoji: "🍕", bild: "images/a05.jpg", titel: "Pizza von Grund auf backen",
      beschreibung: "Teig kneten, Sauce anrühren, belegen, was der Kühlschrank hergibt. Jede*r macht die eigene Pizza.",
      tageszeiten: ["abends"], personenMin: 2, personenMax: 4, kosten: 8, ort: "zuhause", dauerMin: 120, kategorien: ["foodie", "social"]
    },
    {
      id: "a06", emoji: "🪩", titel: "Wohnzimmer-Disco",
      beschreibung: "Möbel zur Seite schieben, Playlist anmachen, Licht dimmen. Wer sich nicht traut zu tanzen, bekommt einen Tanzbefehl.",
      tageszeiten: ["abends", "nachts"], personenMin: 3, personenMax: 10, kosten: 0, ort: "zuhause", dauerMin: 90, kategorien: ["partytime", "social"]
    },
    {
      id: "a07", emoji: "🎤", titel: "Karaoke-Abend",
      beschreibung: "Mit einer Karaoke-Playlist vom Streaming-Dienst und einer Haarbürste als Mikrofon wird das Wohnzimmer zur Bühne.",
      tageszeiten: ["abends", "nachts"], personenMin: 3, personenMax: 8, kosten: 0, ort: "zuhause", dauerMin: 120, kategorien: ["partytime", "social"]
    },
    {
      id: "a08", emoji: "🕯️", titel: "Tiefgründige Fragen bei Kerzenschein",
      beschreibung: "Zündet Kerzen an, macht euch einen Kakao und stellt euch gegenseitig Fragen, die ihr sonst nie stellt. Ihr lernt euch neu kennen.",
      tageszeiten: ["abends"], personenMin: 2, personenMax: 2, kosten: 3, ort: "zuhause", dauerMin: 60, kategorien: ["cozy", "social"]
    },
    {
      id: "a09", emoji: "🧘", bild: "images/a09.jpg", titel: "Yoga-Session mit Online-Video",
      beschreibung: "Matte ausrollen, ein kostenloses Yoga-Video starten und den Tag entspannt beginnen.",
      tageszeiten: ["morgens"], personenMin: 1, personenMax: 2, kosten: 0, ort: "zuhause", dauerMin: 45, kategorien: ["sporty"]
    },
    {
      id: "a10", emoji: "📓", titel: "Bullet Journal gestalten",
      beschreibung: "Ein Notizbuch, bunte Stifte und viel Zeit: Gestalte Wochenübersicht, Lieblingslieder-Liste oder Reisewünsche.",
      tageszeiten: ["nachmittags", "abends"], personenMin: 1, personenMax: 1, kosten: 10, ort: "zuhause", dauerMin: 90, kategorien: ["creative", "cozy"]
    },
    {
      id: "a11", emoji: "🌅", titel: "Spaziergang bei Sonnenaufgang",
      beschreibung: "Früh aufstehen, Thermoskanne mit Kaffee einpacken und dem Himmel beim Aufwachen zusehen.",
      tageszeiten: ["morgens"], personenMin: 1, personenMax: 4, kosten: 0, ort: "draussen", dauerMin: 60, kategorien: ["cozy"]
    },
    {
      id: "a12", jahreszeiten: ["fruehling", "sommer"], emoji: "🧺", bild: "images/a12.jpg", titel: "Picknick im Park",
      beschreibung: "Decke, Snacks und Getränke einpacken und einen sonnigen Platz suchen. Ein Ball oder Kartenspiel darf mit.",
      tageszeiten: ["nachmittags"], personenMin: 2, personenMax: 6, kosten: 12, ort: "draussen", dauerMin: 150, kategorien: ["social", "cozy", "foodie"]
    },
    {
      id: "a13", jahreszeiten: ["fruehling", "sommer", "herbst"], emoji: "🚴", bild: "images/a13.jpg", titel: "Fahrradtour ins Umland",
      beschreibung: "Such dir eine Route in die Umgebung, nimm Proviant mit und halte an, wo es schön ist.",
      tageszeiten: ["nachmittags"], personenMin: 1, personenMax: 6, kosten: 0, ort: "draussen", dauerMin: 240, kategorien: ["sporty", "social"]
    },
    {
      id: "a14", emoji: "🌌", bild: "images/a14.jpg", titel: "Sterne gucken",
      beschreibung: "Fahr oder lauf an einen Ort mit wenig Licht, nimm eine Decke mit und such Sternbilder. Eine Sternkarten-App hilft dabei.",
      tageszeiten: ["abends", "nachts"], personenMin: 1, personenMax: 4, kosten: 0, ort: "draussen", dauerMin: 90, kategorien: ["cozy"]
    },
    {
      id: "a15", jahreszeiten: ["fruehling", "sommer", "herbst"], emoji: "🛍️", titel: "Flohmarkt-Bummel",
      beschreibung: "Stöbern, feilschen, Schätze finden. Setzt euch vorher ein Limit und seht, was ihr dafür bekommt.",
      tageszeiten: ["morgens"], personenMin: 1, personenMax: 4, kosten: 10, ort: "stadt", dauerMin: 120, kategorien: ["social"]
    },
    {
      id: "a16", emoji: "☕", bild: "images/a16.jpg", titel: "Café-Hopping",
      beschreibung: "Besucht an einem Nachmittag zwei oder drei Cafés, die ihr noch nicht kennt, und probiert jeweils ein Stück Kuchen.",
      tageszeiten: ["nachmittags"], personenMin: 2, personenMax: 4, kosten: 15, ort: "stadt", dauerMin: 180, kategorien: ["foodie", "social", "cozy"]
    },
    {
      id: "a17", emoji: "🎳", bild: "images/a17.jpg", titel: "Bowling-Abend",
      beschreibung: "Schuhe leihen, Kugel aussuchen und um die meisten Strikes kämpfen. Die Verlierer*innen holen die nächste Runde Getränke.",
      tageszeiten: ["abends"], personenMin: 2, personenMax: 8, kosten: 15, ort: "stadt", dauerMin: 120, kategorien: ["social", "partytime"]
    },
    {
      id: "a18", jahreszeiten: ["fruehling", "sommer", "herbst"], emoji: "⛳", titel: "Minigolf spielen",
      beschreibung: "Auf der Bahn mit Windmühle und Loopings wird jeder zum Profi, zumindest fast. Wer verliert, gibt ein Eis aus.",
      tageszeiten: ["nachmittags", "abends"], personenMin: 2, personenMax: 6, kosten: 10, ort: "stadt", dauerMin: 90, kategorien: ["social", "sporty"]
    },
    {
      id: "a19", emoji: "🎙️", titel: "Open-Mic-Abend besuchen",
      beschreibung: "Viele Bars und Cafés haben offene Bühnen. Hört zu, klatscht mit, oder traut euch selbst auf die Bühne.",
      tageszeiten: ["abends"], personenMin: 1, personenMax: 6, kosten: 5, ort: "stadt", dauerMin: 150, kategorien: ["social", "creative"]
    },
    {
      id: "a20", emoji: "🖼️", titel: "Museumsbesuch",
      beschreibung: "Such dir eine Ausstellung aus, die dich überrascht. Viele Museen haben günstige Tickets für Studierende oder freien Eintritt an bestimmten Tagen.",
      tageszeiten: ["nachmittags"], personenMin: 1, personenMax: 4, kosten: 8, ort: "stadt", dauerMin: 120, kategorien: ["cozy", "creative"]
    },
    {
      id: "a21", emoji: "🎉", titel: "WG-Party mit Motto",
      beschreibung: "Such ein Motto aus, schickt Einladungen, baut eine Bar mit alkoholfreien und anderen Drinks auf und sorgt für die richtige Musik.",
      tageszeiten: ["abends", "nachts"], personenMin: 6, personenMax: 20, kosten: 8, ort: "zuhause", dauerMin: 300, kategorien: ["partytime", "social"]
    },
    {
      id: "a22", emoji: "🕺", titel: "Club-Nacht",
      beschreibung: "Zieht euch hübsch an, trefft euch vorher auf ein Getränk und tanzt bis die Füße wehtun.",
      tageszeiten: ["nachts"], personenMin: 2, personenMax: 10, kosten: 25, ort: "stadt", dauerMin: 300, kategorien: ["partytime", "social"]
    },
    {
      id: "a23", jahreszeiten: ["fruehling", "sommer"], emoji: "🏖️", titel: "Tagesausflug an den See",
      beschreibung: "Badesachen, Sonnencreme und Proviant einpacken und den ganzen Tag am Wasser verbringen.",
      tageszeiten: ["morgens", "nachmittags"], personenMin: 2, personenMax: 8, kosten: 20, ort: "draussen", dauerMin: 480, kategorien: ["social", "sporty"]
    },
    {
      id: "a24", jahreszeiten: ["fruehling", "sommer", "herbst"], emoji: "🥾", bild: "images/a24.jpg", titel: "Wanderung mit Gipfelbrotzeit",
      beschreibung: "Such einen Rundweg in deiner Nähe, pack Brote und Obst ein und genieße oben die Aussicht.",
      tageszeiten: ["morgens"], personenMin: 1, personenMax: 6, kosten: 5, ort: "draussen", dauerMin: 360, kategorien: ["sporty", "social"]
    },
    {
      id: "a25", emoji: "📸", titel: "Foto-Stadtrallye",
      beschreibung: "Schreibt eine Liste mit Fotoaufgaben (rote Tür, Straßenkunst, ein Tier) und teilt euch in Teams auf. Wer zuerst alles hat, gewinnt.",
      tageszeiten: ["nachmittags"], personenMin: 3, personenMax: 8, kosten: 0, ort: "stadt", dauerMin: 150, kategorien: ["social", "creative"]
    },
    {
      id: "a26", jahreszeiten: ["fruehling", "sommer"], emoji: "📖", titel: "Lesen im Park",
      beschreibung: "Such dir einen schattigen Platz, nimm ein Buch mit und lass die Zeit vergehen.",
      tageszeiten: ["nachmittags"], personenMin: 1, personenMax: 1, kosten: 0, ort: "draussen", dauerMin: 90, kategorien: ["cozy"]
    },
    {
      id: "a27", emoji: "🥐", bild: "images/a27.jpg", titel: "Zimtschnecken backen",
      beschreibung: "Hefeteig ausrollen, mit Zimt und Zucker bestreichen, aufrollen und backen. Der Duft in der Wohnung ist inklusive.",
      tageszeiten: ["morgens", "nachmittags"], personenMin: 1, personenMax: 4, kosten: 8, ort: "zuhause", dauerMin: 120, kategorien: ["foodie", "cozy"]
    },
    {
      id: "a28", emoji: "🎮", titel: "Videospiel-Turnier",
      beschreibung: "Legt ein Spiel fest, bei dem alle mitspielen können, und spielt ein Turnier mit Tabelle und Pokal aus Alufolie.",
      tageszeiten: ["abends", "nachts"], personenMin: 2, personenMax: 6, kosten: 0, ort: "zuhause", dauerMin: 150, kategorien: ["social"]
    },
    {
      id: "a29", emoji: "🥞", titel: "Brunch mit Freund*innen",
      beschreibung: "Jede*r bringt etwas mit: Brötchen, Rührei, Obstsalat oder Pancakes. Ein langes Frühstück mit viel Zeit zum Reden.",
      tageszeiten: ["morgens"], personenMin: 2, personenMax: 6, kosten: 15, ort: "zuhause", dauerMin: 120, kategorien: ["foodie", "social", "cozy"]
    },
    {
      id: "a30", emoji: "📺", titel: "Serienmarathon im Schlafanzug",
      beschreibung: "Such dir eine Serie aus, bestell oder koch etwas Leckeres und verlasse das Sofa nur für Snacks. Ein ganzer Tag Nichtstun ist auch Erholung.",
      tageszeiten: ["nachmittags", "abends", "nachts"], personenMin: 1, personenMax: 4, kosten: 0, ort: "zuhause", dauerMin: 420, kategorien: ["cozy"]
    },
    {
      id: "a31", emoji: "♨️", titel: "Therme oder Schwimmbad",
      beschreibung: "Schwimmen, in der Sauna schwitzen und im Warmbecken entspannen. Ein Nachmittag Wellness für den kleinen Geldbeutel.",
      tageszeiten: ["nachmittags"], personenMin: 1, personenMax: 4, kosten: 18, ort: "stadt", dauerMin: 240, kategorien: ["cozy", "sporty"]
    },
    {
      id: "a32", emoji: "🎨", bild: "images/a32.jpg", titel: "Leinwand bemalen",
      beschreibung: "Besorgt Leinwände und Acrylfarben, legt Musik auf und malt, was euch einfällt. Am Ende gibt es eine kleine Vernissage.",
      tageszeiten: ["abends"], personenMin: 2, personenMax: 6, kosten: 15, ort: "zuhause", dauerMin: 120, kategorien: ["creative", "social", "cozy"]
    },
    {
      id: "a33", emoji: "✉️", titel: "Brief an dein zukünftiges Ich",
      beschreibung: "Schreib auf, was dich gerade beschäftigt, was du dir wünschst und was du dir vornimmst. Versiegle den Brief und öffne ihn in einem Jahr.",
      tageszeiten: ["abends"], personenMin: 1, personenMax: 1, kosten: 0, ort: "zuhause", dauerMin: 30, kategorien: ["creative", "cozy"]
    },
    {
      id: "a34", emoji: "❓", titel: "Quiz-Abend per Videocall",
      beschreibung: "Einer stellt die Fragen, alle anderen raten in Teams. Mit Videocall funktioniert das auch, wenn ihr nicht an einem Ort seid.",
      tageszeiten: ["abends"], personenMin: 3, personenMax: 8, kosten: 0, ort: "zuhause", dauerMin: 90, kategorien: ["social"]
    },
    {
      id: "a35", emoji: "🍝", bild: "images/a35.jpg", titel: "Pasta selbst machen",
      beschreibung: "Mehl, Wasser und ein bisschen Geduld. Knetet euren eigenen Nudelteig und macht daraus frische Tagliatelle mit eurer Lieblingssoße.",
      tageszeiten: ["abends"], personenMin: 2, personenMax: 4, kosten: 8, ort: "zuhause", dauerMin: 90, kategorien: ["cozy", "foodie"]
    },
    {
      id: "a36", emoji: "🏃", titel: "Laufrunde durch den Park",
      beschreibung: "Schuhe an, Musik auf die Ohren und los. Ob gemütlich oder mit Tempo: Hauptsache, du bist an der frischen Luft.",
      tageszeiten: ["morgens", "abends"], personenMin: 1, personenMax: 2, kosten: 0, ort: "draussen", dauerMin: 45, kategorien: ["sporty"]
    },
    {
      id: "a37", emoji: "🧗", bild: "images/a37.jpg", titel: "Bouldern gehen",
      beschreibung: "In der Boulderhalle Routen knacken, sich gegenseitig anfeuern und zwischendurch Kaffee trinken. Schuhe gibt es zum Leihen.",
      tageszeiten: ["nachmittags", "abends"], personenMin: 1, personenMax: 4, kosten: 12, ort: "stadt", dauerMin: 120, kategorien: ["sporty", "social"]
    },
    {
      id: "a38", emoji: "🏺", titel: "Töpfern ausprobieren",
      beschreibung: "Viele Studios bieten Schnupperkurse an. Du drehst deine erste Schale oder Tasse und holst sie nach dem Brennen ab.",
      tageszeiten: ["nachmittags", "abends"], personenMin: 1, personenMax: 4, kosten: 25, ort: "stadt", dauerMin: 150, kategorien: ["creative", "social"]
    },
    {
      id: "a39", emoji: "🌮", titel: "Street-Food-Tour",
      beschreibung: "Probiert euch quer durch Imbisse, Märkte und Foodtrucks. Jede*r sucht einen Stopp aus, und am Ende wird abgestimmt.",
      tageszeiten: ["abends"], personenMin: 2, personenMax: 6, kosten: 15, ort: "stadt", dauerMin: 150, kategorien: ["foodie", "social"]
    },
    {
      id: "a40", jahreszeiten: ["fruehling", "sommer", "herbst"], emoji: "🥏", titel: "Frisbee im Park",
      beschreibung: "Scheibe einpacken, Wiese suchen, Teams bilden. Mit einem Picknick danach wird daraus ein richtiger Nachmittag.",
      tageszeiten: ["nachmittags"], personenMin: 2, personenMax: 8, kosten: 0, ort: "draussen", dauerMin: 90, kategorien: ["sporty", "social"]
    },
    {
      id: "a41", jahreszeiten: ["fruehling", "sommer"], emoji: "🍦", titel: "Eis essen gehen",
      beschreibung: "Such dir die Eisdiele mit den verrücktesten Sorten und probiert euch durch. Danach ein kurzer Bummel mit der Waffel in der Hand.",
      tageszeiten: ["nachmittags"], personenMin: 1, personenMax: 6, kosten: 4, ort: "stadt", dauerMin: 45, kategorien: ["foodie", "social"]
    },
    {
      id: "a42", emoji: "🍫", titel: "Mitternachtssnack im Schlafanzug",
      beschreibung: "Kurz vor dem Schlafengehen noch eine Kleinigkeit zaubern: Schoko-Toast, Nudeln mit Butter oder Pfannkuchen. Zum Abschluss des Tages.",
      tageszeiten: ["nachts"], personenMin: 1, personenMax: 4, kosten: 3, ort: "zuhause", dauerMin: 30, kategorien: ["cozy", "foodie"]
    },
    {
      id: "a43", jahreszeiten: ["fruehling", "sommer", "herbst"], emoji: "☕", titel: "Kaffee to go am Fluss",
      beschreibung: "Einen Kaffee oder Tee mitnehmen, eine Bank am Wasser suchen und einfach nur quatschen oder den Booten zusehen.",
      tageszeiten: ["morgens", "nachmittags"], personenMin: 1, personenMax: 2, kosten: 4, ort: "stadt", dauerMin: 40, kategorien: ["cozy", "social"]
    },
    {
      id: "a44", emoji: "🌙", titel: "Nachtspaziergang mit Lieblingsmusik",
      beschreibung: "Kopfhörer auf, Lieblingsplaylist an und durch die ruhige Nachbarschaft laufen. Perfekt zum Abschalten.",
      tageszeiten: ["nachts"], personenMin: 1, personenMax: 2, kosten: 0, ort: "draussen", dauerMin: 45, kategorien: ["cozy"]
    },
    {
      id: "a45", emoji: "🐺", titel: "Werwolf spielen",
      beschreibung: "Eine schnelle Runde Werwolf braucht nur Zettel oder Karten und eine Person, die erzählt. Je mehr mitspielen, desto lustiger.",
      tageszeiten: ["abends"], personenMin: 6, personenMax: 12, kosten: 0, ort: "zuhause", dauerMin: 45, kategorien: ["social"]
    },
    {
      id: "a46", emoji: "🚆", titel: "Tagesausflug in die nächste Großstadt",
      beschreibung: "Mit dem Regionalticket einfach losfahren, ein Viertel erkunden, essen gehen und am Abend müde zurückkommen.",
      tageszeiten: ["morgens", "nachmittags"], personenMin: 1, personenMax: 6, kosten: 30, ort: "stadt", dauerMin: 480, kategorien: ["social", "foodie"]
    },
    {
      id: "a47", emoji: "🖼️", titel: "Ganzer Tag im Museumsviertel",
      beschreibung: "Mehrere Ausstellungen an einem Tag, zwischendurch ein Café. Such dir ein bis zwei Häuser aus, mehr braucht es nicht.",
      tageszeiten: ["morgens", "nachmittags"], personenMin: 1, personenMax: 4, kosten: 15, ort: "stadt", dauerMin: 420, kategorien: ["creative", "cozy"]
    },
    {
      id: "a48", emoji: "🎧", titel: "Silent Disco zuhause",
      beschreibung: "Alle bekommen Kopfhörer, aber jede Person wählt ihre eigene Musik. Wer tanzt, sieht von außen ziemlich witzig aus.",
      tageszeiten: ["abends", "nachts"], personenMin: 6, personenMax: 20, kosten: 0, ort: "zuhause", dauerMin: 90, kategorien: ["partytime", "social"]
    },
    {
      id: "a49", emoji: "💃", titel: "Tanzkurs-Probestunde",
      beschreibung: "Salsa, Swing oder Latin: Viele Tanzschulen bieten günstige Schnupperstunden an. Man braucht keine Vorkenntnisse.",
      tageszeiten: ["abends"], personenMin: 2, personenMax: 10, kosten: 12, ort: "stadt", dauerMin: 90, kategorien: ["partytime", "social"]
    },
    {
      id: "a50", emoji: "🍹", titel: "Mocktail-Abend",
      beschreibung: "Ihr mixt alkoholfreie Cocktails mit Früchten, Minze und Sirup und bewertet gegenseitig die Kreationen.",
      tageszeiten: ["abends", "nachts"], personenMin: 3, personenMax: 8, kosten: 12, ort: "zuhause", dauerMin: 120, kategorien: ["partytime", "foodie"]
    },
    {
      id: "a51", emoji: "📿", titel: "Freundschaftsarmbänder knüpfen",
      beschreibung: "Garn in Lieblingsfarben, ein Muster aus dem Internet und etwas Geduld. Die Ergebnisse könnt ihr tauschen oder verschenken.",
      tageszeiten: ["nachmittags", "abends"], personenMin: 1, personenMax: 4, kosten: 5, ort: "zuhause", dauerMin: 60, kategorien: ["creative", "cozy"]
    },
    {
      id: "a52", emoji: "✏️", titel: "Porträtabend",
      beschreibung: "Ihr zeichnet euch gegenseitig, ohne aufs Papier zu schauen. Die schiefsten Bilder bekommen einen Ehrenplatz am Kühlschrank.",
      tageszeiten: ["abends"], personenMin: 2, personenMax: 6, kosten: 0, ort: "zuhause", dauerMin: 90, kategorien: ["creative", "social"]
    },
    {
      id: "a53", jahreszeiten: ["fruehling", "sommer", "herbst"], emoji: "🖍️", titel: "Stadtspaziergang mit Skizzenbuch",
      beschreibung: "Mit Block und Stift losgehen und alles zeichnen, was dir auffällt: ein Café, eine Brücke, ein Fahrrad. Perfekt sind kleine Skizzen.",
      tageszeiten: ["nachmittags"], personenMin: 1, personenMax: 3, kosten: 3, ort: "stadt", dauerMin: 120, kategorien: ["creative"]
    },
    {
      id: "a54", emoji: "🎶", titel: "Playlist für den nächsten Roadtrip bauen",
      beschreibung: "Sammelt Lieblingslieder und sortiert sie. Wer sich traut, schreibt dazu noch eine Playlist-Beschreibung.",
      tageszeiten: ["nachmittags", "abends"], personenMin: 1, personenMax: 4, kosten: 0, ort: "zuhause", dauerMin: 45, kategorien: ["creative", "cozy"]
    },
    {
      id: "a55", jahreszeiten: ["sommer"], emoji: "🏄", titel: "Stand-up-Paddling ausprobieren",
      beschreibung: "Ein Brett ausleihen und auf dem See balancieren. Landet jemand im Wasser, gibt es garantiert Gelächter.",
      tageszeiten: ["nachmittags"], personenMin: 1, personenMax: 4, kosten: 20, ort: "draussen", dauerMin: 150, kategorien: ["sporty", "social"]
    },
    {
      id: "a56", jahreszeiten: ["fruehling", "sommer"], emoji: "🏸", titel: "Federball oder Spikeball im Park",
      beschreibung: "Netz oder Ball einpacken und auf die Wiese. Zwei bis vier Personen reichen schon für ein kleines Turnier.",
      tageszeiten: ["nachmittags"], personenMin: 2, personenMax: 4, kosten: 0, ort: "draussen", dauerMin: 60, kategorien: ["sporty", "social"]
    },
    {
      id: "a57", emoji: "🥕", titel: "Wochenmarkt-Besuch mit Frühstück",
      beschreibung: "Frisches Obst, Brot und Käse einkaufen und direkt dort probieren. Was übrig bleibt, wird später zum Picknick.",
      tageszeiten: ["morgens"], personenMin: 1, personenMax: 4, kosten: 10, ort: "stadt", dauerMin: 90, kategorien: ["foodie", "cozy"]
    },
    {
      id: "a58", emoji: "🥣", titel: "Smoothie-Bowl-Wettbewerb",
      beschreibung: "Jede Person baut aus Früchten, Joghurt und Toppings ihre schönste Bowl. Die Jury isst am Ende alles auf.",
      tageszeiten: ["morgens"], personenMin: 2, personenMax: 6, kosten: 8, ort: "zuhause", dauerMin: 45, kategorien: ["foodie", "creative"]
    },
    {
      id: "a59", emoji: "🔥", titel: "Lagerfeuer mit Stockbrot",
      beschreibung: "Ein Feuerplatz oder eine Feuerschale, Stockbrotteig und Marshmallows. Dazu Gitarre, Playlist oder einfach gute Gespräche.",
      tageszeiten: ["abends", "nachts"], personenMin: 3, personenMax: 10, kosten: 5, ort: "draussen", dauerMin: 150, kategorien: ["cozy", "social"]
    },
    {
      id: "a60", jahreszeiten: ["fruehling", "sommer"], emoji: "🍖", titel: "Gemeinsames Grillen im Park",
      beschreibung: "Jede Person bringt etwas zum Grillen und eine Beilage mit. Wer keinen Grill hat, nimmt einen Einweggrill.",
      tageszeiten: ["nachmittags", "abends"], personenMin: 6, personenMax: 15, kosten: 10, ort: "draussen", dauerMin: 240, kategorien: ["foodie", "social"]
    },
    {
      id: "a61", emoji: "⛸️", jahreszeiten: ["herbst", "winter"], titel: "Eislaufen gehen",
      beschreibung: "Schlittschuhe leihen, auf der Eisbahn ein paar Runden drehen und danach etwas Warmes trinken. Wer wackelt, hält sich an der Bande fest.",
      tageszeiten: ["nachmittags", "abends"], personenMin: 1, personenMax: 8, kosten: 8, ort: "stadt", dauerMin: 90, kategorien: ["sporty", "social"]
    },
    {
      id: "a62", emoji: "🧣", jahreszeiten: ["herbst", "winter"], titel: "Winterspaziergang mit Thermoskanne",
      beschreibung: "Dick einpacken, heißen Tee oder Kakao in die Thermoskanne füllen und eine Runde durch Wald oder Park laufen. Zwischendurch gibt es eine Pause auf der Bank.",
      tageszeiten: ["nachmittags"], personenMin: 1, personenMax: 4, kosten: 3, ort: "draussen", dauerMin: 90, kategorien: ["cozy"]
    },
    {
      id: "a63", emoji: "🎄", jahreszeiten: ["herbst", "winter"], titel: "Heiße Schokolade und Lichterbummel",
      beschreibung: "Durch die Innenstadt schlendern, Lichter und Schaufenster ansehen und irgendwo eine heiße Schokolade holen. Am schönsten geht das, wenn es früh dunkel wird.",
      tageszeiten: ["abends"], personenMin: 2, personenMax: 8, kosten: 10, ort: "stadt", dauerMin: 120, kategorien: ["cozy", "social"]
    },
    {
      id: "a64", emoji: "🛷", jahreszeiten: ["winter"], titel: "Schneespaß mit Schlitten und Schneeball",
      beschreibung: "Wenn Schnee liegt, geht es mit Schlitten, Untertassen oder nur mit Handschuhen auf einen Hügel. Danach bauen alle zusammen einen Schneemann.",
      tageszeiten: ["nachmittags"], personenMin: 2, personenMax: 10, kosten: 0, ort: "draussen", dauerMin: 120, kategorien: ["sporty", "social"]
    },
    {
      id: "a65", emoji: "🏔️", jahreszeiten: ["herbst", "winter"], titel: "Winterwanderung mit Einkehr",
      beschreibung: "Warm anziehen, eine schöne Strecke raussuchen und unterwegs in einer Hütte oder einem Gasthof etwas Warmes essen. Danach schmeckt alles doppelt gut.",
      tageszeiten: ["morgens", "nachmittags"], personenMin: 1, personenMax: 6, kosten: 0, ort: "draussen", dauerMin: 240, kategorien: ["sporty", "cozy"]
    },
    {
      id: "a66", emoji: "🌲", jahreszeiten: ["herbst", "winter"], titel: "Tagesausflug ins Mittelgebirge",
      beschreibung: "Mit Zug oder Auto raus aus der Stadt, wandern, die Aussicht genießen und am Abend müde zurückfahren. Packt Thermoskanne und Brote ein.",
      tageszeiten: ["morgens"], personenMin: 2, personenMax: 6, kosten: 20, ort: "draussen", dauerMin: 480, kategorien: ["sporty", "social"]
    },
    {
      id: "a67", emoji: "🍵", jahreszeiten: ["herbst", "winter"], titel: "Heiße Schokolade oder Tee to go",
      beschreibung: "Einen Becher holen, die Hände wärmen und ein Stück durch die Stadt laufen. Kurz, günstig und überraschend gemütlich.",
      tageszeiten: ["nachmittags", "abends"], personenMin: 1, personenMax: 3, kosten: 3, ort: "stadt", dauerMin: 30, kategorien: ["cozy"]
    }
  ];

  if (typeof module === "object" && module.exports) {
    module.exports = ACTIVITIES;
  } else {
    root.ACTIVITIES = ACTIVITIES;
  }
})(typeof self !== "undefined" ? self : this);
