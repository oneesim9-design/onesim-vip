import type { Locale } from "@/i18n/config";

export type DestinationSeoCopy = {
  /** Page <title> — use {price} placeholder. */
  metaTitle: string;
  /** Meta description — use {price} placeholder. */
  metaDescription: string;
  /** Short H2 under the plans (SEO body boost). */
  tipsTitle: string;
  tips: string[];
  faq: { q: string; a: string }[];
};

const morocco: Record<Locale, DestinationSeoCopy> = {
  en: {
    metaTitle: "eSIM Morocco from {price} — Instant QR",
    metaDescription:
      "Buy an eSIM for Morocco from {price}. Instant QR delivery, data-only prepaid plans for Marrakech, Casablanca, Fes and beyond. No roaming, keep your number.",
    tipsTitle: "Why travellers pick an eSIM for Morocco",
    tips: [
      "Skip airport SIM queues in Marrakech or Casablanca — install before you land.",
      "Use maps, Careem / inDrive and payments without expensive roaming.",
      "Data-only eSIM: keep your usual number for calls and WhatsApp.",
      "Coverage on major Moroccan networks depending on the plan you choose.",
    ],
    faq: [
      {
        q: "Does the Morocco eSIM include calls?",
        a: "No. Our Morocco plans are data-only. Keep your primary SIM for calls and SMS, and use WhatsApp or similar over mobile data.",
      },
      {
        q: "When should I install the eSIM?",
        a: "Install on Wi-Fi before your flight or at the airport. Switch mobile data to the Morocco eSIM when you land; validity usually starts at first connection in Morocco.",
      },
      {
        q: "Will it work in Marrakech, Fes and the coast?",
        a: "Yes — plans are built for nationwide Morocco coverage on partner networks. Check the network line on each plan before you pay.",
      },
    ],
  },
  fr: {
    metaTitle: "eSIM Maroc dès {price} — QR instantané",
    metaDescription:
      "Achetez une eSIM Maroc dès {price}. QR code immédiat, forfaits data prépayés pour Marrakech, Casablanca, Fès et plus. Sans roaming, gardez votre numéro.",
    tipsTitle: "Pourquoi prendre une eSIM pour le Maroc",
    tips: [
      "Évitez la file SIM à Marrakech ou Casablanca — installez avant d'atterrir.",
      "Maps, VTC et paiements sans roaming ruinous.",
      "eSIM data uniquement : gardez votre numéro pour les appels et WhatsApp.",
      "Couverture sur les grands réseaux marocains selon le forfait choisi.",
    ],
    faq: [
      {
        q: "L'eSIM Maroc inclut-elle les appels ?",
        a: "Non. Nos forfaits Maroc sont data only. Gardez votre SIM principale pour les appels et SMS, et utilisez WhatsApp via les données mobiles.",
      },
      {
        q: "Quand installer l'eSIM ?",
        a: "Installez-la en Wi-Fi avant le vol ou à l'aéroport. Activez les données sur l'eSIM Maroc à l'arrivée ; la validité démarre en général à la première connexion au Maroc.",
      },
      {
        q: "Ça marche à Marrakech, Fès et sur la côte ?",
        a: "Oui — les forfaits couvrent le Maroc via des réseaux partenaires. Vérifiez la ligne réseau de chaque forfait avant de payer.",
      },
    ],
  },
  es: {
    metaTitle: "eSIM Marruecos desde {price} — QR al instante",
    metaDescription:
      "Compra una eSIM para Marruecos desde {price}. Entrega instantánea por QR, datos prepago para Marrakech, Casablanca, Fez y más. Sin roaming, conserva tu número.",
    tipsTitle: "Por qué elegir una eSIM para Marruecos",
    tips: [
      "Evita la cola de SIM en el aeropuerto — instálala antes de aterrizar.",
      "Mapas, VTC y pagos sin roaming caro.",
      "Solo datos: conserva tu número para llamadas y WhatsApp.",
      "Cobertura en las principales redes marroquíes según el plan.",
    ],
    faq: [
      {
        q: "¿La eSIM de Marruecos incluye llamadas?",
        a: "No. Los planes son solo de datos. Mantén tu SIM principal para llamadas y SMS, y usa WhatsApp con datos móviles.",
      },
      {
        q: "¿Cuándo debo instalarla?",
        a: "Instálala con Wi‑Fi antes del vuelo o en el aeropuerto. Activa los datos de la eSIM al aterrizar; la validez suele empezar con la primera conexión en Marruecos.",
      },
      {
        q: "¿Funciona en Marrakech, Fez y la costa?",
        a: "Sí — cobertura nacional a través de redes asociadas. Revisa la red de cada plan antes de pagar.",
      },
    ],
  },
  it: {
    metaTitle: "eSIM Marocco da {price} — QR istantaneo",
    metaDescription:
      "Acquista una eSIM per il Marocco da {price}. QR immediato, dati prepagati per Marrakech, Casablanca, Fes e oltre. Niente roaming, tieni il tuo numero.",
    tipsTitle: "Perché scegliere un'eSIM per il Marocco",
    tips: [
      "Evita la coda SIM in aeroporto — installa prima di atterrare.",
      "Mappe, ride-hailing e pagamenti senza roaming costoso.",
      "Solo dati: tieni il numero abituale per chiamate e WhatsApp.",
      "Copertura sulle principali reti marocchine a seconda del piano.",
    ],
    faq: [
      {
        q: "L'eSIM Marocco include le chiamate?",
        a: "No. I piani sono solo dati. Tieni la SIM principale per chiamate e SMS e usa WhatsApp sui dati mobili.",
      },
      {
        q: "Quando installarla?",
        a: "Installala in Wi‑Fi prima del volo o in aeroporto. Attiva i dati sull'eSIM all'arrivo; la validità di solito inizia alla prima connessione in Marocco.",
      },
      {
        q: "Funziona a Marrakech, Fes e sulla costa?",
        a: "Sì — copertura nazionale su reti partner. Controlla la rete di ogni piano prima di pagare.",
      },
    ],
  },
  de: {
    metaTitle: "eSIM Marokko ab {price} — Sofort-QR",
    metaDescription:
      "eSIM für Marokko ab {price} kaufen. Sofortige QR-Lieferung, Prepaid-Daten für Marrakesch, Casablanca, Fes und mehr. Kein Roaming, Nummer behalten.",
    tipsTitle: "Warum eine eSIM für Marokko",
    tips: [
      "Keine SIM-Warteschlange am Flughafen — vor der Landung installieren.",
      "Karten, Ride-Hailing und Payments ohne teures Roaming.",
      "Nur Daten: Ihre Nummer bleibt für Anrufe und WhatsApp.",
      "Abdeckung über große marokkanische Netze je nach Tarif.",
    ],
    faq: [
      {
        q: "Enthält die Marokko-eSIM Anrufe?",
        a: "Nein. Unsere Tarife sind nur Daten. Behalten Sie Ihre Haupt-SIM für Anrufe/SMS und nutzen Sie WhatsApp über mobile Daten.",
      },
      {
        q: "Wann installieren?",
        a: "Per WLAN vor dem Flug oder am Flughafen. Mobilfunkdaten der eSIM bei Ankunft aktivieren; die Laufzeit startet meist mit der ersten Verbindung in Marokko.",
      },
      {
        q: "Funktioniert sie in Marrakesch, Fes und an der Küste?",
        a: "Ja — landesweite Abdeckung über Partnernetze. Prüfen Sie die Netzangabe jedes Tarifs vor dem Kauf.",
      },
    ],
  },
  nl: {
    metaTitle: "eSIM Marokko vanaf {price} — Directe QR",
    metaDescription:
      "Koop een eSIM voor Marokko vanaf {price}. Directe QR-levering, prepaid data voor Marrakech, Casablanca, Fes en meer. Geen roaming, houd je nummer.",
    tipsTitle: "Waarom een eSIM voor Marokko",
    tips: [
      "Sla de SIM-rij op het vliegveld over — installeer vóór landing.",
      "Kaarten, ride-hailing en betalingen zonder dure roaming.",
      "Alleen data: houd je nummer voor bellen en WhatsApp.",
      "Dekking via grote Marokkaanse netwerken, afhankelijk van het plan.",
    ],
    faq: [
      {
        q: "Inclusief bellen?",
        a: "Nee. Onze Marokko-plannen zijn alleen data. Houd je hoofd-SIM voor bellen/sms en gebruik WhatsApp via mobiele data.",
      },
      {
        q: "Wanneer installeren?",
        a: "Op wifi vóór je vlucht of op het vliegveld. Zet mobiele data op de eSIM bij aankomst; geldigheid start meestal bij de eerste verbinding in Marokko.",
      },
      {
        q: "Werkt het in Marrakech, Fes en aan de kust?",
        a: "Ja — landelijke dekking via partnernetwerken. Check het netwerk per plan vóór je betaalt.",
      },
    ],
  },
};

