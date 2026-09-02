import { DestinationData } from "./types";

export const philippinesDestinationData: DestinationData = {
  country: "Philippines",
  countryCode: "PH",
  slug: "philippines",
  visaType: "Philippines 9(a) Temporary Visitor Visa",
  price: "Rs. 6,000/-",
  lastVerified: "2026-09-01",
  hasInterview: false,
  officialSources: [
    {
      title: "Embassy of the Philippines in New Delhi — Visa Rules",
      url: "https://newdelhipe.dfa.gov.ph/",
      authority: "Department of Foreign Affairs of the Philippines",
    },
    {
      title: "Official Philippine e-Visa Portal",
      url: "https://evisa.gov.ph/",
      authority: "Government of the Philippines",
    },
  ],
  hero: {
    eyebrow: "PHILIPPINES VISA",
    titleLines: ["PHILIPPINES"],
    supportingText:
      "Comprehensive advisory for your trip to the Philippines. From checking 14-day visa-free eligibility to 9(a) application filing and dossier verification, we guide you every step.",
    bgImage:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1600&auto=format&fit=crop",
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=800&auto=format&fit=crop",
        location: "El Nido, Palawan, Philippines",
      },
      {
        src: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?q=80&w=800&auto=format&fit=crop",
        location: "Boracay White Beach, Philippines",
      },
      {
        src: "https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?q=80&w=800&auto=format&fit=crop",
        location: "Chocolate Hills, Bohol, Philippines",
      },
      {
        src: "https://images.unsplash.com/photo-1509233725247-49e657c54213?q=80&w=800&auto=format&fit=crop",
        location: "Coron Island Lagoons, Philippines",
      },
    ],
    cardTitle: "Philippines 9(a) Visitor Visa",
    checklist: [
      "AJACSSUK 14-Day Visa-Free Pre-Check",
      "9(a) Application Dossier Preparation",
      "Financial Capacity & Bank Balance Audit",
      "Flight & Hotel Itinerary Audit",
      "End-to-End Application Guidance",
    ],
    quickInfo: [
      { icon: "file", label: "Visa Type", value: "Sticker / e-Visa" },
      { icon: "calendar", label: "Length of Stay", value: "Up to 30-59 Days" },
      { icon: "clock", label: "Processing Time", value: "1–2 Weeks" },
      { icon: "mapPin", label: "Entry", value: "Single / Multiple" },
    ],
  },
  snapshot: {
    title: "PHILIPPINES VISA PROCESS",
    subtitle:
      "The verified steps to secure your Philippines 9(a) Visitor Visa or confirm visa-free qualification.",
    badge: "PHILIPPINES 9(a) VISA",
    cards: [
      {
        number: "/01",
        category: "ELIGIBILITY",
        title: "VISA-FREE CHECK",
        badge: "AJACSSUK RULE",
        description:
          "Indian nationals with a valid US, UK, Schengen, Canada, Japan, Australia, or Singapore visa can enter visa-free for up to 14 days without an advance visa.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "APPLICATION",
        title: "9(a) FILING",
        badge: "VISA DOSSIER",
        description:
          "For standard tourism, prepare the official 9(a) visitor visa application with verified passport bio-pages, flight itineraries, and hotel reservations.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "FINANCIALS",
        title: "DOCUMENT AUDIT",
        badge: "FINANCIAL PROOF",
        description:
          "Assemble verified 6-month bank statements, Income Tax Returns (ITR), and employment leave certificates demonstrating stable roots in India.",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "ISSUANCE",
        badge: "VISA GRANT",
        description:
          "The Philippine Embassy reviews your submission (approx. 7–10 business days). Receive your official visa authorization ready for boarding.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Entry approval, permitted stay duration, and visa grants are determined solely by the Philippine Bureau of Immigration.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We evaluate your international visas to confirm whether you qualify for the 14-day AJACSSUK visa-free exemption or require a full 9(a) visitor visa.",
        tip: "OUR GUIDANCE: Valid, current visas from the US, UK, Japan, Australia, Canada, Singapore, or Schengen grant 14-day visa-free entry to India passport holders.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We audit your required documents: 6 months bank statements, 2-year ITR copies, employment leave certificates, and confirmed accommodation details.",
        tip: "OUR GUIDANCE: The Philippine Embassy places significant weight on verifiable hotel vouchers and onward flight tickets.",
      },
      {
        number: "03",
        title: "APPLICATION",
        description:
          "We prepare and submit your 9(a) application, ensuring all biographical, employment, and travel details are accurately represented.",
        tip: "OUR GUIDANCE: Ensure all names match your passport precisely to prevent boarding gate discrepancies.",
      },
      {
        number: "04",
        title: "SUBMISSION",
        description:
          "We coordinate the lodgement of your dossier through the appropriate Philippine diplomatic channel in India.",
        tip: "OUR GUIDANCE: Standard consular processing usually takes between 7 to 10 working days.",
      },
      {
        number: "05",
        title: "DECISION & DEPARTURE",
        description:
          "We guide you on eTravel registration (the mandatory electronic arrival card required prior to boarding any flight to the Philippines).",
        tip: "OUR GUIDANCE: Every traveler must register on the Philippine eTravel portal within 72 hours before arrival.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per Embassy of the Philippines in New Delhi",
    authorityNote: "As per Philippines Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (VALID FOR AT LEAST 6 MONTHS BEYOND INTENDED DEPARTURE DATE)",
      "COMPLETED & SIGNED PHILIPPINES 9(a) VISA APPLICATION FORM",
      "TWO RECENT COLOR PHOTOGRAPHS (2X2 INCHES / 35X45MM, WHITE BACKGROUND, 80% FACE)",
      "CONFIRMED ROUND-TRIP AIR TICKETS SHOWING EXIT FROM THE PHILIPPINES",
      "CONFIRMED HOTEL RESERVATIONS OR NOTARIZED INVITATION LETTER WITH HOST ID",
      "PERSONAL BANK STATEMENTS FOR LAST 6 MONTHS (ORIGINAL WITH BANK STAMP & SEAL)",
      "INCOME TAX RETURNS (ITR-V FOR LAST 2 ASSESSMENT YEARS)",
      "EMPLOYMENT CERTIFICATE WITH APPROVED LEAVE / BUSINESS REGISTRATION GST PROOF",
    ],
  },
  verification: {
    badge: "PHILIPPINES CONSULAR GUIDELINES",
    title: "WALK IN PREPARED.",
    subtitle: "Know what to expect for Philippine visa processing.",
    officerLabel: "VO",
    topicLabel: "Philippine Embassy Checklist",
    qa: [],
    mistakes: [],
  },
  faq: [
    {
      q: "Can Indian citizens travel to the Philippines without a visa?",
      a: "Yes, conditionally! Indian passport holders holding a valid, current visa or permanent residence permit from the USA, UK, Canada, Australia, Japan, Singapore, or any Schengen country can enter the Philippines visa-free for up to 14 days (extendable by 7 days).",
    },
    {
      q: "What is the Philippines 9(a) visa?",
      a: "The 9(a) visa is the temporary visitor visa issued to foreign nationals traveling to the Philippines for tourism, holidays, visiting family or friends, or attending short business meetings.",
    },
    {
      q: "What is the mandatory eTravel registration?",
      a: "All travelers arriving in the Philippines must complete an online eTravel declaration at etravel.gov.ph within 72 hours prior to boarding their flight. It is completely free and generates an entry QR code.",
    },
    {
      q: "How long does it take to process a Philippine tourist visa in India?",
      a: "Standard processing typically takes between 7 to 10 working days from the date the complete application dossier is submitted.",
    },
  ],
};
