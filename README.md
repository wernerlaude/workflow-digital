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

- [ ] `.env` aus `.env.example` anlegen und `PUBLIC_FORM_URL` setzen
- [ ] Im Rails-Backend die Felder `aufgabe`, `name`, `telefon` annehmen und das Honeypot-Feld `webseite` prüfen
- [ ] Impressum und Datenschutz anlegen und im Footer verlinken
- [ ] Foto in `UeberMich.astro` einsetzen
- [ ] Preise bestätigen, netto oder brutto ergänzen
- [ ] `noindex` in `src/pages/index.astro` entfernen
- [ ] Weiterleitung von workflow-digital.com auf landhandel.digital abschalten
