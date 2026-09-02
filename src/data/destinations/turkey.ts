import { DestinationData } from "./types";

export const turkeyDestinationData: DestinationData = {
  country: "Turkey",
  countryCode: "TR",
  slug: "turkey",
  visaType: "Turkey Tourist Sticker Visa",
  price: "Rs. 18,850/-",
  lastVerified: "2026-09-01",
  hasInterview: false,
  officialSources: [
    {
      title: "Republic of Türkiye Ministry of Foreign Affairs — Visa Information",
      url: "https://www.mfa.gov.tr/sub.en.mfa?cc4e437c-11b2-4416-8b22-901be3e46c7c",
      authority: "Ministry of Foreign Affairs of Turkey",
    },
    {
      title: "Gateway International (Gateway Globe) India",
      url: "https://gatewayglobe.com/en/india",
      authority: "Authorized Visa Application Partner for Embassy of Turkey",
    },
  ],
  hero: {
    eyebrow: "TURKEY VISA",
    titleLines: ["TURKEY"],
    supportingText:
      "Seamless visa advisory for your Turkey vacation. From Gateway Globe appointment booking to mandatory travel insurance and document lodgement, we guide you end-to-end.",
    bgImage:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=1600&auto=format&fit=crop",
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=600&auto=format&fit=crop",
        location: "Cappadocia Hot Air Balloons, Turkey",
      },
      {
        src: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=600&auto=format&fit=crop",
        location: "Hagia Sophia, Istanbul, Turkey",
      },
      {
        src: "https://images.unsplash.com/photo-1527838832700-5059252407fa?q=80&w=600&auto=format&fit=crop",
        location: "Bosphorus Strait & Blue Mosque",
      },
      {
        src: "https://images.unsplash.com/photo-1570939274717-7eda259b50ed?q=80&w=600&auto=format&fit=crop",
        location: "Pamukkale Travertines, Turkey",
      },
    ],
    cardTitle: "Turkey Tourist Sticker Visa",
    checklist: [
      "e-Visa Eligibility Pre-Screening",
      "Gateway Globe Appointment Scheduling",
      "Mandatory Travel Medical Insurance Audit",
      "Financial Portfolio & Bank Balance Review",
      "End-to-End Application Guidance",
    ],
    quickInfo: [
      { icon: "file", label: "Visa Type", value: "Sticker-visa" },
      { icon: "calendar", label: "Length of Stay", value: "Up to 30-90 Days" },
      { icon: "clock", label: "Processing Time", value: "1–3 Weeks" },
      { icon: "mapPin", label: "Entry", value: "Single / Multiple" },
    ],
  },
  snapshot: {
    title: "TURKEY VISA PROCESS",
    subtitle:
      "The verified steps to secure your Turkey Tourist Visa through Gateway Globe in India.",
    badge: "TURKEY TOURIST VISA",
    cards: [
      {
        number: "/01",
        category: "ELIGIBILITY",
        title: "STREAM CHECK",
        badge: "STICKER VS. E-VISA",
        description:
          "Verify if you qualify for a conditional e-Visa (requires valid US, UK, Schengen, or Ireland visa). Otherwise, prepare for a sticker visa via Gateway International.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "INSURANCE",
        title: "MANDATORY COVER",
        badge: "TRAVEL INSURANCE",
        description:
          "Secure mandatory travel medical insurance with minimum €30,000 / $50,000 coverage valid for Turkey, compliant with Turkish diplomatic regulations.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "SUBMISSION",
        title: "GATEWAY GLOBE",
        badge: "APPLICATION CENTRE",
        description:
          "Attend your scheduled appointment at the designated Gateway International centre in India to submit original passports, financial records, and biometrics.",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "PASSPORT STAMP",
        badge: "STICKER VISA",
        description:
          "The Turkish Embassy / Consulate reviews your file (typically 10–15 business days). Receive your passport with the official Turkish vignette sticker.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Visa decisions and processing timelines are determined exclusively by the Embassy of the Republic of Türkiye in India.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We assess your current passport, international visas, and travel plans to determine whether you qualify for an instant conditional e-Visa or need a standard sticker visa.",
        tip: "OUR GUIDANCE: Indian citizens with valid US, UK, Schengen, or Ireland visas can bypass the physical sticker process.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We review your complete financial documentation: stamped 6-month bank statements showing sufficient liquid balance, 2-year ITR returns, and employment leave approvals.",
        tip: "OUR GUIDANCE: Turkey requires a clean minimum balance of at least ₹1,00,000 per applicant with steady transaction history.",
      },
      {
        number: "03",
        title: "APPLICATION & INSURANCE",
        description:
          "We prepare your formal visa application form, secure Turkish-compliant travel health insurance, and assemble flight and accommodation reservations.",
        tip: "OUR GUIDANCE: Turkish immigration strictly mandates insurance purchased from approved consular providers.",
      },
      {
        number: "04",
        title: "GATEWAY SUBMISSION",
        description:
          "We book your appointment slot at your nearest Gateway International centre across India and prepare your physical submission file with all required photocopies.",
        tip: "OUR GUIDANCE: Gateway International (Gateway Globe) is the exclusive authorized partner in India, not VFS.",
      },
      {
        number: "05",
        title: "DECISION & RETURN",
        description:
          "We track your application until the Turkish diplomatic mission completes review and ensure your stamped passport is safely returned via secure courier.",
        tip: "OUR GUIDANCE: Processing typically takes 10 to 15 working days following physical lodgement.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per Gateway International & Embassy of Turkey",
    authorityNote: "As per Turkey Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (VALID FOR AT LEAST 6 MONTHS FROM TRAVEL DATE WITH 2 BLANK PAGES)",
      "ALL PREVIOUS ORIGINAL PASSPORTS (SHOWING HISTORICAL TRAVEL)",
      "COMPLETED & SIGNED TURKEY VISA APPLICATION FORM",
      "TWO RECENT BIOMETRIC PHOTOGRAPHS (2.5X2.5 INCH / 50X50MM, WHITE BACKGROUND, 80% FACE)",
      "MANDATORY TRAVEL MEDICAL INSURANCE (MINIMUM €30,000 / $50,000 COVERAGE)",
      "CONFIRMED ROUND-TRIP FLIGHT TICKETS & HOTEL ACCOMMODATION BOOKINGS",
      "PERSONAL BANK STATEMENTS (LAST 6 MONTHS, ORIGINAL WITH BANK SEAL & STAMP)",
      "INCOME TAX RETURNS (ITR-V FOR THE LAST 2 ASSESSMENT YEARS)",
      "EMPLOYMENT SALARY SLIPS (LAST 3 MONTHS) & LEAVE NOC LETTER / BUSINESS REGISTRATION GST",
    ],
  },
  verification: {
    badge: "GATEWAY SUBMISSION GUIDELINES",
    title: "WALK IN PREPARED.",
    subtitle: "Know what to expect at Gateway International.",
    officerLabel: "VO",
    topicLabel: "Gateway Globe Checklist",
    qa: [],
    mistakes: [],
  },
  faq: [
    {
      q: "Can Indian citizens get a Turkey e-Visa online?",
      a: "Indian passport holders can obtain a single-entry Turkey e-Visa (valid for 30 days) ONLY if they hold a valid, unexpired visa or residence permit from the USA, UK, Schengen countries, or Ireland. All other Indian passport holders must apply for a sticker visa via Gateway International.",
    },
    {
      q: "Where do Indian applicants submit their Turkey visa documents?",
      a: "Applications in India are processed through Gateway International (Gateway Globe) centres located in major cities including New Delhi, Mumbai, Bengaluru, Chennai, Hyderabad, and Kolkata.",
    },
    {
      q: "Is travel health insurance mandatory for a Turkey visa?",
      a: "Yes. Compulsory travel medical insurance with a minimum coverage of €30,000 or $50,000 is strictly mandatory and must cover the entire duration of your stay in Turkey.",
    },
    {
      q: "How long does Turkey sticker visa processing take?",
      a: "Standard processing takes approximately 10 to 15 working days following document submission at the Gateway International centre.",
    },
  ],
};
