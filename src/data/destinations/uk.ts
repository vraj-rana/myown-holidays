import { DestinationData } from "./types";

export const ukDestinationData: DestinationData = {
  country: "United Kingdom",
  countryCode: "GB",
  slug: "uk",
  visaType: "Standard Visitor Visa",
  price: "Rs. 22,000/-",
  lastVerified: "2026-08-31",
  hasInterview: false,
  officialSources: [
    {
      title: "Standard Visitor visa guidance",
      url: "https://www.gov.uk/standard-visitor",
      authority: "UK Visas and Immigration (GOV.UK)",
    },
    {
      title: "VFS Global UK Visa Application Centre in India",
      url: "https://www.vfsglobal.com/en/individuals/index.html",
      authority: "VFS Global",
    },
  ],
  hero: {
    eyebrow: "UK VISA",
    titleLines: ["UNITED", "KINGDOM"],
    supportingText:
      "Navigate the UK visitor visa process with confidence. From online filing to VFS biometrics preparation, we guide you every step of the way.",
    bgImage:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1600&auto=format&fit=crop", // London cityscape sunset with Tower Bridge
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=600&auto=format&fit=crop",
        location: "London & Tower Bridge, UK",
      },
      {
        src: "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?q=80&w=600&auto=format&fit=crop",
        location: "Big Ben & Westminster, UK",
      },
      {
        src: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=600&auto=format&fit=crop",
        location: "Edinburgh Castle, Scotland",
      },
      {
        src: "https://images.unsplash.com/photo-1543832923-44667a44c804?q=80&w=600&auto=format&fit=crop",
        location: "Cotswolds Countryside, UK",
      },
    ],
    cardTitle: "UK Standard Visitor Visa",
    checklist: [
      "Online Application Form Assistance",
      "Document Verification & Upload",
      "VFS Biometric Slot Booking",
      "Financial Evidence Review",
      "End-to-End Application Guidance",
    ],
    quickInfo: [
      {
        icon: "file",
        label: "Visa Type",
        value: "Sticker-visa",
      },
      {
        icon: "calendar",
        label: "Length of Stay",
        value: "Up to 180 Days",
      },
      {
        icon: "clock",
        label: "Validity",
        value: "6 Mo / Multi",
      },
      {
        icon: "mapPin",
        label: "Entry",
        value: "Multiple Entry",
      },
    ],
  },
  snapshot: {
    title: "UK VISA PROCESS",
    subtitle:
      "The verified steps to secure your UK Standard Visitor Visa, from online application to passport collection.",
    badge: "UK STANDARD VISITOR VISA",
    cards: [
      {
        number: "/01",
        category: "PURPOSE",
        title: "ELIGIBILITY",
        badge: "PURPOSE OF TRAVEL",
        description:
          "Identify your travel category. The UK Standard Visitor Visa covers leisure tourism, holidays, visiting family and friends, and permitted business activities such as conferences or client meetings.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "APPLICATION",
        title: "ACCESS UK",
        badge: "GOV.UK PORTAL",
        description:
          "Complete the official online application on GOV.UK. We prepare your information, double-check all declarations, and assist with official UKVI government fee payment.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "BIOMETRICS",
        title: "VFS GLOBAL",
        badge: "BIOMETRIC APPOINTMENT",
        description:
          "Attend your scheduled appointment at the nearest VFS Global centre in India to submit your physical passport, register digital fingerprints, and take your visa photo.",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "DISPATCH",
        badge: "PASSPORT STICKER",
        description:
          "UKVI assesses your application (typically 3 weeks standard). Upon decision, your passport is returned with the official UK vignette sticker via secure courier or VFS pickup.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Visa requirements, official fees, and processing times are determined by UK Visas and Immigration (UKVI) and are subject to change.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We understand your exact purpose for visiting the UK, duration of stay, and travel history. We assess your profile against UKVI Genuine Visitor rules before lodging any form.",
        tip: "OUR GUIDANCE: If your purpose or ties need clearer evidence, we provide strategic recommendations before you apply.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We rigorously verify your financial proof, bank statements, employment leave approvals, and sponsor invitation letters for complete consistency with UKVI requirements.",
        tip: "OUR GUIDANCE: UKVI places strong emphasis on genuine financial origin and clear employment ties in India.",
      },
      {
        number: "03",
        title: "APPLICATION",
        description:
          "We assist with the complete Access UK application form on GOV.UK, upload supporting documents to the VFS portal, and handle official visa fee payment.",
        tip: "OUR GUIDANCE: Accurate document categorization on the VFS upload portal prevents unnecessary administrative delays.",
      },
      {
        number: "04",
        title: "BIOMETRICS",
        description:
          "We schedule your biometric appointment at your preferred VFS Global centre in India and provide a structured appointment dossier with instructions on what to bring.",
        tip: "OUR GUIDANCE: We ensure all barcodes, appointment confirmation letters, and original passports are properly prepared.",
      },
      {
        number: "05",
        title: "DECISION",
        description:
          "We track your application status until UKVI completes the review and ensure your passport with the official UK visa sticker is safely received.",
        tip: "OUR GUIDANCE: Your journey with us finishes only when your stamped passport is safely back in your hands.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per UK Visas and Immigration (UKVI)",
    authorityNote: "As per UK Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (VALID FOR MINIMUM 6 MONTHS WITH AT LEAST 2 BLANK PAGES)",
      "RECENT PASSPORT PHOTOGRAPHS (35X45MM, WHITE BACKGROUND, 80% FACE COVERAGE)",
      "BANK STATEMENTS (LAST 6 MONTHS SHOWING SUFFICIENT FUNDS)",
      "INCOME TAX RETURNS (ITR-V FOR LAST 2-3 YEARS)",
      "EMPLOYMENT PROOF (LAST 3 MONTHS SALARY SLIPS & LEAVE NOC LETTER)",
      "BUSINESS REGISTRATION / GST CERTIFICATE (IF SELF-EMPLOYED)",
      "TRAVEL ITINERARY & ACCOMMODATION / HOTEL RESERVATIONS",
      "INVITATION LETTER & SPONSOR FINANCIAL PROOF (IF APPLICABLE)",
    ],
  },
  verification: {
    badge: "VFS BIOMETRICS & VERIFICATION",
    title: "WALK IN PREPARED.",
    subtitle:
      "Know what to expect at your VFS Global appointment and how UKVI evaluates your profile.",
    officerLabel: "VO",
    topicLabel: "What UKVI officers look for in documentation",
    qa: [
      {
        id: 1,
        question: "Why are you visiting the United Kingdom?",
        approach:
          "State your travel purpose directly (e.g. 'Sightseeing vacation in London and Edinburgh for 10 days' or 'Visiting my sister in Birmingham'). Keep it crisp, honest, and matching your online application.",
      },
      {
        id: 2,
        question: "How are you financing your UK trip?",
        approach:
          "Declare funding clearly (e.g. 'Self-funded through my salary savings account, with 6 months of steady verified bank statements'). Highlight consistent balance without sudden unexplained lump-sum deposits.",
      },
      {
        id: 3,
        question: "What are your professional roots in India?",
        approach:
          "State your current employer, designation, and tenure (e.g. 'Senior Analyst at TCS for 5 years with approved paid leave'). Strong occupational ties prove your clear intention to return.",
      },
      {
        id: 4,
        question: "Who are you traveling with and where will you stay?",
        approach:
          "Provide confirmed hotel reservation details or host residential address clearly matching your uploaded itinerary and cover letter.",
      },
    ],
    mistakes: [
      {
        title: "UNEXPLAINED FUNDS",
        description:
          "Sudden large deposits right before applying without source evidence raise financial red flags.",
      },
      {
        title: "MISMATCHED DATES",
        description:
          "Ensure travel dates on your application, leave approval letter, and hotel bookings align perfectly.",
      },
      {
        title: "VAGUE ITINERARY",
        description:
          "Provide a clear day-by-day plan of cities and tourist landmarks you plan to visit.",
      },
      {
        title: "MISSING EMPLOYMENT PROOF",
        description:
          "Official company letterhead leave approval with contact details is essential for employed travelers.",
      },
    ],
  },
  faq: [
    {
      q: "How long can Indian citizens stay in the UK on a Standard Visitor Visa?",
      a: "A Standard Visitor Visa allows you to stay in the UK for up to 6 months (180 days) per visit for tourism, visiting relatives, or attending eligible business meetings.",
    },
    {
      q: "Are biometrics mandatory for Indian applicants?",
      a: "Yes. All Indian passport holders applying for a UK visitor visa must visit an authorized VFS Global centre in India to submit digital fingerprints and a facial photograph.",
    },
    {
      q: "How long does UK visa processing take for Indian applicants?",
      a: "The standard official UKVI processing timeframe is 3 weeks (15 working days) following your VFS biometrics appointment. Priority processing (5 working days) is also available for urgent travel.",
    },
    {
      q: "What financial proof is required for a UK tourist visa?",
      a: "You must provide original, signed, and stamped bank statements for the past 6 months showing steady personal income, along with Income Tax Returns (ITR) for the last 2 assessment years.",
    },
    {
      q: "Can I apply for a 2-year, 5-year, or 10-year long-term UK visitor visa?",
      a: "Yes. If you travel frequently to the UK, you can apply for long-term visitor visas with 2, 5, or 10 years validity. Each visit allows a maximum continuous stay of up to 6 months.",
    },
    {
      q: "How does My Own Holidays assist with my UK visa application?",
      a: "Since 2006, My Own Holidays provides end-to-end guidance: reviewing document authenticity, filling the Access UK application, uploading files to VFS, and booking your biometric appointment.",
    },
  ],
};
