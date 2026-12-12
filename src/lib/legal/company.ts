/**
 * Business identity used on legal pages and public contact points.
 * No physical street address is published on the website — contact is by email.
 */
export const COMPANY = {
  brand: "OneSIM VIP",
  domain: "onesim.vip",
  siteUrl: "https://onesim.vip",
  /** ⚠ Raison sociale exacte (ex. « OneSIM VIP SARL ») */
  legalName: "OneSIM VIP",
  /** ⚠ Forme juridique (SARL / SAS / auto-entrepreneur / …) */
  legalForm: "[À COMPLÉTER — forme juridique]",
  /** ⚠ Pays d’immatriculation (sans adresse postale publique) */
  country: "[À COMPLÉTER — pays d’immatriculation]",
  /** ⚠ Identifiants Maroc : ICE, IF, RC, patente */
  moroccoIds: {
    ice: "[À COMPLÉTER — ICE]",
    if: "[À COMPLÉTER — IF]",
    rc: "[À COMPLÉTER — RC]",
    patente: "[À COMPLÉTER — patente]",
  },
  /** ⚠ N° TVA UE si applicable */
  vatEu: "[À COMPLÉTER — N° TVA UE si applicable]",
  supportEmail: "partners@onesim.vip",
  privacyEmail: "partners@onesim.vip",
  /** Wholesale provider (public) */
  wholesaleProvider: "eSIM Access",
  paymentProcessor: "Stripe",
  /** Default governing law until you confirm */
  governingLaw: "Royaume du Maroc",
  courts: "Tribunaux compétents du Maroc",
  /** Refund policy knobs (aligned with eSIM Access cancel API) */
  refund: {
    /** Hours to request cancel of an unused / not-installed eSIM */
    unusedCancelHours: 24 * 14,
    currency: "EUR",
  },
} as const;
