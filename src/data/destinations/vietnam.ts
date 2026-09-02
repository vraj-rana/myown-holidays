import { DestinationData } from "./types";

export const vietnamDestinationData: DestinationData = {
  country: "Vietnam",
  countryCode: "VN",
  slug: "vietnam",
  visaType: "Vietnam Tourist Visa (DL Category)",
  price: "Rs. 4,100/-",
  lastVerified: "2026-09-01",
  hasInterview: false,
  officialSources: [
    {
      title: "Vietnam Immigration Department — Official e-Visa Portal",
      url: "https://evisa.gov.vn/",
      authority: "Ministry of Public Security of Vietnam",
    },
    {
      title: "Embassy of the Socialist Republic of Vietnam in New Delhi",
      url: "https://vietnamembassydelhi.in/",
      authority: "Embassy of Vietnam in India",
    },
  ],
  hero: {
    eyebrow: "VIETNAM VISA",
    titleLines: ["VIETNAM"],
    supportingText:
      "Hassle-free visa advisory for Vietnam. Whether opting for a 90-day multiple-entry visa or physical embassy sticker, we ensure swift, error-free issuance.",
    bgImage:
      "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1600&auto=format&fit=crop",
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=600&auto=format&fit=crop",
        location: "Ha Long Bay, Vietnam",
      },
      {
        src: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=600&auto=format&fit=crop",
        location: "Hoi An Ancient Lantern Town, Vietnam",
      },
      {
        src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop",
        location: "Golden Hand Bridge, Da Nang",
      },
      {
        src: "https://images.unsplash.com/photo-1555921015-5532091f6026?q=80&w=600&auto=format&fit=crop",
        location: "Hanoi Old Quarter & Pagoda, Vietnam",
      },
    ],
    cardTitle: "Vietnam Tourist Visa",
    checklist: [
      "Official Immigration Portal Filing",
      "Passport Scan & 4x6 cm Photo Review",
      "Entry & Exit Port Verification",
      "Multi-Entry & Single-Entry Guidance",
      "End-to-End Application Support",
    ],
    quickInfo: [
      { icon: "file", label: "Visa Type", value: "Sticker / e-Visa" },
      { icon: "calendar", label: "Length of Stay", value: "Up to 90 Days" },
      { icon: "clock", label: "Processing Time", value: "3–7 Days" },
      { icon: "mapPin", label: "Entry", value: "Single / Multiple" },
    ],
  },
  snapshot: {
    title: "VIETNAM VISA PROCESS",
    subtitle:
      "The verified steps to secure your Vietnam Tourist Visa through official immigration channels.",
    badge: "VIETNAM TOURIST VISA",
    cards: [
      {
        number: "/01",
        category: "STREAM",
        title: "VISA OPTIONS",
        badge: "STICKER / E-VISA",
        description:
          "Choose your preferred channel. Indian passport holders can apply for either a convenient 90-day multiple-entry e-Visa or an Embassy sticker visa.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "DOCUMENTS",
        title: "SCAN VERIFICATION",
        badge: "ICAO COMPLIANCE",
        description:
          "Provide high-resolution color passport bio-data scans and compliant 4x6 cm white background portrait photos meeting strict immigration criteria.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "APPLICATION",
        title: "PORTAL LODGEMENT",
        badge: "OFFICIAL SUBMISSION",
        description:
          "Lodge your complete application with designated international entry and exit checkpoint declarations (airports, seaports, or land border gates).",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "GRANT & TRAVEL",
        badge: "APPROVAL ISSUED",
        description:
          "Vietnam Immigration processes applications typically within 3–5 working days. Receive your official visa grant ready for immediate travel.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Visa grants, permitted stay limits, and entry port restrictions are determined exclusively by the Vietnam Immigration Department.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We review your planned travel dates, intended entry airports (Hanoi, Da Nang, Ho Chi Minh City, etc.), and duration to recommend single vs. multiple entry.",
        tip: "OUR GUIDANCE: The 90-day multiple-entry visa allows flexible travel between Vietnam and neighboring Southeast Asian countries.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We verify your passport validity (minimum 6 months) and format your digital portrait photo (4x6 cm, white background, no reflections or headgear).",
        tip: "OUR GUIDANCE: Mismatches between passport numbers or names on the visa form and passport cause airport boarding denials.",
      },
      {
        number: "03",
        title: "APPLICATION",
        description:
          "We complete the official government application, designate accurate entry/exit border gates, and manage payment of official immigration fees.",
        tip: "OUR GUIDANCE: Declaring the correct international airport of arrival is essential, as changing ports mid-travel can require re-issuance.",
      },
      {
        number: "04",
        title: "TRACKING",
        description:
          "We monitor your application reference with the Vietnam Immigration Department until final grant approval is confirmed.",
        tip: "OUR GUIDANCE: Standard electronic processing requires 3 to 5 business days.",
      },
      {
        number: "05",
        title: "DECISION & BOARDING",
        description:
          "We deliver your verified visa document and provide instructions on immigration counter procedures upon landing in Vietnam.",
        tip: "OUR GUIDANCE: Always carry a printed physical copy of your visa confirmation to present at airline check-in and Vietnamese passport control.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per Vietnam Immigration Department",
    authorityNote: "As per Vietnam Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (VALID FOR AT LEAST 6 MONTHS BEYOND TRAVEL WITH 2 BLANK PAGES)",
      "CLEAR SCANNED COPY OF PASSPORT BIO DATA PAGES (FULL PAGE, NO GLARE)",
      "ONE RECENT PASSPORT PHOTO (4X6 CM, WHITE BACKGROUND, TAKEN WITHIN 6 MONTHS)",
      "CONFIRMED ROUND-TRIP FLIGHT RESERVATIONS & INTENDED ENTRY/EXIT PORTS",
      "HOTEL BOOKING CONFIRMATION OR ACCOMMODATION DETAILS IN VIETNAM",
      "PROPOSED TRAVEL ITINERARY OUTLINE ACROSS VIETNAMESE CITIES",
    ],
  },
  verification: {
    badge: "VIETNAM ENTRY GUIDELINES",
    title: "WALK IN PREPARED.",
    subtitle: "Know what to expect upon arrival in Vietnam.",
    officerLabel: "VO",
    topicLabel: "Vietnam Entry Requirements",
    qa: [],
    mistakes: [],
  },
  faq: [
    {
      q: "Can Indian passport holders get a 90-day multiple-entry visa for Vietnam?",
      a: "Yes! Vietnam offers 90-day multiple-entry visas to Indian citizens, allowing unlimited entries and exits across the 90-day validity window.",
    },
    {
      q: "How long does Vietnam visa processing take?",
      a: "Standard processing takes approximately 3 to 5 working days through official immigration channels. Early application is advised during peak holiday seasons.",
    },
    {
      q: "Can I enter Vietnam through any international airport?",
      a: "You must enter through one of the designated international checkpoints (such as Noi Bai Airport in Hanoi, Tan Son Nhat in Ho Chi Minh City, or Da Nang Airport) selected during your application.",
    },
    {
      q: "Do I need to carry a printed copy of my visa to Vietnam?",
      a: "Yes. Airlines and Vietnamese border control officers require a physical printed copy of your visa document along with your original passport.",
    },
  ],
};
