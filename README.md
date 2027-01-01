# workflow-digital.com

Landingpage in Astro mit eigenem SCSS, ohne CSS-Framework.

## Starten

```sh
npm install
npm run dev
```

Die Seite läuft dann auf http://localhost:4321. `npm run build` schreibt die fertige Seite nach `dist/`.

## Hochladen

Auf dem Mac, als normaler User, im Projektordner:

```sh
bin/hoch --erstes-mal   # nur beim allerersten Upload
bin/hoch --probe        # zeigt nur, was passieren würde
bin/hoch                # baut und lädt hoch
```

## Aufbau

| Ort | Inhalt |
|---|---|
| `src/data/inhalte.ts` | Texte für Tabelle, Preise und Fragen, Kontaktdaten |
| `src/components/` | Ein Abschnitt je Datei |
| `src/styles/_tokens.scss` | Farben, Abstände, Schriftgrößen, Dunkelmodus |
| `src/styles/` | Ein Partial je Abschnitt |
| `src/layouts/Layout.astro` | Head, Meta-Angaben, Schriften |

Die Schrift Barlow kommt aus dem Paket `@fontsource/barlow` und wird mit der Seite ausgeliefert, nicht von Google geladen.

## Vor dem Livegang

- [x] `.env` aus `.env.example` anlegen und `PUBLIC_FORM_URL` setzen
- [x] Im Rails-Backend die Felder `aufgabe`, `name`, `telefon` annehmen und das Honeypot-Feld `webseite` prüfen
- [x] Impressum und Datenschutz anlegen und im Footer verlinken
- [x] Foto in `UeberMich.astro` einsetzen
- [x] Preise bestätigen, Hinweis auf § 19 UStG ergänzt
- [x] `noindex` in `src/pages/index.astro` entfernen
- [x] Weiterleitung von workflow-digital.com auf landhandel.digital abschalten
