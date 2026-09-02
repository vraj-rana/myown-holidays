import { DestinationData } from "./types";

export const chinaDestinationData: DestinationData = {
  country: "China",
  countryCode: "CN",
  slug: "china",
  visaType: "Chinese Tourist Visa (L Visa)",
  price: "Rs. 11,500/-",
  lastVerified: "2026-09-01",
  hasInterview: false,
  officialSources: [
    {
      title: "Chinese Visa Application Service Center (CVASC) New Delhi",
      url: "https://www.visaforchina.cn/DEL2_EN/",
      authority: "Embassy of the People's Republic of China in India",
    },
  ],
  hero: {
    eyebrow: "CHINA VISA",
    titleLines: ["CHINA"],
    supportingText:
      "Complete advisory for your Chinese 'L' tourist visa. From CVASC online form completion to appointment booking and document submission, we guide you at every step.",
    bgImage:
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=1600&auto=format&fit=crop",
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=600&auto=format&fit=crop",
        location: "Great Wall of China, Beijing",
      },
      {
        src: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?q=80&w=600&auto=format&fit=crop",
        location: "Forbidden City, Beijing, China",
      },
      {
        src: "https://images.unsplash.com/photo-1505993597083-3bd19fb75e57?q=80&w=600&auto=format&fit=crop",
        location: "Shanghai Bund Skyline, China",
      },
      {
        src: "https://images.unsplash.com/photo-1528702748617-c64d49f918af?q=80&w=600&auto=format&fit=crop",
        location: "Guilin & Li River, China",
      },
    ],
    cardTitle: "China Tourist Visa (L Visa)",
    checklist: [
      "CVASC Online Form Completion",
      "Photo Format & Dimension Verification",
      "CVASC Submission Appointment Slot",
      "Financial Evidence & Itinerary Audit",
      "End-to-End Application Guidance",
    ],
    quickInfo: [
      { icon: "file", label: "Visa Type", value: "Sticker-visa" },
      { icon: "calendar", label: "Length of Stay", value: "Up to 30-90 Days" },
      { icon: "clock", label: "Processing Time", value: "1–2 Weeks" },
      { icon: "mapPin", label: "Entry", value: "Single / Double" },
    ],
  },
  snapshot: {
    title: "CHINA VISA PROCESS",
    subtitle:
      "The verified steps to obtain your China Tourist L Visa through the Chinese Visa Application Service Center.",
    badge: "CHINA 'L' TOURIST VISA",
    cards: [
      {
        number: "/01",
        category: "PURPOSE",
        title: "ELIGIBILITY",
        badge: "TOURISM (L VISA)",
        description:
          "Determine your travel category. The China 'L' Visa is specifically designed for international tourists visiting China for sightseeing, leisure, or family visits.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "APPLICATION",
        title: "CVASC PORTAL",
        badge: "ONLINE FORM",
        description:
          "Complete the official electronic visa application form on the CVASC portal. Ensure all personal, occupational, and travel history details match your passport.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "SUBMISSION",
        title: "CVASC CENTER",
        badge: "PHYSICAL LODGEMENT",
        description:
          "Attend your scheduled appointment at the CVASC centre (New Delhi, Mumbai, or Kolkata) to submit original passports, signed forms, and biometric data.",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "COLLECTION",
        badge: "PASSPORT STAMP",
        description:
          "The Chinese Embassy reviews the application (typically within 4–7 working days). Collect your passport containing the official Chinese visa foil.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Visa approval, entry duration, and validity are at the sole discretion of the Embassy of the People's Republic of China in India.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We review your travel dates, planned Chinese cities, accommodation arrangements, and previous Chinese travel records to determine the correct entry category.",
        tip: "OUR GUIDANCE: Having a coherent day-wise itinerary aligned with hotel bookings prevents common CVASC return notices.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We audit your complete document set: 6-month bank statements, employment NOC or business GST certificate, photo dimensions (33x48mm), and travel reservations.",
        tip: "OUR GUIDANCE: China enforces strict photo guidelines (white background, no spectacles, no dark clothing matching the background).",
      },
      {
        number: "03",
        title: "APPLICATION",
        description:
          "We fill out your application on the official CVASC portal, upload digital photographs, and generate your printable confirmation barcode dossier.",
        tip: "OUR GUIDANCE: CVASC does not accept handwritten forms; electronic accuracy is strictly mandatory.",
      },
      {
        number: "04",
        title: "CVASC APPOINTMENT",
        description:
          "We schedule your submission slot at the designated Chinese Visa Application Service Center in New Delhi, Mumbai, or Kolkata, and prepare your physical submission file.",
        tip: "OUR GUIDANCE: Ensure all original passports (current and previous) are organized in chronological order.",
      },
      {
        number: "05",
        title: "DECISION & DISPATCH",
        description:
          "We monitor your application tracking number until the Embassy concludes assessment and assist you in retrieving your stamped passport from the CVASC.",
        tip: "OUR GUIDANCE: Express processing options are available at the centre for urgent travel requirements.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per Chinese Visa Application Service Center (CVASC)",
    authorityNote: "As per China Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (VALID FOR MINIMUM 6 MONTHS WITH AT LEAST 2 BLANK VISA PAGES)",
      "COPY OF PASSPORT BIO DATA PAGES & ALL PREVIOUS CHINESE VISAS (IF ANY)",
      "PRINTED CVASC ONLINE APPLICATION FORM & SIGNED CONFIRMATION PAGE",
      "TWO RECENT COLOR PHOTOGRAPHS (33X48MM, WHITE BACKGROUND, 70-80% FACE, BARE HEAD)",
      "CONFIRMED ROUND-TRIP AIR TICKET BOOKINGS & HOTEL RESERVATIONS",
      "PERSONAL BANK STATEMENTS (LAST 6 MONTHS WITH OFFICIAL BANK SEAL & STAMP)",
      "INCOME TAX RETURNS (ITR-V FOR LAST 2 ASSESSMENT YEARS)",
      "EMPLOYMENT LEAVE SANCTION NOC LETTER / BUSINESS REGISTRATION GST COPY",
    ],
  },
  verification: {
    badge: "CVASC SUBMISSION GUIDELINES",
    title: "WALK IN PREPARED.",
    subtitle: "Know what to expect at the Chinese Visa Application Service Center.",
    officerLabel: "VO",
    topicLabel: "CVASC Submission Checklist",
    qa: [],
    mistakes: [],
  },
  faq: [
    {
      q: "How long does it take to process a China tourist visa for Indian citizens?",
      a: "Standard processing at the Chinese Visa Application Service Center (CVASC) typically takes 4 to 7 working days once submitted at the center. Express service is also available for an additional fee.",
    },
    {
      q: "Can Indian applicants apply for a China visa by post?",
      a: "No. The Embassy and CVASC do not accept postal submissions. Applications and passports must be submitted in person or by an authorized representative at a CVASC centre (New Delhi, Mumbai, or Kolkata).",
    },
    {
      q: "What is the permitted stay on a single-entry China tourist (L) visa?",
      a: "A standard single-entry tourist visa typically grants a stay of 30 days per visit, valid for entry within 3 months from the date of issue.",
    },
    {
      q: "What photo specifications are required for a China visa?",
      a: "Photos must be 33mm wide by 48mm high, taken within the last 6 months against a pure white background, with full front view, bare head, and neutral expression.",
    },
  ],
};
