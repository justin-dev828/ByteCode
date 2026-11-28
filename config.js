/* =====================================================================
   HIER KONFIGURIERST DU ALLES (gilt für Startseite UND Shop).
   Ändere nur diese Datei, die Seiten bauen sich selbst daraus auf.
   ===================================================================== */
const CONFIG = {

  // --- Allgemein ---
  name: "Byte Code",
  titelTeil: "Code",                    // dieser Teil des Namens wird farbig
  tagline: "Fertiger Code für deine Projekte. Direkt nutzbar, sauber und fair lizenziert.",
  discordLink: "https://discord.gg/buutkNYaUN",   // <-- deinen Einladungslink eintragen

  // --- BETA-MODUS: true = Seite ist hinter einem Passwort. Vor dem Start auf false stellen. ---
  beta: { aktiv: true, passwort: "JustinByte.Beta" },     // <-- Passwort ändern!

  // --- SALE: gilt automatisch für alle Produkte, bis das Datum vorbei ist ---
  sale: { aktiv: true, name: "Black Friday", prozent: 20, bis: "2026-11-30" },   // bis: Jahr-Monat-Tag, oder "" für unbegrenzt

  // --- RABATTCODES: entweder prozent (z. B. 10) ODER betrag (feste Summe, z. B. 5). bis ist optional. ---
  codes: [
    { code: "BYTE10", prozent: 10 },
    { code: "WILLKOMMEN5", betrag: 5, bis: "2026-12-31" }
  ],

  // --- Farben ---
  farben: {
    bg: "#0b0a1a",
    flaeche: "#15132b",
    text: "#e9e7ff",
    lila: "#a855f7",
    blau: "#38bdf8"
  },

  // --- Bereiche auf der Startseite: true = anzeigen, false = verstecken ---
  zeigen: {
    shopVorschau: true,
    skills: true,
    ueberMich: true,
    kontakt: true
  },

  // --- SHOP-Einstellungen ---
  shop: {
    titel: "Shop",
    beschreibung: "Alle Produkte von Byte Code. Gekauft wird über unseren Discord-Server.",
    waehrung: "EUR",                    // z. B. "EUR" oder "USD"
    kaufenText: "In den Warenkorb",   // Text auf dem Kaufen-Knopf
    vorschauAnzahl: 3,                  // so viele Produkte erscheinen auf der Startseite
    lizenzTitel: "Lizenz & Regeln",
    // Jeder Eintrag ist eine Zeile in der Lizenz-Box. PLATZHALTER: bitte durch deine echten Regeln ersetzen.
    lizenz: [
      "Du darfst den Code in deinen eigenen Projekten verwenden.",
      "Weiterverkauf oder Weitergabe des Codes ist nicht erlaubt.",
      "Support und Fragen laufen über den Discord-Server."
    ]
  },

  // --- PRODUKTE (kopiere einen Block { ... }, um ein neues hinzuzufügen) ---
  // preis: nur die Zahl, mit Punkt (9.99). neu / ausverkauft: true oder false. sale: eigener Rabatt in % nur für dieses Produkt (optional).
  produkte: [
    {
      name: "Discord Bot Starter",
      beschreibung: "Fertige Bot-Basis mit Befehlen, Event-Handler und Config-Datei.",
      preis: 9.99,
      tags: ["Discord", "JavaScript"],
      link: "https://discord.gg/buutkNYaUN",
      neu: true,
      ausverkauft: false
    },
    {
      name: "Moderations-Paket",
      beschreibung: "Ban, Kick, Timeout und Logging, sofort einsetzbar.",
      preis: 14.99,
      sale: 25,                 // Beispiel: nur dieses Produkt hat -25 %
      tags: ["Discord", "Python"],
      link: "https://discord.gg/buutkNYaUN",
      neu: false,
      ausverkauft: false
    },
    {
      name: "Portfolio-Template",
      beschreibung: "Einfache Webseiten-Vorlage mit HTML, CSS und etwas JavaScript.",
      preis: 4.99,
      tags: ["Web", "HTML"],
      link: "https://discord.gg/buutkNYaUN",
      neu: false,
      ausverkauft: false
    },
    {
      name: "Ticket-System",
      beschreibung: "Support-Tickets per Knopfdruck mit eigenen Kanälen.",
      preis: 12.5,
      tags: ["Discord", "Python"],
      link: "https://discord.gg/buutkNYaUN",
      neu: false,
      ausverkauft: true
    }
  ],

  // --- Skills (level = 0 bis 100) ---
  skills: [
    { name: "HTML / CSS", level: 70 },
    { name: "JavaScript", level: 50 },
    { name: "Python", level: 40 }
  ],

  ueberMich: "Hi, ich bin Justin. Ich schreibe Code und verkaufe ihn über meinen Discord-Server. Schreib mir, wenn du etwas Bestimmtes brauchst.",

  kontakt: [
    { text: "Discord-Server", url: "https://discord.gg/buutkNYaUN" },
    { text: "GitHub", url: "https://github.com/justin-dev828" }
  ],

  footer: "© 2026 Byte Code. Alle Rechte vorbehalten."
};
