import { DestinationData } from "./types";

export interface SchengenConfig {
  country: string;
  countryCode: string;
  slug: string;
  price: string;
  vacPartner: string; // e.g. "VFS Global", "BLS International", "GVCW"
  officialPortal: string; // e.g. "France-Visas", "VIDEX", "ApplyVisa", "BLS Portal"
  officialSources: { title: string; url: string; authority: string }[];
  titleLines: string[];
  supportingText: string;
  bgImage: string;
  carouselImages: { src: string; location: string }[];
  cardTitle: string;
  specificChecklist: string[];
  portalStepDetail: string;
  jurisdictionNote: string;
  faqs?: { q: string; a: string }[];
}

export function buildSchengenDestination(config: SchengenConfig): DestinationData {
  const isHub = config.slug === "europe" || config.slug === "europe-schengen";
  const defaultFaqs = [
    {
      q: `What is the 90/180 rule for a ${config.country} Schengen visa?`,
      a: "A standard Uniform Schengen Visa (Type C) allows you to stay in the Schengen Area for up to 90 days within any 180-day rolling period across all 29 member states.",
    },
    {
      q: `Can I visit other European countries with a ${config.country} visa?`,
      a: `Yes! A Schengen visa issued by ${config.country} grants border-free travel across all 29 European Schengen member states, provided ${config.country} is your main destination or first point of entry.`,
    },
    {
      q: "What travel medical insurance is required?",
      a: "Mandatory travel medical insurance with minimum coverage of €30,000 (valid across all Schengen countries) covering emergency medical care and repatriation is strictly required.",
    },
    {
      q: `Where do Indian passport holders submit documents for ${config.country}?`,
      a: `Applications and biometric fingerprints are lodged through authorized ${config.vacPartner} application centres across major Indian cities.`,
    },
  ];

  return {
    country: config.country,
    countryCode: config.countryCode,
    slug: config.slug,
    visaType: isHub ? "Uniform Schengen Visa (Type C)" : `${config.country} Schengen Visa (Type C)`,
    price: config.price,
    lastVerified: "2026-09-01",
    hasInterview: false,
    officialSources: config.officialSources,
    hero: {
      eyebrow: "SCHENGEN VISA",
      titleLines: config.titleLines,
      supportingText: config.supportingText,
      bgImage: config.bgImage,
      carouselImages: config.carouselImages,
      cardTitle: config.cardTitle,
      checklist: config.specificChecklist,
      quickInfo: [
        { icon: "file", label: "Visa Type", value: "Schengen (C)" },
        { icon: "calendar", label: "Length of Stay", value: "Up to 90 Days" },
        { icon: "clock", label: "Processing Time", value: "2–4 Weeks" },
        { icon: "mapPin", label: "Zone", value: "29 Countries" },
      ],
    },
    snapshot: {
      title: `${config.country.toUpperCase()} VISA PROCESS`,
      subtitle: `The verified steps to obtain your Schengen Visa for ${config.country} via ${config.vacPartner}.`,
      badge: `${config.country.toUpperCase()} SCHENGEN VISA`,
      cards: [
        {
          number: "/01",
          category: "RULE",
          title: "MAIN DESTINATION",
          badge: "SCHENGEN PROTOCOL",
          description: isHub
            ? "Determine your primary Schengen country based on maximum nights spent. If equal, apply at your first country of entry."
            : `Confirm that ${config.country} is your primary Schengen destination (where you spend the maximum nights).`,
          iconType: "globe",
        },
        {
          number: "/02",
          category: "PORTAL",
          title: "FORM FILING",
          badge: config.officialPortal,
          description: config.portalStepDetail,
          iconType: "form",
        },
        {
          number: "/03",
          category: "SUBMISSION",
          title: "VAC BIOMETRICS",
          badge: config.vacPartner,
          description: `Attend your appointment at ${config.vacPartner} in India to submit original passports, full document file, and register digital fingerprints.`,
          iconType: "fingerprint",
        },
        {
          number: "/04",
          category: "DECISION",
          title: "PASSPORT STAMP",
          badge: "29 COUNTRIES",
          description: `The diplomatic mission of ${config.country} evaluates your file (typically 15 calendar days). Collect your stamped passport ready for Europe.`,
          iconType: "approval",
        },
      ],
      disclaimer:
        "Visa decisions, single/multiple entry status, and duration are at the sole discretion of the consular authority.",
    },
    journey: {
      title: "FROM APPLICATION TO APPROVAL",
      subtitle: "Every step handled. Every detail reviewed.",
      steps: [
        {
          number: "01",
          title: "UNDERSTAND",
          description: `We evaluate your full European itinerary, multi-country train/flight routes, and hotel reservations to establish that ${config.country} is legally your main destination under EU Schengen Article 5.`,
          tip: "OUR GUIDANCE: Applying to the incorrect Schengen state results in immediate refusal under Schengen rules.",
        },
        {
          number: "02",
          title: "REVIEW",
          description:
            "We audit your complete dossier: 3-month ITR returns, 6-month stamped bank statements, employer leave NOC, and verify that your travel health insurance meets the mandatory €30,000 threshold.",
          tip: "OUR GUIDANCE: Schengen consulates scrutinize steady monthly income and sufficient liquid funds to sustain daily living costs.",
        },
        {
          number: "03",
          title: "APPLICATION & PORTAL",
          description: `We complete the official electronic visa form via ${config.officialPortal}, verify all personal information, and generate your printable barcoded submission pack.`,
          tip: "OUR GUIDANCE: Details on the visa form must match your flight reservations and accommodation dates precisely.",
        },
        {
          number: "04",
          title: "APPOINTMENT & BIOMETRICS",
          description: `We book your biometric submission slot at the designated ${config.vacPartner} application centre in India and assemble your physical file in prescribed consular order.`,
          tip: "OUR GUIDANCE: Biometric fingerprints are captured under the Visa Information System (VIS) and remain valid for 59 months.",
        },
        {
          number: "05",
          title: "DECISION & DISPATCH",
          description: `We monitor your application reference through consular evaluation (standard 15 calendar days) and coordinate the secure delivery of your stamped passport.`,
          tip: "OUR GUIDANCE: Once issued, your visa allows seamless, border-free exploration across all 29 Schengen states.",
        },
      ],
    },
    documents: {
      title: "Required Documents",
      subtitle: `As per ${config.country} Consular Authority & ${config.vacPartner}`,
      authorityNote: `As per ${config.country} Immigration`,
      checklistItems: [
        "ORIGINAL PASSPORT (VALID FOR MINIMUM 3 MONTHS BEYOND SCHENGEN DEPARTURE WITH 2 BLANK PAGES)",
        "ALL PREVIOUS ORIGINAL PASSPORTS (SHOWING HISTORICAL TRAVEL)",
        `COMPLETED & SIGNED ${config.country.toUpperCase()} SCHENGEN VISA APPLICATION FORM`,
        "TWO RECENT BIOMETRIC PHOTOGRAPHS (35X45MM, WHITE BACKGROUND, 80% FACE COVERAGE)",
        "MANDATORY SCHENGEN TRAVEL MEDICAL INSURANCE (MINIMUM €30,000 COVERAGE ACROSS ALL SCHENGEN STATES)",
        "ROUND-TRIP FLIGHT RESERVATIONS & VERIFIABLE HOTEL BOOKINGS / HOST INVITATION",
        "PERSONAL BANK STATEMENTS FOR THE LAST 6 MONTHS (ORIGINAL WITH BANK STAMP & SEAL)",
        "INCOME TAX RETURNS (ITR-V FOR LAST 2-3 ASSESSMENT YEARS)",
        "EMPLOYER LEAVE NOC LETTER WITH 3 MONTHS SALARY SLIPS / BUSINESS REGISTRATION GST PROOF",
        "DETAILED DAY-BY-DAY EUROPEAN TRAVEL ITINERARY & COVER LETTER",
      ],
    },
    verification: {
      badge: "SCHENGEN SUBMISSION GUIDELINES",
      title: "WALK IN PREPARED.",
      subtitle: `Know what to expect at ${config.vacPartner}.`,
      officerLabel: "VO",
      topicLabel: `${config.vacPartner} Checklist`,
      qa: [],
      mistakes: [],
    },
    faq: config.faqs && config.faqs.length > 0 ? config.faqs : defaultFaqs,
  };
}