const france: Record<Locale, DestinationSeoCopy> = {
  en: {
    metaTitle: "eSIM France from {price} — Instant QR",
    metaDescription:
      "Buy an eSIM for France from {price}. Instant QR delivery, prepaid data for Paris, Lyon, Nice and nationwide. No roaming fees, keep your number.",
    tipsTitle: "Why travellers pick an eSIM for France",
    tips: [
      "Land at CDG or Orly already online — no kiosk, no French paperwork.",
      "Navigate the Métro, book trains and pay contactless without roaming bills.",
      "Data-only eSIM: keep your home number for calls and WhatsApp.",
      "Plans run on major French networks (e.g. Orange, SFR) depending on the offer.",
    ],
    faq: [
      {
        q: "Does the France eSIM include calls?",
        a: "No. Our France plans are data-only. Keep your primary SIM for calls and SMS; use WhatsApp or FaceTime over mobile data.",
      },
      {
        q: "When should I install the eSIM?",
        a: "Install on Wi-Fi before your flight or at the airport. Switch mobile data to the France eSIM when you land; validity usually starts at first connection in France.",
      },
      {
        q: "Will it work outside Paris?",
        a: "Yes — coverage is nationwide on partner networks. Check the network line on each plan before you pay.",
      },
    ],
  },
  fr: {
    metaTitle: "eSIM France dès {price} — QR instantané",
    metaDescription:
      "Achetez une eSIM France dès {price}. QR code immédiat, forfaits data pour Paris, Lyon, Nice et toute la France. Sans roaming, gardez votre numéro.",
    tipsTitle: "Pourquoi prendre une eSIM pour la France",
    tips: [
      "Atterrissez à CDG ou Orly déjà en ligne — pas de file, pas de paperasse.",
      "Métro, trains et paiements sans facture d'itinérance.",
      "eSIM data uniquement : gardez votre numéro pour les appels et WhatsApp.",
      "Forfaits sur les grands réseaux français (ex. Orange, SFR) selon l'offre.",
    ],
    faq: [
      {
        q: "L'eSIM France inclut-elle les appels ?",
        a: "Non. Nos forfaits France sont data only. Gardez votre SIM principale pour les appels et SMS ; utilisez WhatsApp ou FaceTime via les données.",
      },
      {
        q: "Quand installer l'eSIM ?",
        a: "Installez-la en Wi-Fi avant le vol ou à l'aéroport. Activez les données sur l'eSIM France à l'arrivée ; la validité démarre en général à la première connexion en France.",
      },
      {
        q: "Ça marche hors de Paris ?",
        a: "Oui — couverture nationale via des réseaux partenaires. Vérifiez la ligne réseau de chaque forfait avant de payer.",
      },
    ],
  },
  es: {
    metaTitle: "eSIM Francia desde {price} — QR al instante",
    metaDescription:
      "Compra una eSIM para Francia desde {price}. Entrega instantánea por QR, datos prepago para París, Lyon, Niza y todo el país. Sin roaming, conserva tu número.",
    tipsTitle: "Por qué elegir una eSIM para Francia",
    tips: [
      "Aterriza en CDG u Orly ya online — sin cola ni trámites.",
      "Metro, trenes y pagos sin facturas de roaming.",
      "Solo datos: conserva tu número para llamadas y WhatsApp.",
      "Planes en las principales redes francesas (p. ej. Orange, SFR) según la oferta.",
    ],
    faq: [
      {
        q: "¿La eSIM de Francia incluye llamadas?",
        a: "No. Los planes son solo de datos. Mantén tu SIM principal para llamadas y SMS; usa WhatsApp o FaceTime con datos móviles.",
      },
      {
        q: "¿Cuándo debo instalarla?",
        a: "Instálala con Wi‑Fi antes del vuelo o en el aeropuerto. Activa los datos de la eSIM al aterrizar; la validez suele empezar con la primera conexión en Francia.",
      },
      {
        q: "¿Funciona fuera de París?",
        a: "Sí — cobertura nacional en redes asociadas. Revisa la red de cada plan antes de pagar.",
      },
    ],
  },
  it: {
    metaTitle: "eSIM Francia da {price} — QR istantaneo",
    metaDescription:
      "Acquista una eSIM per la Francia da {price}. QR immediato, dati prepagati per Parigi, Lione, Nizza e tutto il paese. Niente roaming, tieni il tuo numero.",
    tipsTitle: "Perché scegliere un'eSIM per la Francia",
    tips: [
      "Atterra a CDG o Orly già online — niente code né pratiche.",
      "Metro, treni e pagamenti senza costi di roaming.",
      "Solo dati: tieni il numero abituale per chiamate e WhatsApp.",
      "Piani sulle principali reti francesi (es. Orange, SFR) a seconda dell'offerta.",
    ],
    faq: [
      {
        q: "L'eSIM Francia include le chiamate?",
        a: "No. I piani sono solo dati. Tieni la SIM principale per chiamate e SMS; usa WhatsApp o FaceTime sui dati mobili.",
      },
      {
        q: "Quando installarla?",
        a: "Installala in Wi‑Fi prima del volo o in aeroporto. Attiva i dati sull'eSIM all'arrivo; la validità di solito inizia alla prima connessione in Francia.",
      },
      {
        q: "Funziona fuori Parigi?",
        a: "Sì — copertura nazionale su reti partner. Controlla la rete di ogni piano prima di pagare.",
      },
    ],
  },
  de: {
    metaTitle: "eSIM Frankreich ab {price} — Sofort-QR",
    metaDescription:
      "eSIM für Frankreich ab {price} kaufen. Sofortige QR-Lieferung, Prepaid-Daten für Paris, Lyon, Nizza und landesweit. Kein Roaming, Nummer behalten.",
    tipsTitle: "Warum eine eSIM für Frankreich",
    tips: [
      "In CDG oder Orly schon online — keine Warteschlange, kein Papierkram.",
      "Metro, Züge und Payments ohne Roaming-Rechnung.",
      "Nur Daten: Ihre Nummer bleibt für Anrufe und WhatsApp.",
      "Tarife über große französische Netze (z. B. Orange, SFR) je nach Angebot.",
    ],
    faq: [
      {
        q: "Enthält die Frankreich-eSIM Anrufe?",
        a: "Nein. Unsere Tarife sind nur Daten. Behalten Sie Ihre Haupt-SIM für Anrufe/SMS und nutzen Sie WhatsApp oder FaceTime über mobile Daten.",
      },
      {
        q: "Wann installieren?",
        a: "Per WLAN vor dem Flug oder am Flughafen. Mobilfunkdaten der eSIM bei Ankunft aktivieren; die Laufzeit startet meist mit der ersten Verbindung in Frankreich.",
      },
      {
        q: "Funktioniert sie außerhalb von Paris?",
        a: "Ja — landesweite Abdeckung über Partnernetze. Prüfen Sie die Netzangabe jedes Tarifs vor dem Kauf.",
      },
    ],
  },
  nl: {
    metaTitle: "eSIM Frankrijk vanaf {price} — Directe QR",
    metaDescription:
      "Koop een eSIM voor Frankrijk vanaf {price}. Directe QR-levering, prepaid data voor Parijs, Lyon, Nice en landelijk. Geen roaming, houd je nummer.",
    tipsTitle: "Waarom een eSIM voor Frankrijk",
    tips: [
      "Land op CDG of Orly al online — geen rij, geen papierwerk.",
      "Metro, treinen en betalingen zonder roamingfactuur.",
      "Alleen data: houd je nummer voor bellen en WhatsApp.",
      "Plannen op grote Franse netwerken (bijv. Orange, SFR) afhankelijk van het aanbod.",
    ],
    faq: [
      {
        q: "Inclusief bellen?",
        a: "Nee. Onze Frankrijk-plannen zijn alleen data. Houd je hoofd-SIM voor bellen/sms en gebruik WhatsApp of FaceTime via mobiele data.",
      },
      {
        q: "Wanneer installeren?",
        a: "Op wifi vóór je vlucht of op het vliegveld. Zet mobiele data op de eSIM bij aankomst; geldigheid start meestal bij de eerste verbinding in Frankrijk.",
      },
      {
        q: "Werkt het buiten Parijs?",
        a: "Ja — landelijke dekking via partnernetwerken. Check het netwerk per plan vóór je betaalt.",
      },
    ],
  },
};

