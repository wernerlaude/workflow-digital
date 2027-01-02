export const kontakt = {
  telefon: '0178 135 3439',
  telefonLink: 'tel:+491781353439',
  mail: 'mail@laude.dev',
};

// Für Impressum und Datenschutz. ustId nur eintragen, wenn es eine gibt:
// Solange das Feld leer ist, erscheint die Zeile nicht.
export const anschrift = {
  name: 'Werner Laude',
  strasse: 'Veilchenweg 9',
  ort: '91710 Gunzenhausen',
  ustId: '',
};

export interface Fall {
  name: string;
  detail: string;
  status: string;
  gut?: boolean;
  titel: string;
  heute: string;
  kuenftig: string;
  gewinn: string;
}

export const faelle: Fall[] = [
  {
    name: 'Stunden',
    detail: 'Zettel, Lohnabrechnung, Auswertung',
    status: 'Doppelt getippt',
    titel: 'Stunden kommen direkt vom Handy',
    heute: 'Zettel einsammeln, entziffern, abtippen, nachfragen.',
    kuenftig: 'Jeder trägt seine Zeit vor Ort ein. Das Büro sieht sie sofort.',
    gewinn: 'Gewonnen: die Abende vor der Lohnabrechnung.',
  },
  {
    name: 'Bürokratie',
    detail: 'Nachweise, Protokolle, Formulare',
    status: 'Frisst Zeit',
    titel: 'Einmal erfassen, Nachweis fertig',
    heute: 'Dieselben Angaben in mehrere Formulare schreiben, ausdrucken, abheften.',
    kuenftig: 'Daten einmal eingeben. Das Programm füllt die Formulare aus und legt sie ab.',
    gewinn: 'Gewonnen: Nachweise, die bei einer Prüfung sofort da sind.',
  },
  {
    name: 'Aufgaben von unterwegs',
    detail: 'Anrufe, Notizen, Sprachnachrichten',
    status: 'Geht verloren',
    titel: 'Einsprechen, und die Aufgabe steht im Plan',
    heute: 'Anruf im Büro, Notiz auf einem Zettel, später vergessen.',
    kuenftig: 'Ihr Mitarbeiter spricht unterwegs ins Handy, was zu tun ist. Im Büro erscheint es als Aufgabe, mit Name und Termin.',
    gewinn: 'Gewonnen: weniger Rückfragen zwischen Außendienst und Büro.',
  },
  {
    name: 'Geräte, Fahrzeuge, Räume',
    detail: 'Standort, Verleih, Reservierung',
    status: 'Auf Zuruf',
    titel: 'Ein Kalender für alles, was sich alle teilen',
    heute: 'Zettel am Schlüsselbrett und drei Telefonate.',
    kuenftig: 'Wer den Transporter braucht, trägt sich im Kalender ein. Alle anderen sehen sofort, dass er weg ist.',
    gewinn: 'Gewonnen: keine doppelte Zusage, kein Suchen.',
  },
  {
    name: 'Urlaub',
    detail: 'Antrag, Freigabe, Teamübersicht',
    status: 'Drei Listen',
    titel: 'Auf einen Blick sehen, wer da ist',
    heute: 'Urlaubszettel, Wandkalender, Excel-Liste. Und überall steht etwas anderes.',
    kuenftig: 'Der Mitarbeiter trägt seinen Urlaubswunsch am Handy ein. Sie geben ihn frei. Danach sehen alle im Kalender, wer wann fehlt.',
    gewinn: 'Gewonnen: Sie sehen vorher, wenn es eng wird.',
  },
  {
    name: 'Rechnungen',
    detail: 'Fertiges Programm, Übergabe an Steuerberater',
    status: 'Läuft',
    gut: true,
    titel: 'Hier brauchen Sie mich nicht',
    heute: 'Ein fertiges Programm erledigt das zuverlässig.',
    kuenftig: 'Bleibt, wie es ist. Mit einer Schnittstelle bekommt es die Stunden automatisch geliefert.',
    gewinn: 'Gewonnen: Geld, das Sie nicht ausgeben.',
  },
];

