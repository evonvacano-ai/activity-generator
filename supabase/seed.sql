-- Beispieldaten, erzeugt aus js/data.js (nach schema.sql ausführen)
insert into public.activities
  (id, titel, beschreibung, tageszeiten, personen_min, personen_max, kosten, ort, dauer_min, kategorien, bild, emoji, jahreszeiten)
values
  ('a01', 'Filmabend mit selbstgemachtem Popcorn',
    'Such einen Lieblingsfilm aus, mach Popcorn in der Pfanne und kuschel '
    'dich mit Decken aufs Sofa. Wer mag, bekommt noch eine Extraportion '
    'Zimtzucker.',
    array['abends','nachts']::text[], 1, 6, 5, 'zuhause', 150,
    array['cozy']::text[], 'images/a01.jpg', '🍿', array['fruehling','sommer','herbst','winter']::text[]),
  ('a02', 'Dreigängemenü zusammen kochen',
    'Sucht euch Vorspeise, Hauptgang und Dessert aus und kocht alles '
    'gemeinsam. Deckt den Tisch schön ein, als wärt ihr im Restaurant.',
    array['abends']::text[], 2, 4, 15, 'zuhause', 180,
    array['foodie','social']::text[], null, '🍽️', array['fruehling','sommer','herbst','winter']::text[]),
  ('a03', 'Brettspielabend',
    'Holt die alten Klassiker aus dem Schrank oder probiert ein neues Spiel '
    'aus. Snacks und eine Runde Revanche gehören dazu.',
    array['abends']::text[], 2, 6, 0, 'zuhause', 120,
    array['social','cozy']::text[], null, '🎲', array['fruehling','sommer','herbst','winter']::text[]),
  ('a04', 'Puzzle-Abend mit Tee',
    'Ein großes Puzzle, eine Kanne Tee und gute Musik. Perfekt, um '
    'runterzukommen und nebenbei zu quatschen.',
    array['nachmittags','abends']::text[], 1, 3, 0, 'zuhause', 120,
    array['cozy']::text[], null, '🧩', array['fruehling','sommer','herbst','winter']::text[]),
  ('a05', 'Pizza von Grund auf backen',
    'Teig kneten, Sauce anrühren, belegen, was der Kühlschrank hergibt. '
    'Jede*r macht die eigene Pizza.',
    array['abends']::text[], 2, 4, 8, 'zuhause', 120,
    array['foodie','social']::text[], 'images/a05.jpg', '🍕', array['fruehling','sommer','herbst','winter']::text[]),
  ('a06', 'Wohnzimmer-Disco',
    'Möbel zur Seite schieben, Playlist anmachen, Licht dimmen. Wer sich '
    'nicht traut zu tanzen, bekommt einen Tanzbefehl.',
    array['abends','nachts']::text[], 3, 10, 0, 'zuhause', 90,
    array['partytime','social']::text[], null, '🪩', array['fruehling','sommer','herbst','winter']::text[]),
  ('a07', 'Karaoke-Abend',
    'Mit einer Karaoke-Playlist vom Streaming-Dienst und einer Haarbürste '
    'als Mikrofon wird das Wohnzimmer zur Bühne.',
    array['abends','nachts']::text[], 3, 8, 0, 'zuhause', 120,
    array['partytime','social']::text[], null, '🎤', array['fruehling','sommer','herbst','winter']::text[]),
  ('a08', 'Tiefgründige Fragen bei Kerzenschein',
    'Zündet Kerzen an, macht euch einen Kakao und stellt euch gegenseitig '
    'Fragen, die ihr sonst nie stellt. Ihr lernt euch neu kennen.',
    array['abends']::text[], 2, 2, 3, 'zuhause', 60,
    array['cozy','social']::text[], null, '🕯️', array['fruehling','sommer','herbst','winter']::text[]),
  ('a09', 'Yoga-Session mit Online-Video',
    'Matte ausrollen, ein kostenloses Yoga-Video starten und den Tag '
    'entspannt beginnen.',
    array['morgens']::text[], 1, 2, 0, 'zuhause', 45,
    array['sporty']::text[], 'images/a09.jpg', '🧘', array['fruehling','sommer','herbst','winter']::text[]),
  ('a10', 'Bullet Journal gestalten',
    'Ein Notizbuch, bunte Stifte und viel Zeit: Gestalte Wochenübersicht, '
    'Lieblingslieder-Liste oder Reisewünsche.',
    array['nachmittags','abends']::text[], 1, 1, 10, 'zuhause', 90,
    array['creative','cozy']::text[], null, '📓', array['fruehling','sommer','herbst','winter']::text[]),
  ('a11', 'Spaziergang bei Sonnenaufgang',
    'Früh aufstehen, Thermoskanne mit Kaffee einpacken und dem Himmel beim '
    'Aufwachen zusehen.',
    array['morgens']::text[], 1, 4, 0, 'draussen', 60,
    array['cozy']::text[], null, '🌅', array['fruehling','sommer','herbst','winter']::text[]),
  ('a12', 'Picknick im Park',
    'Decke, Snacks und Getränke einpacken und einen sonnigen Platz suchen. '
    'Ein Ball oder Kartenspiel darf mit.',
    array['nachmittags']::text[], 2, 6, 12, 'draussen', 150,
    array['social','cozy','foodie']::text[], 'images/a12.jpg', '🧺', array['fruehling','sommer']::text[]),
  ('a13', 'Fahrradtour ins Umland',
    'Such dir eine Route in die Umgebung, nimm Proviant mit und halte an, '
    'wo es schön ist.',
    array['nachmittags']::text[], 1, 6, 0, 'draussen', 240,
    array['sporty','social']::text[], 'images/a13.jpg', '🚴', array['fruehling','sommer','herbst']::text[]),
  ('a14', 'Sterne gucken',
    'Fahr oder lauf an einen Ort mit wenig Licht, nimm eine Decke mit und '
    'such Sternbilder. Eine Sternkarten-App hilft dabei.',
    array['abends','nachts']::text[], 1, 4, 0, 'draussen', 90,
    array['cozy']::text[], 'images/a14.jpg', '🌌', array['fruehling','sommer','herbst','winter']::text[]),
  ('a15', 'Flohmarkt-Bummel',
    'Stöbern, feilschen, Schätze finden. Setzt euch vorher ein Limit und '
    'seht, was ihr dafür bekommt.',
    array['morgens']::text[], 1, 4, 10, 'stadt', 120,
    array['social']::text[], null, '🛍️', array['fruehling','sommer','herbst']::text[]),
  ('a16', 'Café-Hopping',
    'Besucht an einem Nachmittag zwei oder drei Cafés, die ihr noch nicht '
    'kennt, und probiert jeweils ein Stück Kuchen.',
    array['nachmittags']::text[], 2, 4, 15, 'stadt', 180,
    array['foodie','social','cozy']::text[], 'images/a16.jpg', '☕', array['fruehling','sommer','herbst','winter']::text[]),
  ('a17', 'Bowling-Abend',
    'Schuhe leihen, Kugel aussuchen und um die meisten Strikes kämpfen. Die '
    'Verlierer*innen holen die nächste Runde Getränke.',
    array['abends']::text[], 2, 8, 15, 'stadt', 120,
    array['social','partytime']::text[], 'images/a17.jpg', '🎳', array['fruehling','sommer','herbst','winter']::text[]),
  ('a18', 'Minigolf spielen',
    'Auf der Bahn mit Windmühle und Loopings wird jeder zum Profi, '
    'zumindest fast. Wer verliert, gibt ein Eis aus.',
    array['nachmittags','abends']::text[], 2, 6, 10, 'stadt', 90,
    array['social','sporty']::text[], null, '⛳', array['fruehling','sommer','herbst']::text[]),
  ('a19', 'Open-Mic-Abend besuchen',
    'Viele Bars und Cafés haben offene Bühnen. Hört zu, klatscht mit, oder '
    'traut euch selbst auf die Bühne.',
    array['abends']::text[], 1, 6, 5, 'stadt', 150,
    array['social','creative']::text[], null, '🎙️', array['fruehling','sommer','herbst','winter']::text[]),
  ('a20', 'Museumsbesuch',
    'Such dir eine Ausstellung aus, die dich überrascht. Viele Museen haben '
    'günstige Tickets für Studierende oder freien Eintritt an bestimmten '
    'Tagen.',
    array['nachmittags']::text[], 1, 4, 8, 'stadt', 120,
    array['cozy','creative']::text[], null, '🖼️', array['fruehling','sommer','herbst','winter']::text[]),
  ('a21', 'WG-Party mit Motto',
    'Such ein Motto aus, schickt Einladungen, baut eine Bar mit '
    'alkoholfreien und anderen Drinks auf und sorgt für die richtige Musik.',
    array['abends','nachts']::text[], 6, 20, 8, 'zuhause', 300,
    array['partytime','social']::text[], null, '🎉', array['fruehling','sommer','herbst','winter']::text[]),
  ('a22', 'Club-Nacht',
    'Zieht euch hübsch an, trefft euch vorher auf ein Getränk und tanzt bis '
    'die Füße wehtun.',
    array['nachts']::text[], 2, 10, 25, 'stadt', 300,
    array['partytime','social']::text[], null, '🕺', array['fruehling','sommer','herbst','winter']::text[]),
  ('a23', 'Tagesausflug an den See',
    'Badesachen, Sonnencreme und Proviant einpacken und den ganzen Tag am '
    'Wasser verbringen.',
    array['morgens','nachmittags']::text[], 2, 8, 20, 'draussen', 480,
    array['social','sporty']::text[], null, '🏖️', array['fruehling','sommer']::text[]),
  ('a24', 'Wanderung mit Gipfelbrotzeit',
    'Such einen Rundweg in deiner Nähe, pack Brote und Obst ein und genieße '
    'oben die Aussicht.',
    array['morgens']::text[], 1, 6, 5, 'draussen', 360,
    array['sporty','social']::text[], 'images/a24.jpg', '🥾', array['fruehling','sommer','herbst']::text[]),
  ('a25', 'Foto-Stadtrallye',
    'Schreibt eine Liste mit Fotoaufgaben (rote Tür, Straßenkunst, ein '
    'Tier) und teilt euch in Teams auf. Wer zuerst alles hat, gewinnt.',
    array['nachmittags']::text[], 3, 8, 0, 'stadt', 150,
    array['social','creative']::text[], null, '📸', array['fruehling','sommer','herbst','winter']::text[]),
  ('a26', 'Lesen im Park',
    'Such dir einen schattigen Platz, nimm ein Buch mit und lass die Zeit '
    'vergehen.',
    array['nachmittags']::text[], 1, 1, 0, 'draussen', 90,
    array['cozy']::text[], null, '📖', array['fruehling','sommer']::text[]),
  ('a27', 'Zimtschnecken backen',
    'Hefeteig ausrollen, mit Zimt und Zucker bestreichen, aufrollen und '
    'backen. Der Duft in der Wohnung ist inklusive.',
    array['morgens','nachmittags']::text[], 1, 4, 8, 'zuhause', 120,
    array['foodie','cozy']::text[], 'images/a27.jpg', '🥐', array['fruehling','sommer','herbst','winter']::text[]),
  ('a28', 'Videospiel-Turnier',
    'Legt ein Spiel fest, bei dem alle mitspielen können, und spielt ein '
    'Turnier mit Tabelle und Pokal aus Alufolie.',
    array['abends','nachts']::text[], 2, 6, 0, 'zuhause', 150,
    array['social']::text[], null, '🎮', array['fruehling','sommer','herbst','winter']::text[]),
  ('a29', 'Brunch mit Freund*innen',
    'Jede*r bringt etwas mit: Brötchen, Rührei, Obstsalat oder Pancakes. '
    'Ein langes Frühstück mit viel Zeit zum Reden.',
    array['morgens']::text[], 2, 6, 15, 'zuhause', 120,
    array['foodie','social','cozy']::text[], null, '🥞', array['fruehling','sommer','herbst','winter']::text[]),
  ('a30', 'Serienmarathon im Schlafanzug',
    'Such dir eine Serie aus, bestell oder koch etwas Leckeres und verlasse '
    'das Sofa nur für Snacks. Ein ganzer Tag Nichtstun ist auch Erholung.',
    array['nachmittags','abends','nachts']::text[], 1, 4, 0, 'zuhause', 420,
    array['cozy']::text[], null, '📺', array['fruehling','sommer','herbst','winter']::text[]),
  ('a31', 'Therme oder Schwimmbad',
    'Schwimmen, in der Sauna schwitzen und im Warmbecken entspannen. Ein '
    'Nachmittag Wellness für den kleinen Geldbeutel.',
    array['nachmittags']::text[], 1, 4, 18, 'stadt', 240,
    array['cozy','sporty']::text[], null, '♨️', array['fruehling','sommer','herbst','winter']::text[]),
  ('a32', 'Leinwand bemalen',
    'Besorgt Leinwände und Acrylfarben, legt Musik auf und malt, was euch '
    'einfällt. Am Ende gibt es eine kleine Vernissage.',
    array['abends']::text[], 2, 6, 15, 'zuhause', 120,
    array['creative','social','cozy']::text[], 'images/a32.jpg', '🎨', array['fruehling','sommer','herbst','winter']::text[]),
  ('a33', 'Brief an dein zukünftiges Ich',
    'Schreib auf, was dich gerade beschäftigt, was du dir wünschst und was '
    'du dir vornimmst. Versiegle den Brief und öffne ihn in einem Jahr.',
    array['abends']::text[], 1, 1, 0, 'zuhause', 30,
    array['creative','cozy']::text[], null, '✉️', array['fruehling','sommer','herbst','winter']::text[]),
  ('a34', 'Quiz-Abend per Videocall',
    'Einer stellt die Fragen, alle anderen raten in Teams. Mit Videocall '
    'funktioniert das auch, wenn ihr nicht an einem Ort seid.',
    array['abends']::text[], 3, 8, 0, 'zuhause', 90,
    array['social']::text[], null, '❓', array['fruehling','sommer','herbst','winter']::text[]),
  ('a35', 'Pasta selbst machen',
    'Mehl, Wasser und ein bisschen Geduld. Knetet euren eigenen Nudelteig '
    'und macht daraus frische Tagliatelle mit eurer Lieblingssoße.',
    array['abends']::text[], 2, 4, 8, 'zuhause', 90,
    array['cozy','foodie']::text[], 'images/a35.jpg', '🍝', array['fruehling','sommer','herbst','winter']::text[]),
  ('a36', 'Laufrunde durch den Park',
    'Schuhe an, Musik auf die Ohren und los. Ob gemütlich oder mit Tempo: '
    'Hauptsache, du bist an der frischen Luft.',
    array['morgens','abends']::text[], 1, 2, 0, 'draussen', 45,
    array['sporty']::text[], null, '🏃', array['fruehling','sommer','herbst','winter']::text[]),
  ('a37', 'Bouldern gehen',
    'In der Boulderhalle Routen knacken, sich gegenseitig anfeuern und '
    'zwischendurch Kaffee trinken. Schuhe gibt es zum Leihen.',
    array['nachmittags','abends']::text[], 1, 4, 12, 'stadt', 120,
    array['sporty','social']::text[], 'images/a37.jpg', '🧗', array['fruehling','sommer','herbst','winter']::text[]),
  ('a38', 'Töpfern ausprobieren',
    'Viele Studios bieten Schnupperkurse an. Du drehst deine erste Schale '
    'oder Tasse und holst sie nach dem Brennen ab.',
    array['nachmittags','abends']::text[], 1, 4, 25, 'stadt', 150,
    array['creative','social']::text[], null, '🏺', array['fruehling','sommer','herbst','winter']::text[]),
  ('a39', 'Street-Food-Tour',
    'Probiert euch quer durch Imbisse, Märkte und Foodtrucks. Jede*r sucht '
    'einen Stopp aus, und am Ende wird abgestimmt.',
    array['abends']::text[], 2, 6, 15, 'stadt', 150,
    array['foodie','social']::text[], null, '🌮', array['fruehling','sommer','herbst','winter']::text[]),
  ('a40', 'Frisbee im Park',
    'Scheibe einpacken, Wiese suchen, Teams bilden. Mit einem Picknick '
    'danach wird daraus ein richtiger Nachmittag.',
    array['nachmittags']::text[], 2, 8, 0, 'draussen', 90,
    array['sporty','social']::text[], null, '🥏', array['fruehling','sommer','herbst']::text[]),
  ('a41', 'Eis essen gehen',
    'Such dir die Eisdiele mit den verrücktesten Sorten und probiert euch '
    'durch. Danach ein kurzer Bummel mit der Waffel in der Hand.',
    array['nachmittags']::text[], 1, 6, 4, 'stadt', 45,
    array['foodie','social']::text[], null, '🍦', array['fruehling','sommer']::text[]),
  ('a42', 'Mitternachtssnack im Schlafanzug',
    'Kurz vor dem Schlafengehen noch eine Kleinigkeit zaubern: '
    'Schoko-Toast, Nudeln mit Butter oder Pfannkuchen. Zum Abschluss des '
    'Tages.',
    array['nachts']::text[], 1, 4, 3, 'zuhause', 30,
    array['cozy','foodie']::text[], null, '🍫', array['fruehling','sommer','herbst','winter']::text[]),
  ('a43', 'Kaffee to go am Fluss',
    'Einen Kaffee oder Tee mitnehmen, eine Bank am Wasser suchen und '
    'einfach nur quatschen oder den Booten zusehen.',
    array['morgens','nachmittags']::text[], 1, 2, 4, 'stadt', 40,
    array['cozy','social']::text[], null, '☕', array['fruehling','sommer','herbst']::text[]),
  ('a44', 'Nachtspaziergang mit Lieblingsmusik',
    'Kopfhörer auf, Lieblingsplaylist an und durch die ruhige Nachbarschaft '
    'laufen. Perfekt zum Abschalten.',
    array['nachts']::text[], 1, 2, 0, 'draussen', 45,
    array['cozy']::text[], null, '🌙', array['fruehling','sommer','herbst','winter']::text[]),
  ('a45', 'Werwolf spielen',
    'Eine schnelle Runde Werwolf braucht nur Zettel oder Karten und eine '
    'Person, die erzählt. Je mehr mitspielen, desto lustiger.',
    array['abends']::text[], 6, 12, 0, 'zuhause', 45,
    array['social']::text[], null, '🐺', array['fruehling','sommer','herbst','winter']::text[]),
  ('a46', 'Tagesausflug in die nächste Großstadt',
    'Mit dem Regionalticket einfach losfahren, ein Viertel erkunden, essen '
    'gehen und am Abend müde zurückkommen.',
    array['morgens','nachmittags']::text[], 1, 6, 30, 'stadt', 480,
    array['social','foodie']::text[], null, '🚆', array['fruehling','sommer','herbst','winter']::text[]),
  ('a47', 'Ganzer Tag im Museumsviertel',
    'Mehrere Ausstellungen an einem Tag, zwischendurch ein Café. Such dir '
    'ein bis zwei Häuser aus, mehr braucht es nicht.',
    array['morgens','nachmittags']::text[], 1, 4, 15, 'stadt', 420,
    array['creative','cozy']::text[], null, '🖼️', array['fruehling','sommer','herbst','winter']::text[]),
  ('a48', 'Silent Disco zuhause',
    'Alle bekommen Kopfhörer, aber jede Person wählt ihre eigene Musik. Wer '
    'tanzt, sieht von außen ziemlich witzig aus.',
    array['abends','nachts']::text[], 6, 20, 0, 'zuhause', 90,
    array['partytime','social']::text[], null, '🎧', array['fruehling','sommer','herbst','winter']::text[]),
  ('a49', 'Tanzkurs-Probestunde',
    'Salsa, Swing oder Latin: Viele Tanzschulen bieten günstige '
    'Schnupperstunden an. Man braucht keine Vorkenntnisse.',
    array['abends']::text[], 2, 10, 12, 'stadt', 90,
    array['partytime','social']::text[], null, '💃', array['fruehling','sommer','herbst','winter']::text[]),
  ('a50', 'Mocktail-Abend',
    'Ihr mixt alkoholfreie Cocktails mit Früchten, Minze und Sirup und '
    'bewertet gegenseitig die Kreationen.',
    array['abends','nachts']::text[], 3, 8, 12, 'zuhause', 120,
    array['partytime','foodie']::text[], null, '🍹', array['fruehling','sommer','herbst','winter']::text[]),
  ('a51', 'Freundschaftsarmbänder knüpfen',
    'Garn in Lieblingsfarben, ein Muster aus dem Internet und etwas Geduld. '
    'Die Ergebnisse könnt ihr tauschen oder verschenken.',
    array['nachmittags','abends']::text[], 1, 4, 5, 'zuhause', 60,
    array['creative','cozy']::text[], null, '📿', array['fruehling','sommer','herbst','winter']::text[]),
  ('a52', 'Porträtabend',
    'Ihr zeichnet euch gegenseitig, ohne aufs Papier zu schauen. Die '
    'schiefsten Bilder bekommen einen Ehrenplatz am Kühlschrank.',
    array['abends']::text[], 2, 6, 0, 'zuhause', 90,
    array['creative','social']::text[], null, '✏️', array['fruehling','sommer','herbst','winter']::text[]),
  ('a53', 'Stadtspaziergang mit Skizzenbuch',
    'Mit Block und Stift losgehen und alles zeichnen, was dir auffällt: ein '
    'Café, eine Brücke, ein Fahrrad. Perfekt sind kleine Skizzen.',
    array['nachmittags']::text[], 1, 3, 3, 'stadt', 120,
    array['creative']::text[], null, '🖍️', array['fruehling','sommer','herbst']::text[]),
  ('a54', 'Playlist für den nächsten Roadtrip bauen',
    'Sammelt Lieblingslieder und sortiert sie. Wer sich traut, schreibt '
    'dazu noch eine Playlist-Beschreibung.',
    array['nachmittags','abends']::text[], 1, 4, 0, 'zuhause', 45,
    array['creative','cozy']::text[], null, '🎶', array['fruehling','sommer','herbst','winter']::text[]),
  ('a55', 'Stand-up-Paddling ausprobieren',
    'Ein Brett ausleihen und auf dem See balancieren. Landet jemand im '
    'Wasser, gibt es garantiert Gelächter.',
    array['nachmittags']::text[], 1, 4, 20, 'draussen', 150,
    array['sporty','social']::text[], null, '🏄', array['sommer']::text[]),
  ('a56', 'Federball oder Spikeball im Park',
    'Netz oder Ball einpacken und auf die Wiese. Zwei bis vier Personen '
    'reichen schon für ein kleines Turnier.',
    array['nachmittags']::text[], 2, 4, 0, 'draussen', 60,
    array['sporty','social']::text[], null, '🏸', array['fruehling','sommer']::text[]),
  ('a57', 'Wochenmarkt-Besuch mit Frühstück',
    'Frisches Obst, Brot und Käse einkaufen und direkt dort probieren. Was '
    'übrig bleibt, wird später zum Picknick.',
    array['morgens']::text[], 1, 4, 10, 'stadt', 90,
    array['foodie','cozy']::text[], null, '🥕', array['fruehling','sommer','herbst','winter']::text[]),
  ('a58', 'Smoothie-Bowl-Wettbewerb',
    'Jede Person baut aus Früchten, Joghurt und Toppings ihre schönste '
    'Bowl. Die Jury isst am Ende alles auf.',
    array['morgens']::text[], 2, 6, 8, 'zuhause', 45,
    array['foodie','creative']::text[], null, '🥣', array['fruehling','sommer','herbst','winter']::text[]),
  ('a59', 'Lagerfeuer mit Stockbrot',
    'Ein Feuerplatz oder eine Feuerschale, Stockbrotteig und Marshmallows. '
    'Dazu Gitarre, Playlist oder einfach gute Gespräche.',
    array['abends','nachts']::text[], 3, 10, 5, 'draussen', 150,
    array['cozy','social']::text[], null, '🔥', array['fruehling','sommer','herbst','winter']::text[]),
  ('a60', 'Gemeinsames Grillen im Park',
    'Jede Person bringt etwas zum Grillen und eine Beilage mit. Wer keinen '
    'Grill hat, nimmt einen Einweggrill.',
    array['nachmittags','abends']::text[], 6, 15, 10, 'draussen', 240,
    array['foodie','social']::text[], null, '🍖', array['fruehling','sommer']::text[]),
  ('a61', 'Eislaufen gehen',
    'Schlittschuhe leihen, auf der Eisbahn ein paar Runden drehen und '
    'danach etwas Warmes trinken. Wer wackelt, hält sich an der Bande fest.',
    array['nachmittags','abends']::text[], 1, 8, 8, 'stadt', 90,
    array['sporty','social']::text[], null, '⛸️', array['herbst','winter']::text[]),
  ('a62', 'Winterspaziergang mit Thermoskanne',
    'Dick einpacken, heißen Tee oder Kakao in die Thermoskanne füllen und '
    'eine Runde durch Wald oder Park laufen. Zwischendurch gibt es eine '
    'Pause auf der Bank.',
    array['nachmittags']::text[], 1, 4, 3, 'draussen', 90,
    array['cozy']::text[], null, '🧣', array['herbst','winter']::text[]),
  ('a63', 'Heiße Schokolade und Lichterbummel',
    'Durch die Innenstadt schlendern, Lichter und Schaufenster ansehen und '
    'irgendwo eine heiße Schokolade holen. Am schönsten geht das, wenn es '
    'früh dunkel wird.',
    array['abends']::text[], 2, 8, 10, 'stadt', 120,
    array['cozy','social']::text[], null, '🎄', array['herbst','winter']::text[]),
  ('a64', 'Schneespaß mit Schlitten und Schneeball',
    'Wenn Schnee liegt, geht es mit Schlitten, Untertassen oder nur mit '
    'Handschuhen auf einen Hügel. Danach bauen alle zusammen einen '
    'Schneemann.',
    array['nachmittags']::text[], 2, 10, 0, 'draussen', 120,
    array['sporty','social']::text[], null, '🛷', array['winter']::text[]),
  ('a65', 'Winterwanderung mit Einkehr',
    'Warm anziehen, eine schöne Strecke raussuchen und unterwegs in einer '
    'Hütte oder einem Gasthof etwas Warmes essen. Danach schmeckt alles '
    'doppelt gut.',
    array['morgens','nachmittags']::text[], 1, 6, 0, 'draussen', 240,
    array['sporty','cozy']::text[], null, '🏔️', array['herbst','winter']::text[]),
  ('a66', 'Tagesausflug ins Mittelgebirge',
    'Mit Zug oder Auto raus aus der Stadt, wandern, die Aussicht genießen '
    'und am Abend müde zurückfahren. Packt Thermoskanne und Brote ein.',
    array['morgens']::text[], 2, 6, 20, 'draussen', 480,
    array['sporty','social']::text[], null, '🌲', array['herbst','winter']::text[]),
  ('a67', 'Heiße Schokolade oder Tee to go',
    'Einen Becher holen, die Hände wärmen und ein Stück durch die Stadt '
    'laufen. Kurz, günstig und überraschend gemütlich.',
    array['nachmittags','abends']::text[], 1, 3, 3, 'stadt', 30,
    array['cozy']::text[], null, '🍵', array['herbst','winter']::text[])
on conflict (id) do update set
  titel=excluded.titel, beschreibung=excluded.beschreibung, tageszeiten=excluded.tageszeiten,
  personen_min=excluded.personen_min, personen_max=excluded.personen_max, kosten=excluded.kosten,
  ort=excluded.ort, dauer_min=excluded.dauer_min, kategorien=excluded.kategorien,
  bild=excluded.bild, emoji=excluded.emoji, jahreszeiten=excluded.jahreszeiten;
