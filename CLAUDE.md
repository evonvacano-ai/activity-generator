# CLAUDE.md – Arbeitsanweisungen für den Activity-Generator

Projektgrundlage ist `SPEC.md` (Projektidee, Zielgruppe, Funktionen, Daten, Testfälle).
Dokumentation, LOG.md-Einträge und Commit-Nachrichten werden auf Deutsch verfasst.

## Regel A: Entwicklungsschritte in LOG.md dokumentieren

Aktualisiere nach jedem abgeschlossenen Entwicklungsschritt automatisch die `LOG.md` im Repository.

Jeder Entwicklungsschritt ist eine eigene Tabellenzeile (neueste Einträge unten angehängt) mit:

- Datum
- Entwicklungsschritt
- Zusammenfassung der Aufgabenstellung bzw. des Prompts
- Durchgeführte Überprüfungen und deren Ergebnisse
- Getroffene Entscheidungen, Begründungen und nächste Schritte

## Regel B: Ablauf vor und nach dem abschließenden Commit

- Erinnere vor jedem abschließenden Commit daran, die aktuelle Claude-Code-Session zu exportieren.
- Generiere dafür automatisch den passenden `/export`-Befehl mit aktuellem Datum und einer kurzen
  Beschreibung des Entwicklungsschritts als Dateiname, z. B.
  `/export sessions/2026-12-18_arbeitsregeln-und-claude-md.md`.
- Verwende den bereits vorhandenen Ordner `sessions/`.
- Überschreibe keine bestehenden Session-Logs (vorher prüfen, ob der Dateiname existiert; sonst Suffix `_2`, `_3` usw.).
- `/export` ist ein Nutzerbefehl und kann von Claude nicht selbst ausgeführt werden. Nach dem Export des Nutzers weitermachen.
- Überprüfe nach dem Export, ob die Datei vorhanden ist und ob sie sensible Informationen enthält
  (z. B. Tokens, Passwörter, API-Keys, E-Mail-Adressen, persönliche Daten), und berichte das Ergebnis.
- Aktualisiere die LOG.md entsprechend (inkl. Verweis auf das Session-Log).
- Committe erst nach ausdrücklicher Freigabe des Nutzers: Entwicklungsschritt, LOG.md und Session-Log gemeinsam.
- Verwende aussagekräftige Commit-Nachrichten.
- Pushe die Änderungen anschließend auf GitHub.
