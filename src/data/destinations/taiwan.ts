import { DestinationData } from "./types";

export const taiwanDestinationData: DestinationData = {
  country: "Taiwan",
  countryCode: "TW",
  slug: "taiwan",
  visaType: "Taiwan Visitor Visa for Tourism",
  price: "Rs. 6,300/-",
  lastVerified: "2026-09-01",
  hasInterview: false,
  officialSources: [
    {
      title: "Taipei Economic and Cultural Center in India (TECC) New Delhi",
      url: "https://www.roc-taiwan.org/in_en/index.html",
      authority: "Representative Office of Taiwan in India",
    },
    {
      title: "Bureau of Consular Affairs (BOCA) — Ministry of Foreign Affairs Taiwan",
      url: "https://www.boca.gov.tw/",
      authority: "Ministry of Foreign Affairs, Republic of China (Taiwan)",
    },
  ],
  hero: {
    eyebrow: "TAIWAN VISA",
    titleLines: ["TAIWAN"],
    supportingText:
      "Expert visa advisory for Taiwan. From checking free ROC Travel Authorization (TAC) eligibility to BOCA online lodgement and TECC counter submission, we ensure flawless processing.",
    bgImage: "https://vf-portal.visafir.com/assets/main-img/img_69fc3cf419a3f.jpg",
    carouselImages: [
      {
        src: "https://vf-portal.visafir.com/assets/main-img/img_69fc3cf419a3f.jpg",
        location: "Taipei 101 & Skyline, Taiwan",
      },
      {
        src: "https://images.unsplash.com/photo-1543731068-7e0f5beff43a?q=80&w=800&auto=format&fit=crop",
        location: "Jiufen Lantern Old Street, Taiwan",
      },
      {
        src: "https://images.unsplash.com/photo-1552993873-0dd1110e025f?q=80&w=800&auto=format&fit=crop",
        location: "Sun Moon Lake Pagoda, Taiwan",
      },
      {
        src: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?q=80&w=800&auto=format&fit=crop",
        location: "Taroko National Park, Taiwan",
      },
    ],
    cardTitle: "Taiwan Visitor Visa",
    checklist: [
      "Free 14-Day ROC TAC Eligibility Screening",
      "BOCA Official Visa Web App Lodgement",
      "Day-to-Day Travel Plan & Itinerary Drafting",
      "TECC New Delhi Counter File Preparation",
      "End-to-End Application Guidance",
    ],
    quickInfo: [
      { icon: "file", label: "Visa Type", value: "Sticker / TAC" },
      { icon: "calendar", label: "Length of Stay", value: "Up to 14-30 Days" },
      { icon: "clock", label: "Processing Time", value: "1–2 Weeks" },
      { icon: "mapPin", label: "Entry", value: "Single / Multiple" },
    ],
  },
  snapshot: {
    title: "TAIWAN VISA PROCESS",
    subtitle:
      "The verified steps to secure your Taiwan Visitor Visa through TECC or qualify for free online entry authorization.",
    badge: "TAIWAN VISITOR VISA",
    cards: [
      {
        number: "/01",
        category: "ELIGIBILITY",
        title: "STREAM CHECK",
        badge: "TAC VS. STICKER",
        description:
          "Holders of a valid or recently expired (within 10 years) visa from the US, UK, Schengen, Japan, Canada, Australia, or NZ can obtain a free 14-day TAC online.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "APPLICATION",
        title: "BOCA FILING",
        badge: "ONLINE APPLICATION",
        description:
          "For a standard sticker visa, complete the official visa application on the Bureau of Consular Affairs portal (visawebapp.boca.gov.tw) and print the signed form.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "SUBMISSION",
        title: "TECC COUNTER",
        badge: "IN-PERSON SUBMISSION",
        description:
          "Submit your original passport, printed application, financial statements, and flight bookings at the Taipei Economic and Cultural Center in New Delhi.",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "COLLECTION",
        badge: "PASSPORT STICKER",
        description:
          "TECC evaluates your application (typically 2–5 working days). Collect your passport with the official Republic of China (Taiwan) visa sticker.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Entry authorization, visa grant, and permitted stay limits are determined solely by the Taipei Economic and Cultural Center.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We verify your international travel credentials to see if you qualify for Taiwan's free 14-day online Travel Authorization Certificate (TAC).",
        tip: "OUR GUIDANCE: Valid or 10-year expired visas from the US, UK, Schengen, Japan, Canada, or Australia bypass sticker visa requirements.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We audit your required documentation: 3-to-6 months stamped bank statements, latest ITR / Form 16, employer NOC letter, and day-by-day travel plan.",
        tip: "OUR GUIDANCE: TECC requires genuine liquid financial proof demonstrating ability to cover all planned expenses in Taiwan.",
      },
      {
        number: "03",
        title: "BOCA LODGEMENT",
        description:
          "We fill out your complete application on BOCA's official visawebapp portal, double-check all information, and generate your printable PDF file.",
        tip: "OUR GUIDANCE: The printed form must contain a scannable barcode; handwritten corrections will be rejected at the counter.",
      },
      {
        number: "04",
        title: "TECC SUBMISSION",
        description:
          "We organize your physical submission dossier according to TECC's strict checklist and coordinate submission at the TECC consular counter in New Delhi.",
        tip: "OUR GUIDANCE: TECC submission hours are strictly between 09:00 AM and 11:00 AM on working weekdays.",
      },
      {
        number: "05",
        title: "DECISION & RETURN",
        description:
          "We track your application reference through the 2–5 day evaluation window and ensure your stamped passport is safely collected and delivered.",
        tip: "OUR GUIDANCE: Standard visa processing at TECC is remarkably rapid once documents are accepted at the counter.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per Taipei Economic and Cultural Center in India (TECC)",
    authorityNote: "As per Taiwan Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (VALID FOR AT LEAST 6 MONTHS BEYOND INTENDED STAY WITH 2 BLANK PAGES)",
      "ALL PREVIOUS ORIGINAL PASSPORTS (SHOWING HISTORICAL TRAVEL)",
      "COMPLETED & SIGNED BOCA ONLINE VISA APPLICATION FORM (WITH BARCODE)",
      "TWO RECENT PASSPORT PHOTOGRAPHS (35X45MM, WHITE BACKGROUND, 60-70% FACE COVERAGE)",
      "DETAILED DAY-TO-DAY TRAVEL PLAN & COVER LETTER ON A4 PAPER",
      "CONFIRMED ROUND-TRIP AIR TICKETS & CONFIRMED HOTEL RESERVATIONS",
      "PERSONAL BANK STATEMENTS FOR LAST 3-6 MONTHS (ORIGINAL WITH BANK SEAL & STAMP)",
      "INCOME TAX RETURNS (ITR-V OR FORM 16 FOR LAST ASSESSMENT YEAR)",
      "EMPLOYMENT LEAVE NOC LETTER WITH 3 MONTHS SALARY SLIPS / BUSINESS REGISTRATION GST",
    ],
  },
  verification: {
    badge: "TECC SUBMISSION GUIDELINES",
    title: "WALK IN PREPARED.",
    subtitle: "Know what to expect at TECC New Delhi.",
    officerLabel: "VO",
    topicLabel: "TECC Submission Checklist",
    qa: [],
    mistakes: [],
  },
  faq: [
    {
      q: "Can Indian citizens travel to Taiwan without a visa?",
      a: "Yes! Indian passport holders who hold a valid or recently expired (within the last 10 years) visa or permanent resident card from the USA, Canada, Japan, South Korea, New Zealand, Australia, UK, or any Schengen country can apply for a free online ROC Travel Authorization Certificate (TAC) allowing up to 14 days of stay.",
    },
    {
      q: "Where is the Taiwan visa submitted in India?",
      a: "Applications must be submitted in person at the Taipei Economic and Cultural Center (TECC) in New Delhi (34 Paschimi Marg, Vasant Vihar, New Delhi), or through an authorized visa agency.",
    },
    {
      q: "How long does it take to process a Taiwan visitor visa?",
      a: "Standard processing at TECC New Delhi takes approximately 2 to 5 working days following physical document acceptance at the counter.",
    },
    {
      q: "Can Indian applicants apply for a standard Taiwan eVisa for tourism?",
      a: "No. The standard Taiwan eVisa is not available to regular individual Indian tourists unless traveling as part of an approved designated tour group or on specific business invitations.",
    },
  ],
};
