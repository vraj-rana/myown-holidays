import { DestinationData } from "./types";

export const canadaDestinationData: DestinationData = {
  country: "Canada",
  countryCode: "CA",
  slug: "canada",
  visaType: "Visitor Visa (Temporary Resident Visa - TRV)",
  price: "Rs. 20,000/-",
  lastVerified: "2026-08-31",
  hasInterview: false,
  officialSources: [
    {
      title: "Visit Canada - Visitor Visa eligibility & process",
      url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html",
      authority: "Immigration, Refugees and Citizenship Canada (IRCC)",
    },
    {
      title: "VFS Global Canada Visa Application Centre (CVAC) India",
      url: "https://www.vfsglobal.ca/canada/",
      authority: "VFS Global",
    },
  ],
  hero: {
    eyebrow: "CANADA VISA",
    titleLines: ["CANADA"],
    supportingText:
      "Explore the breathtaking landscapes and vibrant cities of Canada. From IRCC portal lodging to passport submission via VFS, we make your Canadian visa seamless.",
    bgImage:
      "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=1600&auto=format&fit=crop", // Lake Louise / Banff Canadian Rockies
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=800&auto=format&fit=crop",
        location: "Banff & Canadian Rockies, Canada",
      },
      {
        src: "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?q=80&w=800&auto=format&fit=crop",
        location: "Toronto Skyline & CN Tower, Canada",
      },
      {
        src: "https://images.unsplash.com/photo-1560814304-4f05b62af116?q=80&w=800&auto=format&fit=crop",
        location: "Vancouver Harbor & Coastal Mountains, Canada",
      },
      {
        src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=800&auto=format&fit=crop",
        location: "Niagara Falls, Ontario, Canada",
      },
    ],
    cardTitle: "Canada Visitor Visa (TRV)",
    checklist: [
      "IRCC Portal Application Filing",
      "Financial Portfolio Audit",
      "VFS Biometric Letter Booking",
      "Passport Submission (OPR) Support",
      "End-to-End Visa Guidance",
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
        value: "Up to 6 Months",
      },
      {
        icon: "clock",
        label: "Validity",
        value: "Up to 10 Years",
      },
      {
        icon: "mapPin",
        label: "Entry",
        value: "Multiple Entry",
      },
    ],
  },
  snapshot: {
    title: "CANADA VISA PROCESS",
    subtitle:
      "The verified 2-stage process for your Canada Visitor Visa (TRV), from online IRCC filing to passport stamping.",
    badge: "CANADA VISITOR VISA (TRV)",
    cards: [
      {
        number: "/01",
        category: "PURPOSE",
        title: "ELIGIBILITY",
        badge: "TRAVEL INTENT",
        description:
          "Determine your visitor category. The Temporary Resident Visa (TRV) allows Indian passport holders to travel to Canada for tourism, holidays, visiting family or friends, and attending business conferences.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "APPLICATION",
        title: "IRCC PORTAL",
        badge: "DIGITAL FILING",
        description:
          "We prepare and file your complete application on the official IRCC portal with scanned identity proof, financial records, employment verification, and travel itinerary.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "BIOMETRICS",
        title: "VFS CVAC",
        badge: "BIOMETRIC LETTER",
        description:
          "Upon receiving your Biometric Instruction Letter (BIL), attend your appointment at a VFS Canada Visa Application Centre in India for digital fingerprints and photo.",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "STAMPING",
        badge: "PASSPORT REQUEST (OPR)",
        description:
          "When IRCC approves your application, they issue an Original Passport Request (OPR). We submit your passport to VFS Global for official counterfoil foil sticker stamping.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Visa decisions and validity periods are determined exclusively by Immigration, Refugees and Citizenship Canada (IRCC).",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We assess your travel objectives, previous travel records, family connections in Canada, and financial profile to establish strong ties to India as required by IRCC.",
        tip: "OUR GUIDANCE: Demonstrating substantial social, professional, and financial roots in India is paramount for Canadian visitor visa success.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We review your document dossier: 6-month bank statements, ITR records, employment leaves or business GST proofs, and host invitation letters with Canadian status proof.",
        tip: "OUR GUIDANCE: Ensuring complete consistency between financial declarations and supporting bank balances prevents IRCC misrepresentation flags.",
      },
      {
        number: "03",
        title: "APPLICATION",
        description:
          "We fill out your complete application on the IRCC portal, merge and compress supporting files according to strict IRCC size limits, and assist with government fee payment.",
        tip: "OUR GUIDANCE: Proper structuring of family information and travel history forms guarantees seamless electronic intake by Canadian visa officers.",
      },
      {
        number: "04",
        title: "BIOMETRICS",
        description:
          "When IRCC issues your Biometric Instruction Letter (BIL), we book your appointment slot at your nearest VFS Canada Visa Application Centre (CVAC) across India.",
        tip: "OUR GUIDANCE: Canadian biometrics remain valid for 10 years for subsequent Canadian visitor visa renewals.",
      },
      {
        number: "05",
        title: "DECISION & STAMPING",
        description:
          "Upon approval, IRCC issues a Passport Submission Letter (OPR). We guide you through sending your physical passport to VFS for the official Canadian visa counterfoil sticker.",
        tip: "OUR GUIDANCE: We monitor two-way courier transit until your stamped passport is safely back in your possession.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per Immigration, Refugees and Citizenship Canada (IRCC)",
    authorityNote: "As per Canada Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (VALID FOR AT LEAST 6 MONTHS WITH BLANK PAGES)",
      "DIGITAL VISA PHOTOGRAPHS (35X45MM, WHITE BACKGROUND, NEUTRAL EXPRESSION, 80% FACE)",
      "PERSONAL BANK STATEMENTS (LAST 6 MONTHS WITH SUFFICIENT LIQUID FUNDS)",
      "INCOME TAX RETURNS (ITR-V ACKNOWLEDGEMENT FOR LAST 2-3 YEARS)",
      "EMPLOYMENT VERIFICATION / NOC LEAVE LETTER & 3 MONTHS SALARY SLIPS",
      "BUSINESS INCORPORATION / GST CERTIFICATE / AUDITED ACCOUNTS (IF SELF-EMPLOYED)",
      "ROUND-TRIP FLIGHT RESERVATION & CONFIRMED HOTEL ACCOMMODATION ITINERARY",
      "INVITATION LETTER WITH CANADIAN STATUS PROOF / PR CARD (IF VISITING FAMILY)",
    ],
  },
  verification: {
    badge: "IRCC VERIFICATION & VFS SUBMISSION",
    title: "WALK IN PREPARED.",
    subtitle:
      "Know how Canadian immigration officers evaluate your application and what to prepare for VFS CVAC.",
    officerLabel: "VO",
    topicLabel: "What IRCC visa officers look for in documentation",
    qa: [
      {
        id: 1,
        question: "What is the purpose of your visit to Canada?",
        approach:
          "Explain your travel itinerary clearly (e.g. 'Vacation exploring Toronto, Montreal, and Niagara Falls for 14 days' or 'Visiting my son who is a Permanent Resident in Vancouver'). State clear departure intentions.",
      },
      {
        id: 2,
        question: "How will you financially support your stay in Canada?",
        approach:
          "Provide verifiable bank statements demonstrating sufficient liquid savings to comfortably cover flights, lodging, local transport, and living expenses throughout your Canadian trip.",
      },
      {
        id: 3,
        question: "What ties guarantee your return to India?",
        approach:
          "Demonstrate stable ongoing employment with approved leave, active business commitments, residential property ownership, or close immediate family residing in India.",
      },
      {
        id: 4,
        question: "How does the Canadian passport stamping work?",
        approach:
          "Canada does not require physical passport submission during initial online application. Only after online approval (OPR letter), you submit your passport to VFS Global for visa sticker insertion.",
      },
    ],
    mistakes: [
      {
        title: "UNVERIFIED TIES TO INDIA",
        description:
          "Failing to prove strong family, professional, or financial reasons to return home is the leading cause of visitor refusals.",
      },
      {
        title: "LACK OF FINANCIAL HISTORY",
        description:
          "Submitting bank accounts opened recently or with unverified cash deposits weakens credibility.",
      },
      {
        title: "INCONSISTENT TRAVEL DATES",
        description:
          "Ensure duration of stay in your purpose of travel letter matches your employer's approved leave days.",
      },
      {
        title: "MISSING HOST STATUS PROOF",
        description:
          "When visiting family in Canada, always attach their Canadian PR card, citizenship certificate, and Notice of Assessment (NOA).",
      },
    ],
  },
  faq: [
    {
      q: "Do Indian passport holders need a visitor visa to enter Canada?",
      a: "Yes. Indian citizens must hold a valid Temporary Resident Visa (TRV / Visitor Visa) before boarding a flight to Canada, as Indian passports are not eligible for eTA.",
    },
    {
      q: "How long is a Canada Visitor Visa valid for?",
      a: "Canada generally issues multiple-entry visitor visas valid up to the expiration date of your current passport (maximum up to 10 years). Each stay permits up to 6 months.",
    },
    {
      q: "How does the Canada biometric requirement work for Indians?",
      a: "After submitting your online IRCC application, you receive a Biometric Instruction Letter (BIL). You must visit a VFS Canada Visa Application Centre (CVAC) within 30 days to give fingerprints and photo. Biometrics remain valid for 10 years.",
    },
    {
      q: "What is an OPR (Original Passport Request) letter?",
      a: "An OPR letter is issued by IRCC once your visa application is approved online. It instructs you to submit your physical passport to VFS Global so the official counterfoil visa sticker can be stamped into your passport.",
    },
    {
      q: "How long does it take to get a Canada visitor visa?",
      a: "Processing times fluctuate dynamically depending on seasonal application volumes at the Canadian High Commission in New Delhi and IRCC processing centers (typically ranging between 4 to 8 weeks).",
    },
    {
      q: "How does My Own Holidays help with Canadian visas?",
      a: "Since 2006, My Own Holidays assists Indian travelers with end-to-end support: reviewing financial portfolios, filing on the official IRCC portal, booking VFS biometric appointments, and handling OPR passport submission.",
    },
  ],
};
