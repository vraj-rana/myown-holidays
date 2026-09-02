import { DestinationData } from "./types";

export const cyprusDestinationData: DestinationData = {
  country: "Cyprus",
  countryCode: "CY",
  slug: "cyprus",
  visaType: "Cyprus National Tourist Visa (Category C)",
  price: "Rs. 10,654/-",
  lastVerified: "2026-09-01",
  hasInterview: false,
  officialSources: [
    {
      title: "High Commission of the Republic of Cyprus in New Delhi",
      url: "https://mfa.gov.cy/high-commission-new-delhi.html",
      authority: "Ministry of Foreign Affairs of Cyprus",
    },
    {
      title: "VFS Global Cyprus Visa Application Centre",
      url: "https://visa.vfsglobal.com/ind/en/cyp/",
      authority: "VFS Global India",
    },
  ],
  hero: {
    eyebrow: "CYPRUS VISA",
    titleLines: ["CYPRUS"],
    supportingText:
      "Complete visa advisory for the Republic of Cyprus. From Schengen exemption verification to VFS Global document preparation and lodgement, we ensure smooth, verified approval.",
    bgImage:
      "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=1600&auto=format&fit=crop",
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=800&auto=format&fit=crop",
        location: "Aphrodite's Rock, Paphos, Cyprus",
      },
      {
        src: "https://images.unsplash.com/photo-1589793907316-f94025b46850?q=80&w=800&auto=format&fit=crop",
        location: "Limassol Marina & Coast, Cyprus",
      },
      {
        src: "https://images.unsplash.com/photo-1566838318109-a8bffb91d082?q=80&w=800&auto=format&fit=crop",
        location: "Paphos Harbor & Coast, Cyprus",
      },
      {
        src: "https://images.unsplash.com/photo-1580837119756-563d608dd119?q=80&w=800&auto=format&fit=crop",
        location: "Cape Greco Sea Caves, Cyprus",
      },
    ],
    cardTitle: "Cyprus National Tourist Visa",
    checklist: [
      "Schengen Visa Exemption Assessment",
      "VFS Appointment & Document Audit",
      "Travel Medical Insurance (€30,000 Cover)",
      "Financial Dossier & Income Proof",
      "End-to-End Application Guidance",
    ],
    quickInfo: [
      { icon: "file", label: "Visa Type", value: "Sticker-visa" },
      { icon: "calendar", label: "Length of Stay", value: "Up to 90 Days" },
      { icon: "clock", label: "Processing Time", value: "1–2 Weeks" },
      { icon: "mapPin", label: "Entry", value: "Single / Multiple" },
    ],
  },
  snapshot: {
    title: "CYPRUS VISA PROCESS",
    subtitle:
      "The verified steps to secure your Cyprus National Tourist Visa through VFS Global in India.",
    badge: "CYPRUS CATEGORY C VISA",
    cards: [
      {
        number: "/01",
        category: "ELIGIBILITY",
        title: "STREAM CHECK",
        badge: "SCHENGEN EXEMPTION",
        description:
          "Holders of a valid, previously-used double or multiple-entry Schengen visa can enter Cyprus visa-free. All others must apply for a national Cyprus sticker visa.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "VERIFICATION",
        title: "VFS DIGITAL CHECK",
        badge: "ONLINE REVIEW",
        description:
          "Upload your completed application and supporting documents on the official VFS Cyprus portal for mandatory preliminary electronic verification.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "SUBMISSION",
        title: "VFS APPOINTMENT",
        badge: "BIOMETRIC LODGEMENT",
        description:
          "Attend your scheduled appointment at the VFS Global Cyprus centre to submit original passports, financial records, and enroll biometric fingerprints.",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "COLLECTION",
        badge: "PASSPORT STICKER",
        description:
          "The Cyprus High Commission in New Delhi assesses the application (approx. 7–10 working days). Collect your passport with the official Cyprus visa vignette.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Visa decisions, validity periods, and entry permissions are at the sole discretion of the High Commission of the Republic of Cyprus in New Delhi.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We review your current passport visas to determine whether you can enter Cyprus visa-free on an existing multiple-entry Schengen visa or require a national visa.",
        tip: "OUR GUIDANCE: While Cyprus is an EU member, it maintains national visa policies independent of the Schengen zone.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We audit your complete documentation: 3-to-6 months stamped bank statements, 2-year ITR copies, employer leave NOC, and compliant travel medical insurance.",
        tip: "OUR GUIDANCE: Proof of travel insurance with minimum €30,000 coverage valid across Cyprus is mandatory.",
      },
      {
        number: "03",
        title: "DIGITAL UPLOAD",
        description:
          "We complete the official visa form, assemble travel bookings, and lodge your files through VFS Global's preliminary electronic verification portal.",
        tip: "OUR GUIDANCE: Pre-upload verification ensures zero document rejections on appointment day.",
      },
      {
        number: "04",
        title: "VFS APPOINTMENT",
        description:
          "We book your appointment slot at the nearest VFS Cyprus Application Centre in India and organize your physical dossier with all required copies.",
        tip: "OUR GUIDANCE: Be prepared to provide digital fingerprints and biometric facial photographs at the centre.",
      },
      {
        number: "05",
        title: "DECISION & RETURN",
        description:
          "We track your application reference through the High Commission's evaluation window and ensure safe return of your stamped passport.",
        tip: "OUR GUIDANCE: Standard consular processing usually takes 7 to 10 working days.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per High Commission of the Republic of Cyprus in India & VFS Global",
    authorityNote: "As per Cyprus Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (VALID FOR AT LEAST 6 MONTHS WITH MINIMUM 2 BLANK PAGES)",
      "ALL PREVIOUS ORIGINAL PASSPORTS (SHOWING TRAVEL HISTORY)",
      "COMPLETED & SIGNED CYPRUS VISA APPLICATION FORM",
      "TWO RECENT PASSPORT PHOTOGRAPHS (35X45MM, WHITE BACKGROUND, 80% FACE COVERAGE)",
      "MANDATORY TRAVEL MEDICAL INSURANCE (MINIMUM COVERAGE €30,000 VALID IN CYPRUS)",
      "CONFIRMED ROUND-TRIP AIR TICKETS & CONFIRMED HOTEL RESERVATIONS",
      "PERSONAL BANK STATEMENTS FOR LAST 3-6 MONTHS (ORIGINAL WITH BANK STAMP & SEAL)",
      "INCOME TAX RETURNS (ITR-V FOR THE LAST 2 ASSESSMENT YEARS)",
      "EMPLOYMENT LEAVE NOC LETTER & 3 MONTHS SALARY SLIPS / BUSINESS REGISTRATION GST",
    ],
  },
  verification: {
    badge: "CYPRUS CONSULAR GUIDELINES",
    title: "WALK IN PREPARED.",
    subtitle: "Know what to expect at VFS Global Cyprus.",
    officerLabel: "VO",
    topicLabel: "Cyprus VFS Checklist",
    qa: [],
    mistakes: [],
  },
  faq: [
    {
      q: "Can I enter Cyprus with a Schengen visa?",
      a: "Yes! If you hold a valid, used double-entry or multiple-entry Category C Schengen visa, or an EU/Schengen residence permit, you may enter and stay in Cyprus without a separate visa, provided your stay does not exceed your Schengen visa validity.",
    },
    {
      q: "Is Cyprus part of the Schengen area?",
      a: "Cyprus is a full member state of the European Union, but it is not currently part of the border-free Schengen zone. Therefore, a Cyprus national visa cannot be used to travel to Schengen countries.",
    },
    {
      q: "How long does Cyprus visa processing take in India?",
      a: "Standard processing at the High Commission of Cyprus in New Delhi typically takes between 7 to 10 working days following document and biometric submission at VFS Global.",
    },
    {
      q: "Where do Indian applicants submit their Cyprus visa applications?",
      a: "Applications must be submitted through authorized VFS Global Cyprus Visa Application Centres across major Indian cities including New Delhi, Mumbai, Bengaluru, and Chennai.",
    },
  ],
};
