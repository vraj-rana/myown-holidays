import { DestinationData } from "./types";

export const irelandDestinationData: DestinationData = {
  country: "Ireland",
  countryCode: "IE",
  slug: "ireland",
  visaType: "Ireland Short Stay Tourist Visa ('C' Visit)",
  price: "Rs. 9,000/-",
  lastVerified: "2026-09-01",
  hasInterview: false,
  officialSources: [
    {
      title: "Irish Immigration Service Delivery (ISD) — Short Stay 'C' Visa",
      url: "https://www.irishimmigration.ie/coming-to-visit-ireland/how-to-apply-for-a-short-stay-c-visit-tourist-visa/",
      authority: "Department of Justice, Ireland",
    },
    {
      title: "VFS Global Ireland Visa Application Centre",
      url: "https://visa.vfsglobal.com/ind/en/irl/",
      authority: "VFS Global India",
    },
  ],
  hero: {
    eyebrow: "IRELAND VISA",
    titleLines: ["IRELAND"],
    supportingText:
      "Specialized visa advisory for your journey to Ireland. From official AVATS online lodgement to comprehensive cover letters and VFS Global appointment booking, we guide every detail.",
    bgImage:
      "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?q=80&w=1600&auto=format&fit=crop",
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?q=80&w=800&auto=format&fit=crop",
        location: "Cliffs of Moher, Ireland",
      },
      {
        src: "https://images.unsplash.com/photo-1549918864-48ac978761a4?q=80&w=800&auto=format&fit=crop",
        location: "Dublin River Liffey & Bridges, Ireland",
      },
      {
        src: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?q=80&w=800&auto=format&fit=crop",
        location: "Galway & Connemara, Ireland",
      },
      {
        src: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
        location: "Killarney National Park, Ireland",
      },
    ],
    cardTitle: "Ireland Short Stay Tourist Visa",
    checklist: [
      "Official AVATS System Registration",
      "Cover Letter & Itinerary Drafting",
      "Financial Evidence & Large Deposit Audit",
      "VFS Biometrics & Submission Appointment",
      "End-to-End Application Guidance",
    ],
    quickInfo: [
      { icon: "file", label: "Visa Type", value: "Sticker-visa" },
      { icon: "calendar", label: "Length of Stay", value: "Up to 90 Days" },
      { icon: "clock", label: "Processing Time", value: "3–6 Weeks" },
      { icon: "mapPin", label: "Entry", value: "Single / Multiple" },
    ],
  },
  snapshot: {
    title: "IRELAND VISA PROCESS",
    subtitle:
      "The verified steps to secure your Irish Short Stay 'C' Tourist Visa through official consular channels in India.",
    badge: "IRELAND 'C' TOURIST VISA",
    cards: [
      {
        number: "/01",
        category: "PURPOSE",
        title: "ELIGIBILITY",
        badge: "SHORT STAY 'C'",
        description:
          "Verify your travel category. The Short Stay 'C' Visa permits tourism, holidays, and visiting family in Ireland for periods of up to 90 days (not part of Schengen).",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "APPLICATION",
        title: "AVATS LODGEMENT",
        badge: "ONLINE APPLICATION",
        description:
          "Complete the official AVATS (visa.inis.gov.ie) online application. Print and sign the summary application sheet with exact personal and travel details.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "SUBMISSION",
        title: "VFS GLOBAL",
        badge: "BIOMETRIC SUBMISSION",
        description:
          "Attend your appointment at VFS Global Ireland in India to submit original passports, signed declarations, full supporting evidence, and biometric fingerprints.",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "VISA OFFICE",
        badge: "PASSPORT STAMP",
        description:
          "The Embassy of Ireland Visa Office in New Delhi assesses your file. Once decided, your passport is returned containing the official Irish visa sticker.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Visa decisions and validity periods are determined exclusively by the Department of Justice of Ireland.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We review your travel purpose, itinerary across Ireland, accommodation, and whether you qualify for the British-Irish Visa Scheme (BIVS).",
        tip: "OUR GUIDANCE: Ireland is not in the Schengen zone and requires a dedicated national visa unless holding an eligible UK BIVS visa.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We audit your 6-month bank statements, employment letters, ITR records, and draft a comprehensive cover letter explaining your personal background and ties to India.",
        tip: "OUR GUIDANCE: The Irish Visa Office heavily inspects sudden large cash deposits in bank accounts; all balances must be substantiated.",
      },
      {
        number: "03",
        title: "AVATS LODGEMENT",
        description:
          "We file your application on the official AVATS portal, ensure complete accuracy across all declarations, and generate your signed summary sheet.",
        tip: "OUR GUIDANCE: Once submitted on AVATS, errors cannot be modified online, making preliminary precision critical.",
      },
      {
        number: "04",
        title: "VFS SUBMISSION",
        description:
          "We schedule your submission slot at your nearest VFS Global Ireland centre in India and assemble your complete documentary dossier in required sequence.",
        tip: "OUR GUIDANCE: Applicants must attend in person to register digital biometric fingerprints.",
      },
      {
        number: "05",
        title: "DECISION & RETURN",
        description:
          "We track your weekly decision list reference with the Embassy of Ireland Visa Office in New Delhi until your passport is securely returned.",
        tip: "OUR GUIDANCE: Ireland visa processing generally takes 3 to 6 weeks depending on seasonal volume.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per Irish Immigration Service Delivery (ISD) & VFS Global",
    authorityNote: "As per Ireland Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (VALID FOR AT LEAST 6 MONTHS BEYOND INTENDED DEPARTURE WITH 2 BLANK PAGES)",
      "ALL PREVIOUS ORIGINAL PASSPORTS (SHOWING COMPLETE PRIOR TRAVEL HISTORY)",
      "SIGNED AVATS ONLINE SUMMARY APPLICATION SHEET WITH DATE",
      "TWO RECENT COLOR PASSPORT PHOTOGRAPHS (35X45MM, WHITE BACKGROUND, SIGNED ON BACK)",
      "DETAILED PERSONAL COVER LETTER OUTLINING REASON FOR VISIT & COMMITMENT TO RETURN",
      "PERSONAL BANK STATEMENTS FOR LAST 6 MONTHS (ORIGINAL STAMPED BY BANK WITH CLEAR SOURCE OF FUNDS)",
      "INCOME TAX RETURNS (ITR-V FOR THE PAST 2-3 ASSESSMENT YEARS)",
      "EMPLOYMENT LETTER CONFIRMING PERMANENT ROLE, SALARY, AND APPROVED LEAVE DATES",
      "EVIDENCE OF COMPULSORY SOCIAL, ECONOMIC, OR PROPERTY TIES TO INDIA",
    ],
  },
  verification: {
    badge: "IRISH VISA OFFICE GUIDELINES",
    title: "WALK IN PREPARED.",
    subtitle: "Know what to expect at VFS Global Ireland.",
    officerLabel: "VO",
    topicLabel: "Ireland VFS Checklist",
    qa: [],
    mistakes: [],
  },
  faq: [
    {
      q: "Can I visit Ireland with a Schengen visa?",
      a: "No. Ireland is not a member of the Schengen area. A Schengen visa is not valid for travel to the Republic of Ireland; you must obtain a separate Irish national visa.",
    },
    {
      q: "What is the British-Irish Visa Scheme (BIVS)?",
      a: "The British-Irish Visa Scheme allows Indian citizens holding an eligible UK standard visitor visa endorsed with 'BIVS' to visit Ireland after first entering the UK, without needing a separate Irish visa.",
    },
    {
      q: "How long does it take to get an Ireland visitor visa in India?",
      a: "Standard processing at the Embassy of Ireland Visa Office in New Delhi typically takes between 3 to 6 weeks. It is strongly recommended to apply at least 8 weeks before your intended travel date.",
    },
    {
      q: "Why is the personal cover letter so important for an Irish visa?",
      a: "The Irish Visa Office relies heavily on the applicant's cover letter to understand their travel motive, relationship to any hosts, financial sustainability, and commitments obliging them to return to India.",
    },
  ],
};
