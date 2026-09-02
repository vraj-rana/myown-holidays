import { DestinationData } from "./types";

export const australiaDestinationData: DestinationData = {
  country: "Australia",
  countryCode: "AU",
  slug: "australia",
  visaType: "Visitor Visa (Subclass 600) — Tourist Stream",
  price: "Rs. 22,000/-",
  lastVerified: "2026-08-31",
  hasInterview: false,
  officialSources: [
    {
      title: "Visitor visa (subclass 600) Tourist stream",
      url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas",
      authority: "Australian Department of Home Affairs",
    },
    {
      title: "Australian Biometric Collection Centre (ABCC) in India",
      url: "https://www.vfsglobal.com/en/individuals/index.html",
      authority: "VFS Global",
    },
  ],
  hero: {
    eyebrow: "AUSTRALIA VISA",
    titleLines: ["AUSTRALIA"],
    supportingText:
      "Plan your Australian holiday with complete peace of mind. From ImmiAccount lodgement to biometrics and digital visa grant notification, we guide you at every step.",
    bgImage:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=1600&auto=format&fit=crop", // Sydney Opera House & Harbour at golden hour
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=600&auto=format&fit=crop",
        location: "Sydney Opera House & Harbour, Australia",
      },
      {
        src: "https://images.unsplash.com/photo-1514395462725-fb4566210144?q=80&w=600&auto=format&fit=crop",
        location: "Melbourne Cityscape & Yarra River, Australia",
      },
      {
        src: "https://images.unsplash.com/photo-1589330273594-fade1ee91647?q=80&w=600&auto=format&fit=crop",
        location: "Great Barrier Reef & Whitsundays, Australia",
      },
      {
        src: "https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?q=80&w=600&auto=format&fit=crop",
        location: "Gold Coast Beaches & Queensland, Australia",
      },
    ],
    cardTitle: "Australia Visitor Visa (Subclass 600)",
    checklist: [
      "ImmiAccount Application Lodgement",
      "Financial Capacity & ITR Review",
      "VFS Biometrics Letter Scheduling",
      "Digital Grant & VEVO Verification",
      "End-to-End Travel Advisory",
    ],
    quickInfo: [
      {
        icon: "file",
        label: "Visa Type",
        value: "Digital-visa",
      },
      {
        icon: "calendar",
        label: "Length of Stay",
        value: "3, 6 or 12 Mo",
      },
      {
        icon: "clock",
        label: "Validity",
        value: "Up to 1-3 Years",
      },
      {
        icon: "mapPin",
        label: "Entry",
        value: "Multiple Entry",
      },
    ],
  },
  snapshot: {
    title: "AUSTRALIA VISA PROCESS",
    subtitle:
      "The verified digital process for your Australian Visitor Visa (Subclass 600), from ImmiAccount lodgement to electronic visa grant.",
    badge: "AUSTRALIA VISITOR VISA (SUBCLASS 600)",
    cards: [
      {
        number: "/01",
        category: "PURPOSE",
        title: "ELIGIBILITY",
        badge: "TOURIST STREAM",
        description:
          "Verify your travel intent. The Subclass 600 Tourist Stream allows Indian passport holders to visit Australia for holidays, sightseeing, visiting relatives, or short-term recreational travel.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "APPLICATION",
        title: "IMMIACCOUNT",
        badge: "ONLINE LODGEMENT",
        description:
          "We compile your supporting dossier and lodge your formal visa application online directly through the Australian Department of Home Affairs ImmiAccount portal.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "BIOMETRICS",
        title: "VFS ABCC",
        badge: "BIOMETRIC APPOINTMENT",
        description:
          "Following online lodgement, receive your official Biometrics Requirement Letter and visit a VFS Australian Biometric Collection Centre (ABCC) in India for digital fingerprints and photo.",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "DIGITAL GRANT",
        badge: "LABEL-FREE VISA (VEVO)",
        description:
          "Australia issues label-free electronic visas. Once approved, you receive an official Visa Grant Notification letter digitally linked to your Indian passport number via VEVO.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Visa grant decisions, conditions (such as 8101 No Work), and permitted stay durations are determined exclusively by the Australian Department of Home Affairs.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We evaluate your travel plans, intended duration of stay in Australia, and current employment/business standing in India to align with Home Affairs Genuine Temporary Entrant criteria.",
        tip: "OUR GUIDANCE: Demonstrating that your trip is temporary with clear commitments requiring return to India is the cornerstone of Australian visa approval.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We review your financial profile: 6 months bank statements, 2-3 years Income Tax Returns, salary slips or business registration, and family/sponsor invitation letters.",
        tip: "OUR GUIDANCE: Home Affairs expects clear proof of financial capability to self-fund your stay, internal domestic travel, and return flights.",
      },
      {
        number: "03",
        title: "APPLICATION",
        description:
          "We lodge your complete Subclass 600 application on ImmiAccount, upload high-resolution color document scans, and manage government charge payments.",
        tip: "OUR GUIDANCE: Uploading complete, clear documentation at initial lodgement significantly speeds up decision timeframes.",
      },
      {
        number: "04",
        title: "BIOMETRICS",
        description:
          "We obtain your Biometrics Requirement Letter and schedule your biometric data capture slot at your nearest VFS Australian Biometric Collection Centre (ABCC) in India.",
        tip: "OUR GUIDANCE: Biometrics should be completed within 14 days of lodgement to maintain optimal application processing velocity.",
      },
      {
        number: "05",
        title: "DECISION & GRANT",
        description:
          "Once Home Affairs concludes assessment, your Visa Grant Notification Letter is issued electronically. We verify your grant details on VEVO (Visa Entitlement Verification Online).",
        tip: "OUR GUIDANCE: No physical passport sticker is required — your visa is electronically linked to your passport ready for airline boarding.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per Australian Department of Home Affairs",
    authorityNote: "As per Australia Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (ALL NOTARIZED PAGES & VALID FOR MINIMUM 6 MONTHS)",
      "RECENT PASSPORT PHOTOGRAPHS (35X45MM, WHITE BACKGROUND, 80% FACE COVERAGE)",
      "NATIONAL IDENTITY PROOF (NOTARIZED AADHAAR CARD & PAN CARD COPY)",
      "BANK STATEMENTS FOR LAST 6 MONTHS (SHOWING SUFFICIENT FUNDS)",
      "INCOME TAX RETURNS (ITR-V FOR THE LAST 3 ASSESSMENT YEARS)",
      "LEAVE SANCTION NOC LETTER FROM EMPLOYER & LAST 3 MONTHS SALARY SLIPS",
      "BUSINESS PROOF (GST REGISTRATION / COMPANY MOA / AUDITED FINANCIALS)",
      "DETAILED DAY-TO-DAY TRAVEL PLAN & COVER LETTER ON A4 PAPER",
      "SPONSOR INVITATION LETTER & AUSTRALIAN STATUS PROOF (IF VISITING FAMILY)",
    ],
  },
  verification: {
    badge: "HOME AFFAIRS ASSESSMENT & ABCC BIOMETRICS",
    title: "WALK IN PREPARED.",
    subtitle:
      "Understand how Home Affairs assesses your Genuine Temporary Entrant status and what is required at VFS ABCC.",
    officerLabel: "VO",
    topicLabel: "What Australian immigration officers evaluate",
    qa: [
      {
        id: 1,
        question: "What is your main intention for visiting Australia?",
        approach:
          "State your purpose clearly (e.g. 'Sightseeing tour covering Sydney, Melbourne, and the Great Barrier Reef for 16 days' or 'Visiting my daughter for her university graduation in Brisbane').",
      },
      {
        id: 2,
        question: "How will you fund your stay in Australia?",
        approach:
          "Provide documented evidence of liquid bank funds and steady income. For sponsored trips, include the sponsor's Australian employment letter and bank statements.",
      },
      {
        id: 3,
        question: "What ties ensure you will leave Australia before visa expiry?",
        approach:
          "Highlight permanent employment in India with approved leave, running business operations, family responsibilities, and ongoing assets in India.",
      },
      {
        id: 4,
        question: "Do I get a physical sticker in my passport for Australia?",
        approach:
          "No. Australia has transitioned to 100% digital, label-free visas. Your visa grant notice contains your Visa Grant Number and is verified electronically at airport check-in via VEVO.",
      },
    ],
    mistakes: [
      {
        title: "INCOMPLETE DOCUMENTATION",
        description:
          "Failing to attach financial proof or leave letters during initial lodgement leads to delays or refusal.",
      },
      {
        title: "UNVERIFIED SPONSORSHIP",
        description:
          "If staying with friends/relatives, always provide their Australian visa/passport copy, address proof, and invitation letter.",
      },
      {
        title: "DISCREPANCIES IN EMPLOYMENT",
        description:
          "Ensure designation and salary mentioned on your ImmiAccount match your bank credit transactions exactly.",
      },
      {
        title: "IGNORING BIOMETRICS DEADLINE",
        description:
          "Always attend your VFS ABCC appointment within the 14-day window specified in your requirement letter.",
      },
    ],
  },
  faq: [
    {
      q: "Which visa should Indian tourists apply for when visiting Australia?",
      a: "Indian passport holders should apply for the Visitor Visa (Subclass 600) — Tourist Stream (Apply Outside Australia) through the Department of Home Affairs ImmiAccount portal.",
    },
    {
      q: "Does Australia issue a physical visa sticker on the passport?",
      a: "No. Australian visas are completely label-free (digital). Your visa is electronically linked to your Indian passport number and can be checked anytime on the official VEVO system.",
    },
    {
      q: "Are biometrics mandatory for Indian applicants applying for Australian visas?",
      a: "Yes. After submitting your application online, you will receive a Biometrics Requirement Letter to attend an appointment at an authorized VFS Australian Biometric Collection Centre (ABCC) in India.",
    },
    {
      q: "How long can I stay in Australia on a Subclass 600 visitor visa?",
      a: "Depending on your travel purpose and profile assessment, Home Affairs typically grants stays of 3 months, 6 months, or up to 12 months with single or multiple entry validity.",
    },
    {
      q: "How long does Australian tourist visa processing take?",
      a: "Processing times vary based on application completeness and seasonal workload (generally ranging between 3 to 6 weeks). Applying with complete documentation at lodgement speeds up decision time.",
    },
    {
      q: "How does My Own Holidays assist with Australian visitor visas?",
      a: "Since 2006, My Own Holidays assists Indian travelers with complete digital guidance: document review, ImmiAccount filing, VFS biometric booking, and VEVO grant verification.",
    },
  ],
};