const spain: Record<Locale, DestinationSeoCopy> = {
  en: {
    metaTitle: "eSIM Spain from {price} — Instant QR",
    metaDescription:
      "Buy an eSIM for Spain from {price}. Instant QR delivery, prepaid data for Madrid, Barcelona, Andalusia and nationwide. No roaming, keep your number.",
    tipsTitle: "Why travellers pick an eSIM for Spain",
    tips: [
      "Land in Madrid or Barcelona already online — skip the SIM counter.",
      "Maps, Renfe / AVE tickets and payments without EU roaming surprises from non-EU SIMs.",
      "Data-only eSIM: keep your usual number for calls and WhatsApp.",
      "Plans on major Spanish networks (e.g. Movistar, Vodafone) depending on the offer.",
    ],
    faq: [
      {
        q: "Does the Spain eSIM include calls?",
        a: "No. Our Spain plans are data-only. Keep your primary SIM for calls and SMS; use WhatsApp or similar over mobile data.",
      },
      {
        q: "When should I install the eSIM?",
        a: "Install on Wi-Fi before your flight or at the airport. Switch mobile data to the Spain eSIM when you land; validity usually starts at first connection in Spain.",
      },
      {
        q: "Will it work on the islands and Costa del Sol?",
        a: "Yes — coverage is nationwide on partner networks, including popular tourist regions. Check the network line on each plan before you pay.",
      },
    ],
  },
  fr: {
    metaTitle: "eSIM Espagne dès {price} — QR instantané",
    metaDescription:
      "Achetez une eSIM Espagne dès {price}. QR code immédiat, forfaits data pour Madrid, Barcelone, l'Andalousie et toute l'Espagne. Sans roaming, gardez votre numéro.",
    tipsTitle: "Pourquoi prendre une eSIM pour l'Espagne",
    tips: [
      "Atterrissez à Madrid ou Barcelone déjà en ligne — sautez le comptoir SIM.",
      "Maps, billets Renfe / AVE et paiements sans surprise d'itinérance.",
      "eSIM data uniquement : gardez votre numéro pour les appels et WhatsApp.",
      "Forfaits sur les grands réseaux espagnols (ex. Movistar, Vodafone) selon l'offre.",
    ],
    faq: [
      {
        q: "L'eSIM Espagne inclut-elle les appels ?",
        a: "Non. Nos forfaits Espagne sont data only. Gardez votre SIM principale pour les appels et SMS ; utilisez WhatsApp via les données.",
      },
      {
        q: "Quand installer l'eSIM ?",
        a: "Installez-la en Wi-Fi avant le vol ou à l'aéroport. Activez les données sur l'eSIM Espagne à l'arrivée ; la validité démarre en général à la première connexion en Espagne.",
      },
      {
        q: "Ça marche aux Baléares et sur la Costa del Sol ?",
        a: "Oui — couverture nationale via des réseaux partenaires, y compris les zones touristiques. Vérifiez la ligne réseau de chaque forfait avant de payer.",
      },
    ],
  },
  es: {
    metaTitle: "eSIM España desde {price} — QR al instante",
    metaDescription:
      "Compra una eSIM para España desde {price}. Entrega instantánea por QR, datos prepago para Madrid, Barcelona, Andalucía y todo el país. Sin roaming, conserva tu número.",
    tipsTitle: "Por qué elegir una eSIM para España",
    tips: [
      "Aterriza en Madrid o Barcelona ya online — sin cola en el mostrador SIM.",
      "Mapas, Renfe / AVE y pagos sin sorpresas de roaming.",
      "Solo datos: conserva tu número para llamadas y WhatsApp.",
      "Planes en las principales redes españolas (p. ej. Movistar, Vodafone) según la oferta.",
    ],
    faq: [
      {
        q: "¿La eSIM de España incluye llamadas?",
        a: "No. Los planes son solo de datos. Mantén tu SIM principal para llamadas y SMS; usa WhatsApp con datos móviles.",
      },
      {
        q: "¿Cuándo debo instalarla?",
        a: "Instálala con Wi‑Fi antes del vuelo o en el aeropuerto. Activa los datos de la eSIM al aterrizar; la validez suele empezar con la primera conexión en España.",
      },
      {
        q: "¿Funciona en islas y Costa del Sol?",
        a: "Sí — cobertura nacional en redes asociadas, incluidas zonas turísticas. Revisa la red de cada plan antes de pagar.",
      },
    ],
  },
  it: {
    metaTitle: "eSIM Spagna da {price} — QR istantaneo",
    metaDescription:
      "Acquista una eSIM per la Spagna da {price}. QR immediato, dati prepagati per Madrid, Barcellona, Andalusia e tutto il paese. Niente roaming, tieni il tuo numero.",
    tipsTitle: "Perché scegliere un'eSIM per la Spagna",
    tips: [
      "Atterra a Madrid o Barcellona già online — niente coda al bancone SIM.",
      "Mappe, Renfe / AVE e pagamenti senza sorprese di roaming.",
      "Solo dati: tieni il numero abituale per chiamate e WhatsApp.",
      "Piani sulle principali reti spagnole (es. Movistar, Vodafone) a seconda dell'offerta.",
    ],
    faq: [
      {
        q: "L'eSIM Spagna include le chiamate?",
        a: "No. I piani sono solo dati. Tieni la SIM principale per chiamate e SMS; usa WhatsApp sui dati mobili.",
      },
      {
        q: "Quando installarla?",
        a: "Installala in Wi‑Fi prima del volo o in aeroporto. Attiva i dati sull'eSIM all'arrivo; la validità di solito inizia alla prima connessione in Spagna.",
      },
      {
        q: "Funziona sulle isole e sulla Costa del Sol?",
        a: "Sì — copertura nazionale su reti partner, comprese le zone turistiche. Controlla la rete di ogni piano prima di pagare.",
      },
    ],
  },
  de: {
    metaTitle: "eSIM Spanien ab {price} — Sofort-QR",
    metaDescription:
      "eSIM für Spanien ab {price} kaufen. Sofortige QR-Lieferung, Prepaid-Daten für Madrid, Barcelona, Andalusien und landesweit. Kein Roaming, Nummer behalten.",
    tipsTitle: "Warum eine eSIM für Spanien",
    tips: [
      "In Madrid oder Barcelona schon online — keine SIM-Warteschlange.",
      "Karten, Renfe / AVE und Payments ohne Roaming-Überraschungen.",
      "Nur Daten: Ihre Nummer bleibt für Anrufe und WhatsApp.",
      "Tarife über große spanische Netze (z. B. Movistar, Vodafone) je nach Angebot.",
    ],
    faq: [
      {
        q: "Enthält die Spanien-eSIM Anrufe?",
        a: "Nein. Unsere Tarife sind nur Daten. Behalten Sie Ihre Haupt-SIM für Anrufe/SMS und nutzen Sie WhatsApp über mobile Daten.",
      },
      {
        q: "Wann installieren?",
        a: "Per WLAN vor dem Flug oder am Flughafen. Mobilfunkdaten der eSIM bei Ankunft aktivieren; die Laufzeit startet meist mit der ersten Verbindung in Spanien.",
      },
      {
        q: "Funktioniert sie auf den Inseln und an der Costa del Sol?",
        a: "Ja — landesweite Abdeckung über Partnernetze, inklusive Touristenregionen. Prüfen Sie die Netzangabe jedes Tarifs vor dem Kauf.",
      },
    ],
  },
  nl: {
    metaTitle: "eSIM Spanje vanaf {price} — Directe QR",
    metaDescription:
      "Koop een eSIM voor Spanje vanaf {price}. Directe QR-levering, prepaid data voor Madrid, Barcelona, Andalusië en landelijk. Geen roaming, houd je nummer.",
    tipsTitle: "Waarom een eSIM voor Spanje",
    tips: [
      "Land in Madrid of Barcelona al online — sla de SIM-balie over.",
      "Kaarten, Renfe / AVE en betalingen zonder roamingverrassingen.",
      "Alleen data: houd je nummer voor bellen en WhatsApp.",
      "Plannen op grote Spaanse netwerken (bijv. Movistar, Vodafone) afhankelijk van het aanbod.",
    ],
    faq: [
      {
        q: "Inclusief bellen?",
        a: "Nee. Onze Spanje-plannen zijn alleen data. Houd je hoofd-SIM voor bellen/sms en gebruik WhatsApp via mobiele data.",
      },
      {
        q: "Wanneer installeren?",
        a: "Op wifi vóór je vlucht of op het vliegveld. Zet mobiele data op de eSIM bij aankomst; geldigheid start meestal bij de eerste verbinding in Spanje.",
      },
      {
        q: "Werkt het op de eilanden en Costa del Sol?",
        a: "Ja — landelijke dekking via partnernetwerken, inclusief toeristische regio's. Check het netwerk per plan vóór je betaalt.",
      },
    ],
  },
};

const BY_SLUG: Record<string, Record<Locale, DestinationSeoCopy>> = {
  morocco,
  france,
  spain,
};

export function getDestinationSeo(slug: string, locale: Locale): DestinationSeoCopy | null {
  return BY_SLUG[slug]?.[locale] ?? null;
}