// Startseite: dieselben drei Zeilen, einmal in Excel, einmal im Programm.
export const absprachen = [
  {
    excel: ['Mü.', '3', 'ab 10', 's. Fr. Berger'],
    name: 'Müller',
    regel: '3 % Rabatt ab 10 Stück',
    status: 'Gilt',
    gut: true,
  },
  {
    excel: ['Schu.', 'xx', 'n. Do!', 'gelb = ??'],
    name: 'Schuster',
    regel: 'Donnerstags keine Lieferung',
    status: 'Beachten',
    gut: false,
  },
  {
    excel: ['Kita L.', '(x)', '12/26', 'NICHT LÖSCHEN'],
    name: 'Kita Lerchenweg',
    regel: 'Sonderpreis bis Dezember 2026',
    status: 'Abgelaufen',
    gut: false,
  },
];

// /angebote-schreiben-handwerk/: Positionen im Angebotsentwurf.
export const angebot = [
  { text: '24 Ziegel ersetzen', preis: '204,00 €' },
  { text: 'Anschlussblech am Kamin', preis: '185,00 €' },
  { text: 'Arbeitszeit, 6 Stunden', preis: '372,00 €' },
];

export const schritte = [
  {
    titel: 'Gespräch',
    text: 'Sie erzählen mir, was sich ständig wiederholt. Ich sage ehrlich, ob sich eine eigene Software lohnt oder eine fertige reicht.',
    preis: 'Kostenlos',
    zusatz: '30 Minuten',
  },
  {
    titel: 'Klickbarer Entwurf',
    text: 'Sie testen den Ablauf am Bildschirm, bevor Ihre Software gebaut wird. Danach steht der Festpreis.',
    preis: '490 €',
    zusatz: 'wird bei Auftrag angerechnet',
  },
  {
    titel: 'Ihre Software',
    text: 'Die erste Version erledigt eine Aufgabe komplett. Was noch fehlt, zeigt der Alltag: Kleine Änderungen in den ersten vier Wochen sind kostenlos.',
    preis: 'ab 2.900 €',
    zusatz: 'Festpreis',
  },
  {
    titel: 'Betreuung',
    text: 'Danach halte ich alles am Laufen: Updates, Sicherung und Hilfe, wenn etwas hakt. Sie rufen an, ich bin dran.',
    preis: 'ab 79 €',
    zusatz: 'im Monat',
  },
];

export const fragen = [
  {
    frage: 'Passt das auch zu meiner Branche?',
    antwort: 'Meistens ja. Entscheidend ist nicht die Branche, sondern ob sich eine Aufgabe oft genug wiederholt. Das klären wir im ersten Gespräch.',
  },
  {
    frage: 'Wem gehört die Software?',
    antwort: 'Ihnen. Sie läuft auf einem eigenen Server, der auf Ihren Namen gemietet ist. Ich richte ihn ein. Ihre Daten liegen dort und nicht in der Cloud eines Software-Anbieters.',
  },
  {
    frage: 'Muss ich meine bisherigen Programme ablösen?',
    antwort: 'Nein. Software nach Maß ergänzt, was Sie haben, und übernimmt Daten, wo es eine Schnittstelle gibt.',
  },
  {
    frage: 'Wie sind unsere Firmendaten geschützt?',
    antwort: 'Der Server steht in Deutschland, die Verbindung ist verschlüsselt, und die Daten werden regelmäßig gesichert. Dazu kommt eine Zugangskontrolle je Mitarbeiter: Jeder sieht nur, was er sehen soll. Bei Bedarf ist die Software nur über ein VPN erreichbar, also über einen geschützten Zugang für Ihre Firma. Den Vertrag zur Auftragsverarbeitung nach DSGVO bekommen Sie von mir dazu.',
  },
  {
    frage: 'Gehen meine Daten an eine KI?',
    antwort: 'Nur wenn Ihre Software eine KI-Funktion hat, etwa für Fotos oder Sprachmemos. Dann klären wir vorher, welche Daten das sind und welcher Vertrag dafür nötig ist.',
  },
];
