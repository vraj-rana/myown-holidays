import { DestinationData } from "./types";

export const usaDestinationData: DestinationData = {
  country: "United States",
  countryCode: "US",
  slug: "usa",
  visaType: "USA Visitor Visa (B1/B2)",
  price: "Rs. 19,999/-",
  lastVerified: "2026-09-01",
  hasInterview: true,
  officialSources: [
    {
      title: "U.S. Visas & Travel Information",
      url: "https://travel.state.gov/content/travel/en/us-visas.html",
      authority: "U.S. Department of State",
    },
    {
      title: "U.S. Embassy and Consulates in India",
      url: "https://in.usembassy.gov/visas/",
      authority: "U.S. Mission India",
    },
  ],
  hero: {
    eyebrow: "USA VISA",
    titleLines: ["UNITED STATES", "OF AMERICA"],
    supportingText:
      "Personalised guidance for your B1/B2 tourist & business visa. From DS-160 filing to consular interview preparation, we accompany every step.",
    bgImage:
      "https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?q=80&w=1600&auto=format&fit=crop",
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?q=80&w=600&auto=format&fit=crop",
        location: "New York City Skyline, USA",
      },
      {
        src: "https://images.unsplash.com/photo-1534430480872-3498386e7856?q=80&w=600&auto=format&fit=crop",
        location: "Empire State & Manhattan, USA",
      },
      {
        src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=600&auto=format&fit=crop",
        location: "Golden Gate Bridge, San Francisco",
      },
      {
        src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop",
        location: "Yosemite National Park, USA",
      },
    ],
    cardTitle: "USA Visitor Visa (B1/B2)",
    checklist: [
      "DS-160 Form Preparation & Review",
      "MRV Fee Payment & Appointment Scheduling",
      "Financial Dossier & Ties Assessment",
      "1-on-1 Consular Interview Mock Rehearsal",
      "End-to-End Application Advisory",
    ],
    quickInfo: [
      { icon: "file", label: "Visa Type", value: "Sticker-visa" },
      { icon: "calendar", label: "Length of Stay", value: "Up to 180 Days" },
      { icon: "clock", label: "Validity", value: "Up to 10 Years" },
      { icon: "mapPin", label: "Entry", value: "Multiple Entry" },
    ],
  },
  snapshot: {
    title: "USA VISA PROCESS",
    subtitle:
      "The verified steps to secure your USA B1/B2 Visitor Visa, from DS-160 filing to consular decision.",
    badge: "USA B1/B2 VISITOR VISA",
    cards: [
      {
        number: "/01",
        category: "PURPOSE",
        title: "ELIGIBILITY",
        badge: "B1/B2 CATEGORY",
        description:
          "Verify your travel purpose. B1/B2 covers short-term business consultations, conferences, tourism, holidays, and visiting family in the United States.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "APPLICATION",
        title: "DS-160 FILING",
        badge: "ONLINE FORM",
        description:
          "Complete and submit the official DS-160 Nonimmigrant Visa Application online. Every employment, travel, and personal detail must be entirely accurate.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "BIOMETRICS",
        title: "VAC APPOINTMENT",
        badge: "BIOMETRIC ENROLLMENT",
        description:
          "Attend your Visa Application Center (VAC) appointment in India to register digital fingerprints and have your consular visa photo captured.",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "INTERVIEW",
        title: "CONSULAR DECISION",
        badge: "EMBASSY INTERVIEW",
        description:
          "Attend your mandatory 1-on-1 interview with a U.S. Consular Officer. Upon approval, your passport is stamped with a 10-year multiple-entry visa sticker.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Visa decisions and validity periods are determined solely by the U.S. Department of State.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We review your personal profile, family background, international travel history, and reason for traveling to the United States to build a strong case under Section 214(b).",
        tip: "OUR GUIDANCE: Demonstrating compelling economic, social, and professional ties in India is crucial for U.S. non-immigrant visas.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We audit your complete documentation: salary slips, bank statements, ITR returns, company credentials, and invitations, verifying consistency with your DS-160 declarations.",
        tip: "OUR GUIDANCE: U.S. consular officers focus heavily on verbal answers matching the DS-160 rather than physically inspecting every paper document.",
      },
      {
        number: "03",
        title: "APPLICATION",
        description:
          "We draft and lodge your DS-160 online, generate your application confirmation barcode, and assist with official MRV visa fee payment on the official appointment portal.",
        tip: "OUR GUIDANCE: An accurate, error-free DS-160 avoids administrative processing delays (221g).",
      },
      {
        number: "04",
        title: "APPOINTMENT & BIOMETRICS",
        description:
          "We secure earliest available appointment slots across U.S. Consulates in India (New Delhi, Mumbai, Chennai, Hyderabad, Kolkata) for VAC biometrics and Consular Interview.",
        tip: "OUR GUIDANCE: We monitor appointment calendar releases continuously to secure optimal travel timeframes.",
      },
      {
        number: "05",
        title: "INTERVIEW & DECISION",
        description:
          "We conduct focused 1-on-1 mock interview sessions with realistic consular questions so you walk into the U.S. Embassy confident, composed, and well-prepared.",
        tip: "OUR GUIDANCE: Clear, direct, and honest answers delivered with confidence make all the difference in U.S. visa approvals.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per U.S. Department of State",
    authorityNote: "As per USA Immigration",
    checklistItems: [
      "VALID PASSPORT (VALID FOR AT LEAST 6 MONTHS WITH BLANK PAGES)",
      "DS-160 ONLINE APPLICATION CONFIRMATION BARCODE PAGE",
      "APPOINTMENT CONFIRMATION LETTER (VAC BIOMETRICS & CONSULAR INTERVIEW)",
      "PASSPORT PHOTOGRAPH (2X2 INCH, 51X51MM, WHITE BACKGROUND, BARE HEAD)",
      "BANK STATEMENTS FOR LAST 6 MONTHS (DEMONSTRATING SUFFICIENT FUNDS)",
      "INCOME TAX RETURNS (ITR-V FOR LAST 2-3 ASSESSMENT YEARS)",
      "EMPLOYMENT PROOF (SALARY SLIPS, EMPLOYER NOC LEAVE LETTER / BUSINESS GST)",
      "PURPOSE OF TRAVEL COVER LETTER OR INVITATION DETAILS",
    ],
  },
  verification: {
    badge: "U.S. CONSULAR INTERVIEW PREPARATION",
    title: "WALK IN PREPARED.",
    subtitle:
      "Understand how U.S. consular officers evaluate nonimmigrant intent under INA Section 214(b).",
    officerLabel: "VO",
    topicLabel: "What consular officers look for during interview",
    qa: [
      {
        id: 1,
        question: "Why are you traveling to the United States?",
        approach:
          "State your travel purpose clearly and concisely (e.g. 'Sightseeing tour of New York and Washington DC for 12 days' or 'Attending a 4-day industry technology conference in Las Vegas'). Avoid lengthy or rehearsed answers.",
      },
      {
        id: 2,
        question: "Who is sponsoring or paying for your trip?",
        approach:
          "State your funding source directly (e.g. 'I am self-funding this vacation from my personal savings' or 'My employer TCS is covering all conference travel expenses').",
      },
      {
        id: 3,
        question: "What do you do in India and what are your ties?",
        approach:
          "Highlight your job role, employer name, years of service, and familial roots in India. Officers want reassurance that your primary residence and future remain firmly in India.",
      },
      {
        id: 4,
        question: "Do you have any relatives living in the U.S.?",
        approach:
          "Answer truthfully with direct facts. If yes, state their name and legal status (e.g. 'My brother is a permanent resident in New Jersey'). Never conceal family in the USA.",
      },
    ],
    mistakes: [
      {
        title: "OVER-EXPLAINING",
        description:
          "Keep answers crisp (1-2 sentences). Long defensive monologues invite unnecessary scrutiny.",
      },
      {
        title: "CONTRADICTING DS-160",
        description:
          "Ensure your verbal answers match the employment, travel history, and income stated on your form.",
      },
      {
        title: "UNVERIFIED TIES",
        description:
          "Be prepared to succinctly explain why you must return to India after your holiday.",
      },
      {
        title: "SHOWING EXCESSIVE UNREQUESTED PAPERS",
        description: "Only hand over documents when the officer specifically asks to see them.",
      },
    ],
  },
  faq: [
    {
      q: "What is the validity of a U.S. B1/B2 tourist visa for Indian citizens?",
      a: "Most approved Indian applicants receive a 10-year multiple-entry visa. Each entry permits a stay of up to 180 days (6 months), determined by the CBP officer at port of entry.",
    },
    {
      q: "Is a visa interview mandatory for first-time U.S. visa applicants?",
      a: "Yes. Most first-time applicants aged 14–79 residing in India must attend a personal consular interview at a U.S. Embassy or Consulate.",
    },
    {
      q: "How long in advance should I apply for a U.S. visa in India?",
      a: "Because appointment wait times at U.S. consulates in India fluctuate, it is recommended to apply several months in advance of your intended travel date.",
    },
    {
      q: "What is Section 214(b) of the U.S. Immigration and Nationality Act?",
      a: "Under U.S. law, all visitor visa applicants are presumed to have immigrant intent until they satisfy the consular officer that they have strong family, social, and economic ties compelling their return to India.",
    },
  ],
};
