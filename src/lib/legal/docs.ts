import { COMPANY } from "./company";

export type LegalDocId = "terms" | "privacy" | "refund" | "notices";

export interface LegalSection {
  title: string;
  body: string[];
}

export interface LegalDoc {
  id: LegalDocId;
  title: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
}

const updated = "12 December 2026";

function p(...paragraphs: string[]): string[] {
  return paragraphs;
}

export const LEGAL_DOCS: Record<LegalDocId, LegalDoc> = {
  terms: {
    id: "terms",
    title: "Terms of Use (CGU)",
    summary: "Rules for buying and using OneSIM VIP travel eSIMs.",
    updated,
    sections: [
      {
        title: "1. Who we are",
        body: p(
          `${COMPANY.brand} (« we », « us ») operates the website ${COMPANY.domain}. Legal entity: ${COMPANY.legalName}, ${COMPANY.legalForm}, country of incorporation: ${COMPANY.country}.`,
          `Contact (email only — no public street address): ${COMPANY.supportEmail}`,
        ),
      },
      {
        title: "2. Service",
        body: p(
          "We sell prepaid data-only eSIM profiles for travel worldwide (country, regional or global plans). Profiles are delivered digitally (QR code / LPA activation string / install link) after successful payment.",
          "Our eSIMs do not include traditional voice calls or SMS from a mobile number, unless a specific plan explicitly states otherwise. Keep your primary SIM for calls and SMS.",
          `Wholesale connectivity is provided via ${COMPANY.wholesaleProvider}. Network coverage, speeds and fair-use rules depend on the destination plan you purchase.`,
        ),
      },
      {
        title: "3. Compatibility & customer duties",
        body: p(
          "You must use an unlocked, eSIM-compatible device. You are responsible for checking compatibility (for example by dialling *#06# and confirming an EID) before purchase.",
          "You must not resell profiles without authorisation, abuse networks, or use the service for unlawful purposes. An eSIM profile can typically be installed only once — keep your delivery page or a secure copy of the QR / activation data.",
        ),
      },
      {
        title: "4. Orders, prices & payment",
        body: p(
          `Prices are shown in ${COMPANY.refund.currency} and are due in full at checkout. Payment is processed by ${COMPANY.paymentProcessor}; we do not store full card numbers.`,
          "An order is confirmed when payment succeeds. Digital delivery then starts automatically. Delivery times are usually seconds, but may take longer if the wholesale provider is delayed.",
        ),
      },
      {
        title: "5. Activation & validity",
        body: p(
          "Validity generally starts when the eSIM first connects to a covered network (or on first install, depending on the package’s activeType). Unused profiles may expire after a provider-defined unused validity window.",
          "Data allowances and validity days are those shown on the plan page at purchase.",
        ),
      },
      {
        title: "6. Right of withdrawal (EU / EEA consumers)",
        body: p(
          "Under the EU Consumer Rights Directive, digital content supplied immediately with your prior express consent may mean you lose the 14-day withdrawal right once performance begins.",
          "By completing checkout and receiving an eSIM profile, you request immediate supply of digital content. Where mandatory local law still grants a withdrawal right for unused profiles, our Refund Policy applies.",
        ),
      },
      {
        title: "7. Liability",
        body: p(
          "We aim for continuous availability but do not guarantee uninterrupted coverage, maximum speeds, or operation in every location (aircraft, tunnels, remote areas, network outages).",
          "To the fullest extent permitted by law, our liability is limited to the amount paid for the affected order. Nothing excludes liability that cannot be limited under applicable law (including mandatory Moroccan, EU or other consumer protections).",
        ),
      },
      {
        title: "8. Governing law",
        body: p(
          `These terms are governed by the laws of ${COMPANY.governingLaw}, without prejudice to mandatory consumer protections that apply in your country of residence (including EU/EEA and Moroccan consumer law).`,
          `Disputes: ${COMPANY.courts}, subject to mandatory jurisdiction rules for consumers.`,
        ),
      },
    ],
  },

  privacy: {
    id: "privacy",
    title: "Privacy Policy",
    summary: "How we process personal data under GDPR, Moroccan Law 09-08 and related rules.",
    updated,
    sections: [
      {
        title: "1. Controllers & contacts",
        body: p(
          `Data controller: ${COMPANY.legalName} (${COMPANY.brand}).`,
          `Privacy contact (email only — no public street address): ${COMPANY.privacyEmail}`,
        ),
      },
      {
        title: "2. Legal frameworks we respect",
        body: p(
          "European Union / EEA — Regulation (EU) 2016/679 (GDPR) and ePrivacy rules where applicable.",
          "Morocco — Law 09-08 on the protection of individuals with regard to the processing of personal data, and related CNDP guidance.",
          "International — we apply appropriate safeguards when data is transferred outside your country (contracts, provider security standards, need-to-know access).",
        ),
      },
      {
        title: "3. Data we process",
        body: p(
          "Account / order data: email (if provided), order identifiers, locale, destination and plan selected, payment status from Stripe (we do not store full PAN data).",
          "Technical data: IP address, device/browser type, basic logs needed for security and fraud prevention.",
          "eSIM fulfilment data: wholesale order numbers, ICCID / activation material as required to deliver and support your eSIM.",
        ),
      },
      {
        title: "4. Purposes & legal bases",
        body: p(
          "Contract performance — process payment, issue the eSIM, provide support.",
          "Legitimate interests — secure the site, prevent abuse, improve reliability (balanced against your rights).",
          "Legal obligations — accounting, tax, responding to lawful requests.",
          "Consent — where required for non-essential cookies or marketing (you may withdraw at any time).",
        ),
      },
      {
        title: "5. Recipients & processors",
        body: p(
          `${COMPANY.paymentProcessor} — payment processing.`,
          `${COMPANY.wholesaleProvider} — eSIM provisioning.`,
          "Hosting / infrastructure providers operating our website and APIs.",
          "We do not sell your personal data.",
        ),
      },
      {
        title: "6. Retention",
        body: p(
          "Order and billing records: kept as required by commercial and tax law (often up to 10 years depending on jurisdiction).",
          "Support correspondence: typically up to 24 months after closure.",
          "Server logs: shorter windows unless needed for security investigations.",
        ),
      },
      {
        title: "7. Your rights",
        body: p(
          "GDPR / similar laws: access, rectification, erasure, restriction, portability, objection, and complaint to a supervisory authority.",
          "Morocco (Law 09-08): rights of access, rectification and opposition as provided by law; you may also contact the CNDP.",
          `To exercise rights: email ${COMPANY.privacyEmail} with enough detail to identify your request. We may need to verify your identity.`,
        ),
      },
      {
        title: "8. Security & children",
        body: p(
          "We use HTTPS, access controls and processor agreements. No method of transmission is 100% secure.",
          "The service is intended for adults (18+) or minors only with guardian involvement where local law requires it.",
        ),
      },
    ],
  },

  refund: {
    id: "refund",
    title: "Refund & Cancellation Policy",
    summary: "When we can cancel an eSIM and refund you — aligned with our wholesale API.",
    updated,
    sections: [
      {
        title: "1. Principle",
        body: p(
          "eSIMs are digital goods delivered immediately after payment. Refunds depend on whether the profile is still unused and not installed, because our wholesale provider only allows automatic cancellation in that state.",
        ),
      },
      {
        title: "2. What our API allows (eSIM Access)",
        body: p(
          "Cancel / refund via API is available only while the eSIM is unused and not yet installed on a device (typical statuses: profile issued / released, not activated).",
          "Once the eSIM is installed or activated on a handset, automatic cancellation through the Cancel API is no longer available.",
          "Activated profiles: no automatic refund. Exceptional cases (documented network failure on arrival, duplicate charge, etc.) are handled manually by support and are not guaranteed.",
        ),
      },
      {
        title: "3. Our customer promise",
        body: p(
          `If your eSIM has not been installed and has not consumed data, contact us within ${COMPANY.refund.unusedCancelHours / 24} days of purchase at ${COMPANY.supportEmail} with your order / session reference and ICCID if you have it.`,
          "If cancellation succeeds with the provider, we refund the retail amount paid (via the original Stripe payment method) within a normal banking timeframe after the wholesale cancel is confirmed.",
          "If the profile was already installed or used, we cannot offer a standard refund. We may still help with support guidance.",
        ),
      },
      {
        title: "4. Non-refundable situations",
        body: p(
          "Wrong destination chosen by mistake after the eSIM was installed.",
          "Incompatible or carrier-locked phone (please check compatibility before buying).",
          "Partial data use, expired validity, or local network congestion / coverage gaps outside our control.",
          "Force majeure and third-party network outages.",
        ),
      },
      {
        title: "5. How to request a refund",
        body: p(
          `Email ${COMPANY.supportEmail} with: order date, payment email / Stripe reference or success-page session id, destination plan, and whether you already scanned/installed the QR.`,
          "We will check fulfilment status with the provider before confirming any refund.",
        ),
      },
      {
        title: "6. Chargebacks",
        body: p(
          "Please contact us before opening a chargeback so we can resolve the case faster. Unjustified chargebacks may lead to order blocks.",
        ),
      },
    ],
  },

  notices: {
    id: "notices",
    title: "Legal Notices",
    summary: "Publisher details and compliance notes (EU, international, Morocco).",
    updated,
    sections: [
      {
        title: "1. Publisher",
        body: p(
          `Brand: ${COMPANY.brand}`,
          `Legal name: ${COMPANY.legalName}`,
          `Legal form: ${COMPANY.legalForm}`,
          `Country of incorporation: ${COMPANY.country}`,
          `Website: ${COMPANY.siteUrl}`,
          `Support email: ${COMPANY.supportEmail}`,
          "No public physical / postal address is published on this website. Contact us by email.",
        ),
      },
      {
        title: "2. Morocco identifiers",
        body: p(
          `ICE: ${COMPANY.moroccoIds.ice}`,
          `IF: ${COMPANY.moroccoIds.if}`,
          `RC: ${COMPANY.moroccoIds.rc}`,
          `Patente: ${COMPANY.moroccoIds.patente}`,
          "Personal data processing in Morocco is framed by Law 09-08. Where required, processing will be declared / authorised with the CNDP.",
        ),
      },
      {
        title: "3. European Union",
        body: p(
          `EU VAT number (if applicable): ${COMPANY.vatEu}`,
          "For customers in the EU/EEA we honour mandatory consumer information, GDPR transparency, and rules on digital content supply.",
          "Online dispute resolution (EU): consumers may use the European ODR platform at https://ec.europa.eu/consumers/odr/",
        ),
      },
      {
        title: "4. International",
        body: p(
          "The service is offered worldwide where technically available. Local telecom rules, customs and travel restrictions remain your responsibility.",
          "Sanctions and export-control rules may prevent sales to certain territories or persons; we may refuse or cancel orders to comply.",
        ),
      },
      {
        title: "5. Hosting & technical partners",
        body: p(
          `Payments: ${COMPANY.paymentProcessor}.`,
          `eSIM wholesale: ${COMPANY.wholesaleProvider}.`,
          "Hosting provider details: [À COMPLÉTER — hébergeur et contact, sans adresse postale publique sur le site].",
        ),
      },
      {
        title: "6. Intellectual property",
        body: p(
          `Content, trademarks and visuals on ${COMPANY.domain} are protected. You may not copy or reuse them without written permission, except for personal non-commercial viewing.`,
        ),
      },
    ],
  },
};

export const LEGAL_NAV: Array<{ id: LegalDocId; href: string }> = [
  { id: "terms", href: "/legal/terms" },
  { id: "privacy", href: "/legal/privacy" },
  { id: "refund", href: "/legal/refund" },
  { id: "notices", href: "/legal/notices" },
];
