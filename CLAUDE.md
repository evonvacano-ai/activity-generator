# CLAUDE.md – Arbeitsanweisungen für den Activity-Generator

Projektgrundlage ist `SPEC.md` (Projektidee, Zielgruppe, Funktionen, Daten, Testfälle).
Für Aussehen und Bedienung der Website gilt `DESIGN.md`. Der erste Entwurf umfasst nur das Frontend ohne Datenbank.
Dokumentation, LOG.md-Einträge und Commit-Nachrichten werden auf Deutsch verfasst.

## Regel A: Entwicklungsschritte in LOG.md dokumentieren

Die `LOG.md` hat zwei Tabellen mit je **einer Zeile pro Entwicklungsschritt** (neueste Einträge unten angehängt):

1. **Entwicklungsschritte** mit den Spalten Nr., Datum, Entwicklungsschritt, Mein Prompt / meine Aufgabenstellung,
   Meine Überprüfungen, Meine Entscheidungen und nächste Schritte.
2. **Technische Tests (Claude)** mit Nr. und den Prüfungen, die Claude selbst durchgeführt hat, samt Ergebnissen,
   gefundenen und behobenen Problemen und dem, was nicht geprüft wurde.

Die Anforderung der Prüfungsleistung lautet: "One row per step: what you asked for, what you checked, what you decided next."
Es geht dabei um die **persönlichen** Überprüfungen und Entscheidungen der Entwicklerin, nicht um Claudes.

Ablauf nach jedem abgeschlossenen Entwicklungsschritt:

1. Technische Tests durchführen und in Tabelle 2 dokumentieren (ehrlich, inklusive Fehlschlägen und nicht Geprüftem).
   Nur Behauptungen eintragen, die tatsächlich geprüft wurden.
2. **Vor dem Abschluss des LOG-Eintrags die Entwicklerin nach ihrer persönlichen Einschätzung fragen** und auf die Antwort warten:
   - Was hast du bei diesem Schritt selbst überprüft?
   - Was hast du entschieden und warum?
   - Was war danach der nächste Schritt?
3. Die Antworten aus der Ich-Perspektive formulieren und der Entwicklerin zur Bestätigung zeigen.
   Nichts hinzuerfinden: keine eigenen Bewertungen, Begründungen oder Empfehlungen als Entscheidungen der Entwicklerin ausgeben.
   Hat sie etwas nicht geprüft, steht das so im Log ("Ich habe nichts kontrolliert").
   Fehlt eine Angabe, nachfragen oder die Spalte offen lassen.
4. Die Spalte "Mein Prompt" enthält ihre tatsächlichen Prompts und Aufgabenstellungen (wörtlich oder nur knapp gekürzt, ohne Zusätze).
5. Erst danach den Eintrag in beiden Tabellen abschließen. Bei mehreren Schritten nacheinander die Fragen Schritt für Schritt stellen.

## Regel B: Ablauf beim Abschluss bzw. bei der Pause einer Sitzung

- Der Session-Export ist nur nötig, wenn der Nutzer mit der aktuellen Sitzung fertig ist und die Arbeit daran pausiert,
  nicht vor jedem einzelnen Commit. Erinnere daran, sobald der Nutzer die Sitzung beenden oder pausieren möchte
  (oder der abschließende Commit der Sitzung ansteht).
- Commits zwischendurch sind ohne Export möglich, erfolgen aber ebenfalls nur nach ausdrücklicher Freigabe, inkl. aktualisierter LOG.md.
- Generiere dafür automatisch den passenden `/export`-Befehl mit aktuellem Datum und einer kurzen
  Beschreibung des Entwicklungsschritts als Dateiname, z. B.
  `/export sessions/2026-12-18_arbeitsregeln-und-claude-md.md`.
- Verwende den bereits vorhandenen Ordner `sessions/`.
- Überschreibe keine bestehenden Session-Logs (vorher prüfen, ob der Dateiname existiert; sonst Suffix `_2`, `_3` usw.).
- `/export` ist ein Nutzerbefehl und kann von Claude nicht selbst ausgeführt werden. Nach dem Export des Nutzers weitermachen.
- Überprüfe nach dem Export, ob die Datei vorhanden ist und ob sie sensible Informationen enthält
  (z. B. Tokens, Passwörter, API-Keys, E-Mail-Adressen, persönliche Daten), und berichte das Ergebnis.
- Aktualisiere die LOG.md entsprechend (inkl. Verweis auf das Session-Log und Prüfergebnis des Exports in Tabelle 2).
- Committe erst nach ausdrücklicher Freigabe des Nutzers: Entwicklungsschritt, LOG.md und (beim Sitzungsabschluss) Session-Log gemeinsam.
- Verwende aussagekräftige Commit-Nachrichten.
- Pushe die Änderungen anschließend auf GitHub.
