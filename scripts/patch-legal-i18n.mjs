import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = "src/i18n/dictionaries";

const extras = {
  es: {
    faqExtra: [
      {
        q: "¿Necesito Wi-Fi para instalar?",
        a: "Sí: instala la eSIM por Wi-Fi antes de viajar (o en el aeropuerto). Después, los datos móviles funcionan en destino sin Wi-Fi.",
      },
      {
        q: "¿Puedo usar el punto de acceso?",
        a: "La mayoría de nuestros planes permiten hotspot. Si un plan lo restringe, se indica en la página del plan.",
      },
      {
        q: "¿Puedo obtener un reembolso?",
        a: "Las eSIM no usadas ni instaladas suelen poder cancelarse con reembolso. Una vez instalada o activada, no hay reembolso automático. Consulta la Política de reembolso.",
      },
      {
        q: "¿Qué leyes se aplican?",
        a: "Publicamos Términos, Privacidad (RGPD + Ley marroquí 09-08), Avisos legales y Política de reembolso. Sección Legal en el pie de página.",
      },
      {
        q: "¿El pago es seguro?",
        a: "Sí. Los pagos con tarjeta los procesa Stripe. Nunca vemos tu número de tarjeta completo.",
      },
      {
        q: "¿Cómo contacto con soporte?",
        a: "Escribe a support@onesim.vip con tu referencia de pedido o el enlace de la página de éxito, el destino y si la eSIM ya está instalada.",
      },
    ],
    legal: {
      hub: "Legal",
      hubTitle: "Información legal",
      hubSub: "Términos, privacidad, reembolsos y avisos — marcos UE, internacional y marroquí.",
      read: "Leer",
      updated: "Última actualización",
      draftNotice:
        "Algunos identificadores del editor siguen marcados como «por completar». Pídenos una versión PDF firmada si la necesitas.",
      docs: {
        terms: "Condiciones de uso (CGU)",
        privacy: "Política de privacidad",
        refund: "Política de reembolso",
        notices: "Avisos legales",
      },
    },
    legalFooter: "Legal",
  },
  it: {
    faqExtra: [
      {
        q: "Serve il Wi-Fi per installare?",
        a: "Sì: installa la eSIM via Wi-Fi prima del viaggio (o in aeroporto). Poi i dati mobili funzionano a destinazione senza Wi-Fi.",
      },
      {
        q: "Posso usare l'hotspot?",
        a: "La maggior parte dei piani consente l'hotspot. Se un piano lo limita, è indicato nella pagina del piano.",
      },
      {
        q: "Posso ottenere un rimborso?",
        a: "Le eSIM non usate e non installate di solito possono essere annullate con rimborso. Dopo l'installazione o l'attivazione non c'è rimborso automatico. Vedi la Politica di rimborso.",
      },
      {
        q: "Quali leggi si applicano?",
        a: "Pubblichiamo Termini, Privacy (GDPR + legge marocchina 09-08), Note legali e Politica di rimborso. Sezione Legale nel footer.",
      },
      {
        q: "Il pagamento è sicuro?",
        a: "Sì. I pagamenti con carta sono gestiti da Stripe. Non vediamo mai il numero completo della carta.",
      },
      {
        q: "Come contatto il supporto?",
        a: "Scrivi a support@onesim.vip con il riferimento dell'ordine o il link della pagina di successo, la destinazione e se la eSIM è già installata.",
      },
    ],
    legal: {
      hub: "Legale",
      hubTitle: "Informazioni legali",
      hubSub: "Termini, privacy, rimborsi e note — quadri UE, internazionale e marocchino.",
      read: "Leggi",
      updated: "Ultimo aggiornamento",
      draftNotice:
        "Alcuni identificativi dell'editore sono ancora segnati «da completare». Chiedici una versione PDF firmata se serve.",
      docs: {
        terms: "Condizioni d'uso (CGU)",
        privacy: "Informativa sulla privacy",
        refund: "Politica di rimborso",
        notices: "Note legali",
      },
    },
    legalFooter: "Legale",
  },
  de: {
    faqExtra: [
      {
        q: "Brauche ich WLAN zum Installieren?",
        a: "Ja — installieren Sie die eSIM per WLAN vor der Reise (oder am Flughafen). Danach funktioniert mobiles Datennetz am Ziel ohne WLAN.",
      },
      {
        q: "Kann ich Hotspot nutzen?",
        a: "Die meisten Tarife erlauben Hotspot. Einschränkungen stehen auf der Tarifseite.",
      },
      {
        q: "Kann ich eine Erstattung erhalten?",
        a: "Ungenutzte, nicht installierte eSIMs können in der Regel storniert und erstattet werden. Nach Installation/Aktivierung gibt es keine automatische Erstattung. Siehe Erstattungsrichtlinie.",
      },
      {
        q: "Welche Gesetze gelten?",
        a: "Wir veröffentlichen AGB, Datenschutz (DSGVO + marokkanisches Gesetz 09-08), Impressum und Erstattungsrichtlinie. Rubrik Rechtliches in der Fußzeile.",
      },
      {
        q: "Ist die Zahlung sicher?",
        a: "Ja. Kartenzahlungen laufen über Stripe. Wir sehen Ihre vollständige Kartennummer nie.",
      },
      {
        q: "Wie erreiche ich den Support?",
        a: "Mail an support@onesim.vip mit Bestellreferenz oder Success-Link, Reiseziel und Angabe, ob die eSIM schon installiert ist.",
      },
    ],
    legal: {
      hub: "Rechtliches",
      hubTitle: "Rechtliche Informationen",
      hubSub: "AGB, Datenschutz, Erstattungen und Impressum — EU, international und Marokko.",
      read: "Lesen",
      updated: "Zuletzt aktualisiert",
      draftNotice:
        "Einige Herausgeberangaben sind noch mit „zu ergänzen“ markiert. Fordern Sie bei Bedarf eine signierte PDF-Version an.",
      docs: {
        terms: "Nutzungsbedingungen (AGB)",
        privacy: "Datenschutzerklärung",
        refund: "Erstattungsrichtlinie",
        notices: "Impressum",
      },
    },
    legalFooter: "Rechtliches",
  },
  nl: {
    faqExtra: [
      {
        q: "Heb ik wifi nodig om te installeren?",
        a: "Ja — installeer de eSIM via wifi vóór je reis (of op de luchthaven). Daarna werkt mobiele data op bestemming zonder wifi.",
      },
      {
        q: "Kan ik een hotspot gebruiken?",
        a: "De meeste bundels staan hotspot toe. Beperkingen staan op de bundelpagina.",
      },
      {
        q: "Kan ik een terugbetaling krijgen?",
        a: "Ongebruikte, niet-geïnstalleerde eSIM's kunnen meestal worden geannuleerd met terugbetaling. Na installatie/activatie is er geen automatische terugbetaling. Zie het Terugbetalingsbeleid.",
      },
      {
        q: "Welke wetten gelden?",
        a: "We publiceren Voorwaarden, Privacy (AVG + Marokkaanse wet 09-08), Juridische vermeldingen en Terugbetalingsbeleid. Rubriek Juridisch in de footer.",
      },
      {
        q: "Is betalen veilig?",
        a: "Ja. Kaartbetalingen lopen via Stripe. We zien je volledige kaartnummer nooit.",
      },
      {
        q: "Hoe bereik ik support?",
        a: "Mail support@onesim.vip met je orderreferentie of success-paginalink, bestemming en of de eSIM al is geïnstalleerd.",
      },
    ],
    legal: {
      hub: "Juridisch",
      hubTitle: "Juridische informatie",
      hubSub: "Voorwaarden, privacy, terugbetalingen en vermeldingen — EU, internationaal en Marokkaans kader.",
      read: "Lezen",
      updated: "Laatst bijgewerkt",
      draftNotice:
        "Sommige uitgeversgegevens staan nog als «aan te vullen». Vraag ons om een ondertekende PDF indien nodig.",
      docs: {
        terms: "Gebruiksvoorwaarden (CGU)",
        privacy: "Privacybeleid",
        refund: "Terugbetalingsbeleid",
        notices: "Juridische vermeldingen",
      },
    },
    legalFooter: "Juridisch",
  },
};

