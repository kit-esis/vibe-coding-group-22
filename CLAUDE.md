# StadtApp – WI1 Assignment 2 (Vibe-Coding)

Gruppenprojekt „Meine StadtApp“ aus Wirtschaftsinformatik I (KIT, WS 2026/27).
Wir schreiben keinen Code selbst: Du setzt unsere Anforderungen um, wir testen die Webseite.
Stack: Node.js, Express, EJS, Leaflet mit OpenStreetMap, Daten in einer JSON-Datei im Docker-Volume.

## Zu Beginn jeder Sitzung
- Hol zuerst den neuesten Stand mit `git pull`. Wir sind drei Personen und arbeiten alle mit Claude Code am selben Repository.

## Nach jeder abgeschlossenen Aufgabe
- Committe mit einer kurzen, verständlichen Nachricht und pushe **direkt auf `main`** – kein eigener Branch, kein Pull Request. Nur Pushes auf `main` werden automatisch auf den KIT-Server installiert (`.github/workflows/deploy.yml`). Das ist unsere ausdrückliche Erlaubnis für Commit und Push.
- Wird der Push abgelehnt, weil jemand aus der Gruppe inzwischen gepusht hat: `git pull --rebase`, Konflikte so lösen, dass beide Änderungen erhalten bleiben, dann erneut pushen und sagen, was passiert ist.
- Sag danach in 2–4 Stichpunkten, was wir auf der Webseite testen sollen. Die neue Version ist nach ca. 1 Minute online; den Stand sieht man unter https://github.com/kit-esis/vibe-coding-group-22/actions

## Regeln
- Bestehende Funktionen müssen weiter funktionieren.
- Gespeicherte Daten (POIs, Touren usw.) gehören in den Ordner `data/` – im Container `/app/data`, dort hängt das Docker-Volume. Nur dort überleben sie Neustarts und neue Versionen.
- Der Server läuft auf Port 3000 (Dockerfile, docker-compose.yml).
- Ändere die Docker-Dateien und `.github/workflows` nur, wenn eine Aufgabe das wirklich erfordert, und sag das vorher.
- Keine Geheimnisse ins Repository: Der KI-API-Key kommt nur als GitHub Secret `KI_API_KEY` auf den Server. Frag nie nach dem Key und schreib ihn in keine Datei.
- Diese Datei (CLAUDE.md) liegt im Repository, damit alle in der Gruppe dieselben Regeln haben.
- Erkläre Änderungen kurz und verständlich.
