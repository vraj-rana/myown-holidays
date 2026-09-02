import { DestinationData } from "./types";

export const japanDestinationData: DestinationData = {
  country: "Japan",
  countryCode: "JP",
  slug: "japan",
  visaType: "Japan Temporary Visitor Visa (Tourism)",
  price: "Rs. 3,750/-",
  lastVerified: "2026-09-01",
  hasInterview: false,
  officialSources: [
    {
      title: "Embassy of Japan in India — Visa Guidelines",
      url: "https://www.in.emb-japan.go.jp/itpr_en/Visa.html",
      authority: "Embassy of Japan in India",
    },
    {
      title: "VFS Global Japan Visa Application Centre",
      url: "https://visa.vfsglobal.com/ind/en/jpn/",
      authority: "VFS Global",
    },
  ],
  hero: {
    eyebrow: "JAPAN VISA",
    titleLines: ["JAPAN"],
    supportingText:
      "Expert guidance for your Japan Temporary Visitor Visa. From 'Schedule of Stay' itinerary drafting to VFS Global dossier lodgement, we ensure total precision.",
    bgImage:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1600&auto=format&fit=crop",
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop",
        location: "Mt. Fuji & Pagoda, Japan",
      },
      {
        src: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=600&auto=format&fit=crop",
        location: "Tokyo Tower & Cityscape, Japan",
      },
      {
        src: "https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=600&auto=format&fit=crop",
        location: "Kyoto Torii Gates, Japan",
      },
      {
        src: "https://images.unsplash.com/photo-1590559899731-a382839e5549?q=80&w=600&auto=format&fit=crop",
        location: "Osaka Castle & Cherry Blossoms",
      },
    ],
    cardTitle: "Japan Temporary Visitor Visa",
    checklist: [
      "Application Form Verification",
      "Official 'Schedule of Stay' Drafting",
      "Financial Dossier & ITR Verification",
      "VFS Submission File Organization",
      "End-to-End Application Guidance",
    ],
    quickInfo: [
      { icon: "file", label: "Visa Type", value: "Sticker-visa" },
      { icon: "calendar", label: "Length of Stay", value: "Up to 15-30 Days" },
      { icon: "clock", label: "Processing Time", value: "1–2 Weeks" },
      { icon: "mapPin", label: "Entry", value: "Single / Multiple" },
    ],
  },
  snapshot: {
    title: "JAPAN VISA PROCESS",
    subtitle:
      "The verified steps to secure your Japan Temporary Visitor Visa through VFS Global in India.",
    badge: "JAPAN TOURIST VISA",
    cards: [
      {
        number: "/01",
        category: "PURPOSE",
        title: "ELIGIBILITY",
        badge: "TEMPORARY VISITOR",
        description:
          "Verify your travel intent. The Japan Temporary Visitor Visa permits sightseeing, independent travel, visits to friends or relatives, and amateur cultural activities.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "SCHEDULE",
        title: "ITINERARY DRAFT",
        badge: "SCHEDULE OF STAY",
        description:
          "Prepare the official Japanese Ministry 'Schedule of Stay' format detailing daily activities, city transitions, contact numbers, and verified hotel reservations.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "SUBMISSION",
        title: "VFS GLOBAL",
        badge: "DOSSIER LODGEMENT",
        description:
          "Submit your physical passport, application forms, and financial documents at the nearest VFS Global Japan Visa Application Centre in India.",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "COLLECTION",
        badge: "PASSPORT STAMP",
        description:
          "The Embassy or Consulate-General of Japan in India processes your application (typically 5 to 7 working days). Collect your stamped passport from VFS.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Visa decisions, single or multiple entry grants, and stay durations are determined solely by the diplomatic missions of Japan in India.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We review your travel dates, intended cities across Japan, personal finances, and international travel background to select the optimal application stream.",
        tip: "OUR GUIDANCE: Indian travelers with verified financial records or previous OECD travel may qualify for multi-entry eligibility.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We audit your complete dossier: 6-month bank statements, latest Income Tax Return (ITR-V), employment NOC or business registration, and 2x2 inch photographs.",
        tip: "OUR GUIDANCE: Japan requires a specific 2x2 inch (50x50mm) photo size with white background, not standard European passport size.",
      },
      {
        number: "03",
        title: "SCHEDULE OF STAY",
        description:
          "We prepare the mandatory Japanese Ministry 'Schedule of Stay' form, listing exact daily itineraries, hotel addresses, and verified local contact points.",
        tip: "OUR GUIDANCE: A well-structured schedule aligned with hotel bookings is one of the most heavily scrutinized elements by Japanese consular officers.",
      },
      {
        number: "04",
        title: "VFS LODGEMENT",
        description:
          "We organize your file according to the Embassy's strict document order and guide you on lodging your application at your regional VFS Japan centre.",
        tip: "OUR GUIDANCE: Applications can generally be lodged as a walk-in at VFS Japan centres without requiring an advance appointment.",
      },
      {
        number: "05",
        title: "DECISION & DISPATCH",
        description:
          "We track your application reference through the VFS system until the visa sticker is affixed and ensure your passport is safely received.",
        tip: "OUR GUIDANCE: The Embassy of Japan's visa fee for Indian citizens is remarkably economical (approx. ₹500), making advisory precision paramount.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per Embassy of Japan in India & VFS Global",
    authorityNote: "As per Japan Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (VALID FOR MINIMUM 6 MONTHS WITH AT LEAST 2 BLANK PAGES)",
      "ALL PREVIOUS ORIGINAL PASSPORTS (SHOWING PRIOR TRAVEL HISTORY)",
      "COMPLETED & SIGNED JAPAN VISA APPLICATION FORM",
      "ONE RECENT PASSPORT PHOTO (2X2 INCH / 50X50MM, WHITE BACKGROUND, TAKEN WITHIN 6 MONTHS)",
      "OFFICIAL DAY-BY-DAY 'SCHEDULE OF STAY' ITINERARY FORM",
      "ROUND-TRIP FLIGHT RESERVATIONS & CONFIRMED HOTEL BOOKINGS",
      "LATEST INCOME TAX RETURN (ITR-V FORM FOR THE LAST ASSESSMENT YEAR)",
      "BANK STATEMENTS FOR THE PAST 6 MONTHS (ORIGINAL WITH BANK SEAL & STAMP)",
      "EMPLOYMENT NOC / LEAVE CERTIFICATE OR BUSINESS REGISTRATION PROOF",
    ],
  },
  verification: {
    badge: "VFS SUBMISSION GUIDELINES",
    title: "WALK IN PREPARED.",
    subtitle: "Know what to expect at VFS Global Japan.",
    officerLabel: "VO",
    topicLabel: "VFS Japan Checklist",
    qa: [],
    mistakes: [],
  },
  faq: [
    {
      q: "How long does it take to get a Japan tourist visa in India?",
      a: "Standard processing at the Embassy / Consulates of Japan in India typically takes 5 to 7 working days from the date of submission at the VFS application centre.",
    },
    {
      q: "Is an in-person interview required for a Japan tourist visa?",
      a: "No. Routine in-person interviews are not required for Indian applicants applying for a tourist visa through VFS Global. In rare cases, the Embassy may request additional clarification.",
    },
    {
      q: "What is the official Japanese visa fee for Indian passport holders?",
      a: "Under reciprocal bilateral arrangements, the official Embassy visa fee for Indian citizens is ₹500 for a single-entry visa (or ₹1,000 for multiple entry). VFS Global charges an additional administrative service fee.",
    },
    {
      q: "What photo specifications does Japan require?",
      a: "Japan requires a 2x2 inch (50mm x 50mm) color photograph taken within the last 6 months against a plain white background, showing 70-80% face coverage.",
    },
  ],
};