function q(s) {
  return JSON.stringify(s);
}

for (const [locale, cfg] of Object.entries(extras)) {
  const file = join(dir, `${locale}.ts`);
  let src = readFileSync(file, "utf8");
  if (src.includes("legal: {")) {
    console.log("skip", locale);
    continue;
  }
  const faqEnd = src.lastIndexOf("    ],\n  },\n  footer: {");
  if (faqEnd < 0) throw new Error(`faq end not found ${locale}`);
  const extra = cfg.faqExtra.map((i) => `      {\n        q: ${q(i.q)},\n        a: ${q(i.a)},\n      }`).join(",\n");
  const legalTs = `  },
  legal: {
    hub: ${q(cfg.legal.hub)},
    hubTitle: ${q(cfg.legal.hubTitle)},
    hubSub: ${q(cfg.legal.hubSub)},
    read: ${q(cfg.legal.read)},
    updated: ${q(cfg.legal.updated)},
    draftNotice: ${q(cfg.legal.draftNotice)},
    docs: {
      terms: ${q(cfg.legal.docs.terms)},
      privacy: ${q(cfg.legal.docs.privacy)},
      refund: ${q(cfg.legal.docs.refund)},
      notices: ${q(cfg.legal.docs.notices)},
    },
  },
  footer: {`;
  src = `${src.slice(0, faqEnd)},\n${extra}\n    ],\n${legalTs}${src.slice(faqEnd + "    ],\n  },\n  footer: {".length)}`;
  src = src.replace(/(language: "[^"]+",)\n(\s*)rights:/, `$1\n$2legal: ${q(cfg.legalFooter)},\n$2rights:`);
  writeFileSync(file, src);
  console.log("patched", locale);
}
