# Kladde Wochenplaner

Vom Papier-Taschenkalender in die App. Kladde zeigt eine Woche wie im gedruckten Taschenkalender (KW, Feiertage nach Bundesland, Sonntage rot), liest fotografierte Kalenderseiten mit Texterkennung direkt auf dem Gerät und exportiert nach Apple Kalender (.ics) und Google Kalender (.csv). Alle Einträge bleiben auf dem Gerät.

**Web:** https://melihakbulut221.github.io/kladde/

## Aufbau

| Ordner | Inhalt |
|---|---|
| `www/` | Die App: eine HTML-Datei, Service Worker, Icons, selbst gehostete Schriften und Tesseract (OCR) |
| `android/`, `ios/` | Capacitor-Projekte für Google Play und App Store |
| `store/` | Store-Texte, Screenshots und die Anleitung zum Einreichen |
| `claude-artifact/` | Die ursprüngliche Version als Claude-Artifact |
| `tools/` | `vendor.mjs` (Bibliotheken nach `www/vendor`), `icons.py`, `serve.mjs` (lokaler Testserver) |

## Entwickeln

```bash
npm install
npm run vendor          # kopiert Tesseract, Sprachdaten und Schriften nach www/vendor
node tools/serve.mjs    # http://127.0.0.1:8765
npx cap sync            # überträgt www/ in die Android- und iOS-Projekte
```

Pushes auf `main`, die `www/` ändern, veröffentlichen die Website über GitHub Pages.
