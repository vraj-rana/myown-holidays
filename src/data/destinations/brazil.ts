import { DestinationData } from "./types";

export const brazilDestinationData: DestinationData = {
  country: "Brazil",
  countryCode: "BR",
  slug: "brazil",
  visaType: "Brazil Visitor Visa (VIVIS)",
  price: "Rs. 10,650/-",
  lastVerified: "2026-09-01",
  hasInterview: false,
  officialSources: [
    {
      title: "Ministry of Foreign Affairs of Brazil (Itamaraty) — Consular Portal",
      url: "https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/quadro-geral-de-regime-de-vistos-para-entrada-no-brasil",
      authority: "Ministry of Foreign Affairs of Brazil",
    },
    {
      title: "Embassy of Brazil in New Delhi",
      url: "https://www.gov.br/mre/pt-br/embaixada-nova-delhi",
      authority: "Diplomatic Mission of Brazil in India",
    },
  ],
  hero: {
    eyebrow: "BRAZIL VISA",
    titleLines: ["BRAZIL"],
    supportingText:
      "Dedicated visa advisory for your journey to Brazil. From SCEDV electronic filing to e-consular appointment scheduling and dossier verification, we guide you seamlessly.",
    bgImage:
      "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=1600&auto=format&fit=crop",
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=800&auto=format&fit=crop",
        location: "Christ the Redeemer, Rio de Janeiro",
      },
      {
        src: "https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?q=80&w=800&auto=format&fit=crop",
        location: "Sugarloaf Mountain & Bay, Brazil",
      },
      {
        src: "https://images.unsplash.com/photo-1552083375-1447ce886485?q=80&w=800&auto=format&fit=crop",
        location: "Iguazu Falls, Brazil",
      },
      {
        src: "https://images.unsplash.com/photo-1518638150340-f706e86654de?q=80&w=800&auto=format&fit=crop",
        location: "Copacabana Beach, Rio de Janeiro",
      },
    ],
    cardTitle: "Brazil Visitor Visa (VIVIS)",
    checklist: [
      "SCEDV Online Form (RER) Lodgement",
      "Digital Document Upload & Compression",
      "e-Consular System Appointment Scheduling",
      "Financial Dossier & Itinerary Verification",
      "End-to-End Application Guidance",
    ],
    quickInfo: [
      { icon: "file", label: "Visa Type", value: "Sticker-visa" },
      { icon: "calendar", label: "Length of Stay", value: "Up to 90 Days" },
      { icon: "clock", label: "Processing Time", value: "2–4 Weeks" },
      { icon: "mapPin", label: "Entry", value: "Single / Multiple" },
    ],
  },
  snapshot: {
    title: "BRAZIL VISA PROCESS",
    subtitle:
      "The verified steps to obtain your Brazil Visitor Visa (VIVIS) through the Brazilian diplomatic missions in India.",
    badge: "BRAZIL VIVIS VISITOR VISA",
    cards: [
      {
        number: "/01",
        category: "PURPOSE",
        title: "ELIGIBILITY",
        badge: "VIVIS CATEGORY",
        description:
          "Verify your travel intent. The VIVIS visa covers leisure tourism, family visits, cultural activities, artistic events, and unpaid business meetings in Brazil.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "APPLICATION",
        title: "SCEDV PORTAL",
        badge: "DIGITAL FORM (RER)",
        description:
          "Complete the official electronic application form on the Ministry's SCEDV portal, upload scanned supporting documents, and generate the RER receipt.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "VALIDATION",
        title: "E-CONSULAR",
        badge: "CONSULAR REVIEW",
        description:
          "Submit your uploaded files through the official e-consular system for pre-validation. Once approved, schedule the physical submission slot.",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "STAMPING",
        badge: "STICKER VISA",
        description:
          "The Embassy in New Delhi or Consulate in Mumbai verifies physical documents (approx. 10–15 business days) and returns your passport with the VIVIS sticker.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Visa decisions, entry permissions, and validity are determined solely by the Ministry of Foreign Affairs of Brazil.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We review your travel plans, entry/exit flight routes, duration of stay, and accommodation in Brazil to ensure complete alignment with VIVIS guidelines.",
        tip: "OUR GUIDANCE: Indian citizens are not eligible for Brazil's eVisa and must obtain a physical consular sticker visa.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We audit your financial portfolio: 3-to-6 months stamped bank statements, Income Tax Returns (ITR-V), employment NOC letters, and confirmed hotel vouchers.",
        tip: "OUR GUIDANCE: Brazilian consulates look for stable liquid funds capable of covering internal domestic transfers and flights.",
      },
      {
        number: "03",
        title: "SCEDV REGISTRATION",
        description:
          "We complete the official SCEDV application form, upload compliant document scans, and generate your printable signed application protocol receipt (RER).",
        tip: "OUR GUIDANCE: Uploading low-resolution or mismatched documents on the SCEDV portal leads to immediate application rejection.",
      },
      {
        number: "04",
        title: "E-CONSULAR SUBMISSION",
        description:
          "We submit your file through the e-consular validation platform and secure your physical document lodgement appointment at the Embassy or Consulate.",
        tip: "OUR GUIDANCE: Physical submission is permitted only after the e-consular platform validates all uploaded scans.",
      },
      {
        number: "05",
        title: "DECISION & PASSPORT RETURN",
        description:
          "We monitor consular assessment through the processing window and coordinate secure passport collection with your official Brazilian visa sticker.",
        tip: "OUR GUIDANCE: Visas are typically granted with multiple-entry validity allowing stays of up to 90 days.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per Ministry of Foreign Affairs of Brazil (Itamaraty)",
    authorityNote: "As per Brazil Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (VALID FOR AT LEAST 6 MONTHS WITH MINIMUM 2 BLANK PAGES)",
      "PRINTED ONLINE APPLICATION PROTOCOL RECEIPT (RER) SIGNED WITH PHOTO ATTACHED",
      "ONE RECENT PASSPORT PHOTO (ICAO STANDARD, 35X45MM, WHITE BACKGROUND, 70-80% FACE)",
      "CONFIRMED ROUND-TRIP FLIGHT TICKETS SHOWING ARRIVAL AND DEPARTURE FROM BRAZIL",
      "CONFIRMED HOTEL RESERVATIONS OR NOTARIZED BRAZILIAN INVITATION LETTER",
      "PERSONAL BANK STATEMENTS FOR LAST 3-6 MONTHS (SIGNED & STAMPED BY BANK)",
      "INCOME TAX RETURNS (ITR-V COPIES FOR LAST 2 ASSESSMENT YEARS)",
      "EMPLOYMENT NOC LEAVE LETTER WITH SALARY SLIPS / BUSINESS REGISTRATION GST PROOF",
    ],
  },
  verification: {
    badge: "CONSULAR SUBMISSION GUIDELINES",
    title: "WALK IN PREPARED.",
    subtitle: "Know what to expect for Brazilian consular lodgement.",
    officerLabel: "VO",
    topicLabel: "e-Consular Checklist",
    qa: [],
    mistakes: [],
  },
  faq: [
    {
      q: "Can Indian passport holders apply for a Brazil eVisa?",
      a: "No. The Brazilian eVisa program is currently restricted to specific nationalities (e.g. US, Canada, Australia). Indian citizens must apply for a physical Visitor Visa (VIVIS) sticker through the Embassy of Brazil in New Delhi or the Consulate General in Mumbai.",
    },
    {
      q: "How long is a Brazil Visitor Visa (VIVIS) valid for?",
      a: "A Brazil VIVIS visa is typically issued with multiple-entry validity for up to 90 days per stay, depending on consular assessment and travel itinerary.",
    },
    {
      q: "What is the e-consular system?",
      a: "The e-consular system is the official preliminary electronic platform used by Brazilian consular offices to validate all supporting documents online before an applicant can schedule physical document submission.",
    },
    {
      q: "How long does Brazil visa processing take in India?",
      a: "Once physical documents are submitted following e-consular approval, standard consular processing takes approximately 10 to 15 business days.",
    },
  ],
};
