import { readFileSync, writeFileSync } from "node:fs";

const patches = {
  es: [
    [
      `homeTitle: "OneSIM VIP — eSIM instantánea para Europa",
    homeDescription:
      "Compra una eSIM de viaje para Francia, España, Italia, Alemania, Bélgica, Países Bajos o toda Europa. Entrega instantánea por QR, sin roaming y sin SIM física.",
    destinationsTitle: "Planes de datos eSIM para Europa y el mundo",
    destinationsDescription:
      "Compara planes eSIM por país y región: datos, validez, red y un precio final claro en euros.",`,
      `homeTitle: "OneSIM VIP — eSIM instantánea en todo el mundo",
    homeDescription:
      "Compra una eSIM de viaje para cualquier país o región del mundo. Entrega instantánea por QR, sin roaming y sin SIM física — Europa, EE. UU., Asia, África y más.",
    destinationsTitle: "Planes de datos eSIM en todo el mundo",
    destinationsDescription:
      "Compara planes eSIM por país y región en todo el mundo: datos, validez, red y un precio final claro en euros.",`,
    ],
    [
      `eyebrow: "eSIM para viajeros por Europa",
    titleLead: "Aterriza en Europa",
    titleAccent: "ya conectado.",
    sub: "Compra una eSIM de datos en menos de un minuto, escanea el QR y conéctate nada más aterrizar. Sin roaming, sin SIM de plástico, sin colas en el aeropuerto.",`,
      `eyebrow: "eSIM para viajeros de todo el mundo",
    titleLead: "Aterriza en cualquier lugar",
    titleAccent: "ya conectado.",
    sub: "Compra una eSIM de datos en menos de un minuto, escanea el QR y conéctate nada más aterrizar — en cualquier lugar del mundo. Sin roaming, sin SIM de plástico, sin colas en el aeropuerto.",`,
    ],
    [`noResults: "No hay destinos. Prueba con «Europa».",`, `noResults: "No hay destinos. Prueba con «Europa» o «Mundo».",`],
    [
      `title: "Empieza con un plan europeo popular",
    sub: "Precios reales, finales y en euros. Abre cualquier destino para ver todas las opciones de datos y validez.",`,
      `title: "Empieza con un plan popular",
    sub: "Precios reales, finales y en euros — países y regiones de todo el mundo. Abre cualquier destino para ver todas las opciones de datos y validez.",`,
    ],
    [
      `{ title: "Sin fronteras", body: "Los planes regionales te mantienen conectado en decenas de países." },`,
      `{ title: "Cobertura mundial", body: "Planes por país y bundles regionales o globales para seguir online en todos los continentes." },`,
    ],
    [
      `tagline: "Datos eSIM instantáneos para viajeros por Europa.",`,
      `tagline: "Datos eSIM instantáneos para viajeros de todo el mundo.",`,
    ],
  ],
  it: [
    [
      `homeTitle: "OneSIM VIP — eSIM istantanea per l'Europa",
    homeDescription:
      "Acquista una eSIM da viaggio per Francia, Spagna, Italia, Germania, Belgio, Paesi Bassi o tutta l'Europa. Consegna immediata via QR, nessun roaming, nessuna SIM fisica.",
    destinationsTitle: "Piani dati eSIM per l'Europa e il mondo",
    destinationsDescription:
      "Confronta i piani eSIM per paese e regione: dati, validità, rete e un prezzo finale chiaro in euro.",`,
      `homeTitle: "OneSIM VIP — eSIM istantanea in tutto il mondo",
    homeDescription:
      "Acquista una eSIM da viaggio per qualsiasi paese o regione del mondo. Consegna immediata via QR, nessun roaming, nessuna SIM fisica — Europa, USA, Asia, Africa e altro.",
    destinationsTitle: "Piani dati eSIM in tutto il mondo",
    destinationsDescription:
      "Confronta i piani eSIM per paese e regione in tutto il mondo: dati, validità, rete e un prezzo finale chiaro in euro.",`,
    ],
    [
      `eyebrow: "eSIM per chi viaggia in Europa",
    titleLead: "Atterra in Europa",
    titleAccent: "già connesso.",
    sub: "Acquista una eSIM dati in meno di un minuto, scansiona il QR e vai online appena atterrato. Niente roaming, niente SIM di plastica, niente code in aeroporto.",`,
      `eyebrow: "eSIM per chi viaggia in tutto il mondo",
    titleLead: "Atterra ovunque",
    titleAccent: "già connesso.",
    sub: "Acquista una eSIM dati in meno di un minuto, scansiona il QR e vai online appena atterrato — ovunque nel mondo. Niente roaming, niente SIM di plastica, niente code in aeroporto.",`,
    ],
    [
      `noResults: "Nessuna destinazione trovata. Prova con «Europa».",`,
      `noResults: "Nessuna destinazione trovata. Prova con «Europa» o «Mondo».",`,
    ],
    [
      `title: "Parti da un piano europeo popolare",
    sub: "Prezzi reali, finali e in euro. Apri una destinazione per vedere tutte le opzioni di dati e validità.",`,
      `title: "Parti da un piano popolare",
    sub: "Prezzi reali, finali e in euro — paesi e regioni in tutto il mondo. Apri una destinazione per vedere tutte le opzioni di dati e validità.",`,
    ],
    [
      `{ title: "Senza confini", body: "I piani regionali ti tengono online in decine di paesi." },`,
      `{ title: "Copertura mondiale", body: "Piani paese e bundle regionali o globali per restare online su tutti i continenti." },`,
    ],
    [
      `tagline: "Dati eSIM istantanei per chi viaggia in Europa.",`,
      `tagline: "Dati eSIM istantanei per chi viaggia in tutto il mondo.",`,
    ],
  ],
  de: [
    [
      `homeTitle: "OneSIM VIP — Sofort-eSIM für Europa",
    homeDescription:
      "Kaufen Sie eine Reise-eSIM für Frankreich, Spanien, Italien, Deutschland, Belgien, die Niederlande oder ganz Europa. Sofortige QR-Lieferung, keine Roaming-Gebühren, keine physische SIM.",
    destinationsTitle: "eSIM-Datentarife für Europa & weltweit",
    destinationsDescription:
      "Vergleichen Sie eSIM-Tarife nach Land und Region: Datenvolumen, Laufzeit, Netz und ein klarer Endpreis in Euro.",`,
      `homeTitle: "OneSIM VIP — Sofort-eSIM weltweit",
    homeDescription:
      "Kaufen Sie eine Reise-eSIM für jedes Land oder jede Region weltweit. Sofortige QR-Lieferung, keine Roaming-Gebühren, keine physische SIM — Europa, USA, Asien, Afrika und mehr.",
    destinationsTitle: "eSIM-Datentarife weltweit",
    destinationsDescription:
      "Vergleichen Sie eSIM-Tarife nach Land und Region weltweit: Datenvolumen, Laufzeit, Netz und ein klarer Endpreis in Euro.",`,
    ],
    [
      `eyebrow: "eSIM für Europa-Reisende",
    titleLead: "Landen Sie in Europa",
    titleAccent: "schon verbunden.",
    sub: "Kaufen Sie eine Daten-eSIM in unter einer Minute, scannen Sie den QR-Code und sind Sie online, sobald Sie landen. Keine Roaming-Gebühren, keine Plastik-SIM, keine Schlange am Flughafen.",`,
      `eyebrow: "eSIM für Reisende weltweit",
    titleLead: "Landen Sie überall",
    titleAccent: "schon verbunden.",
    sub: "Kaufen Sie eine Daten-eSIM in unter einer Minute, scannen Sie den QR-Code und sind Sie online, sobald Sie landen — überall auf der Welt. Keine Roaming-Gebühren, keine Plastik-SIM, keine Schlange am Flughafen.",`,
    ],
    [
      `noResults: "Kein Reiseziel gefunden. Versuchen Sie „Europa“.",`,
      `noResults: "Kein Reiseziel gefunden. Versuchen Sie „Europa“ oder „Weltweit“.",`,
    ],
    [
      `title: "Starten Sie mit einem beliebten Europa-Tarif",
    sub: "Echte Preise, final und in Euro. Öffnen Sie ein Reiseziel, um alle Daten- und Laufzeitoptionen zu sehen.",`,
      `title: "Starten Sie mit einem beliebten Tarif",
    sub: "Echte Preise, final und in Euro — Länder und Regionen weltweit. Öffnen Sie ein Reiseziel, um alle Daten- und Laufzeitoptionen zu sehen.",`,
    ],
    [
      `{ title: "Grenzenlos", body: "Regionale Tarife halten Sie in Dutzenden Ländern online." },`,
      `{ title: "Weltweite Abdeckung", body: "Ländertarife sowie regionale oder globale Bundles halten Sie auf allen Kontinenten online." },`,
    ],
    [
      `tagline: "Sofort-eSIM-Daten für Europa-Reisende.",`,
      `tagline: "Sofort-eSIM-Daten für Reisende weltweit.",`,
    ],
  ],
  nl: [
    [
      `homeTitle: "OneSIM VIP — Directe eSIM voor Europa",
    homeDescription:
      "Koop een reis-eSIM voor Frankrijk, Spanje, Italië, Duitsland, België, Nederland of heel Europa. Directe levering via QR, geen roamingkosten, geen fysieke simkaart.",
    destinationsTitle: "eSIM-databundels voor Europa en wereldwijd",
    destinationsDescription:
      "Vergelijk eSIM-bundels per land en regio: data, geldigheid, netwerk en een duidelijke eindprijs in euro.",`,
      `homeTitle: "OneSIM VIP — Directe eSIM wereldwijd",
    homeDescription:
      "Koop een reis-eSIM voor elk land of elke regio ter wereld. Directe levering via QR, geen roamingkosten, geen fysieke simkaart — Europa, VS, Azië, Afrika en meer.",
    destinationsTitle: "eSIM-databundels wereldwijd",
    destinationsDescription:
      "Vergelijk eSIM-bundels per land en regio wereldwijd: data, geldigheid, netwerk en een duidelijke eindprijs in euro.",`,
    ],
    [
      `eyebrow: "eSIM voor reizigers in Europa",
    titleLead: "Land in Europa",
    titleAccent: "al verbonden.",
    sub: "Koop een data-eSIM in minder dan een minuut, scan de QR-code en ga online zodra je landt. Geen roamingkosten, geen plastic simkaart, geen rij bij de luchthaven.",`,
      `eyebrow: "eSIM voor reizigers wereldwijd",
    titleLead: "Land overal",
    titleAccent: "al verbonden.",
    sub: "Koop een data-eSIM in minder dan een minuut, scan de QR-code en ga online zodra je landt — overal ter wereld. Geen roamingkosten, geen plastic simkaart, geen rij bij de luchthaven.",`,
    ],
    [
      `noResults: "Geen bestemming gevonden. Probeer “Europa”.",`,
      `noResults: "Geen bestemming gevonden. Probeer “Europa” of “Wereldwijd”.",`,
    ],
    [
      `title: "Begin met een populaire Europese bundel",
    sub: "Echte prijzen, definitief en in euro. Open een bestemming voor alle data- en geldigheidsopties.",`,
      `title: "Begin met een populaire bundel",
    sub: "Echte prijzen, definitief en in euro — landen en regio's wereldwijd. Open een bestemming voor alle data- en geldigheidsopties.",`,
    ],
    [
      `{ title: "Grensoverschrijdend", body: "Regionale bundels houden je online in tientallen landen." },`,
      `{ title: "Wereldwijde dekking", body: "Landenbundels en regionale of globale pakketten houden je online op alle continenten." },`,
    ],
    [
      `tagline: "Directe eSIM-data voor reizigers in Europa.",`,
      `tagline: "Directe eSIM-data voor reizigers wereldwijd.",`,
    ],
  ],
};

for (const [locale, list] of Object.entries(patches)) {
  const path = `src/i18n/dictionaries/${locale}.ts`;
  let src = readFileSync(path, "utf8");
  for (const [from, to] of list) {
    if (!src.includes(from)) {
      console.warn("MISS", locale, from.slice(0, 60));
      continue;
    }
    src = src.replace(from, to);
  }
  writeFileSync(path, src);
  console.log("ok", locale);
}
