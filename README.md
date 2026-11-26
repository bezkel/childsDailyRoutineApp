# Nightly Reset Challenge

Abendroutine-Tracker als installierbare Web-App (PWA). Alle Häkchen bleiben lokal im Browser des Geräts.

- `index.html` – die komplette App (Aufgabenlisten stehen oben im Skript)
- `service-worker.js` – Offline-Betrieb; lädt bei Internetverbindung immer die neueste Version
- `manifest.webmanifest`, `img/` – Icons und Bilder für die Installation

Hosting über GitHub Pages: Settings → Pages → „Deploy from a branch" → Branch und `/ (root)` wählen.
