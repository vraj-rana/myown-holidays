import { DestinationData } from "./types";

export const bangladeshDestinationData: DestinationData = {
  country: "Bangladesh",
  countryCode: "BD",
  slug: "bangladesh",
  visaType: "Bangladesh Tourist Visa (T Category)",
  price: "Rs. 3,000/-",
  lastVerified: "2026-09-01",
  hasInterview: false,
  officialSources: [
    {
      title: "Bangladesh Online MRV Portal",
      url: "https://www.visa.gov.bd/",
      authority: "Department of Immigration and Passports, Bangladesh",
    },
    {
      title: "High Commission of Bangladesh in New Delhi",
      url: "https://bdhcdelhi.net/",
      authority: "Diplomatic Mission of Bangladesh in India",
    },
  ],
  hero: {
    eyebrow: "BANGLADESH VISA",
    titleLines: ["BANGLADESH"],
    supportingText:
      "Complete advisory for your Bangladesh Tourist Visa. From official portal registration to document assembling and IVAC application submission, we guide you seamlessly.",
    bgImage:
      "https://images.unsplash.com/photo-1585123334904-845d60e97b29?q=80&w=1600&auto=format&fit=crop",
    carouselImages: [
      {
        src: "https://images.unsplash.com/photo-1585123334904-845d60e97b29?q=80&w=600&auto=format&fit=crop",
        location: "Lalbagh Fort, Dhaka, Bangladesh",
      },
      {
        src: "https://images.unsplash.com/photo-1608958435020-e8a7109ba809?q=80&w=600&auto=format&fit=crop",
        location: "Cox's Bazar Beach, Bangladesh",
      },
      {
        src: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=600&auto=format&fit=crop",
        location: "Ahsan Manzil, Dhaka, Bangladesh",
      },
      {
        src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
        location: "Sundarbans Delta, Bangladesh",
      },
    ],
    cardTitle: "Bangladesh Tourist Visa",
    checklist: [
      "Online Government Portal Registration",
      "Address Proof & Professional NOC Audit",
      "Host Invitation & Hotel Vouchers",
      "Application Dossier Assembling for IVAC",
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
    title: "BANGLADESH VISA PROCESS",
    subtitle:
      "The verified steps to obtain your Bangladesh Tourist Visa through official consular channels in India.",
    badge: "BANGLADESH TOURIST VISA",
    cards: [
      {
        number: "/01",
        category: "PURPOSE",
        title: "ELIGIBILITY",
        badge: "TOURIST CATEGORY",
        description:
          "Verify your travel intent. The 'T' Tourist Visa permits travel for sightseeing, cultural exploration, religious pilgrimages, and visiting friends or family across Bangladesh.",
        iconType: "globe",
      },
      {
        number: "/02",
        category: "APPLICATION",
        title: "PORTAL FILING",
        badge: "VISA.GOV.BD",
        description:
          "Complete the official online visa form at visa.gov.bd. Ensure all personal information, border entry points, and contact addresses in Bangladesh are accurately detailed.",
        iconType: "form",
      },
      {
        number: "/03",
        category: "SUBMISSION",
        title: "IVAC CENTRE",
        badge: "DOSSIER LODGEMENT",
        description:
          "Submit your printed form, original passport, Indian address proof, and supporting documents at the designated Bangladesh Visa Application Centre (IVAC / BDVAC).",
        iconType: "fingerprint",
      },
      {
        number: "/04",
        category: "DECISION",
        title: "STAMPING",
        badge: "PASSPORT STICKER",
        description:
          "The High Commission / Deputy High Commission assesses your file (approx. 7–10 working days). Collect your passport with the official Bangladesh visa sticker.",
        iconType: "approval",
      },
    ],
    disclaimer:
      "Under bilateral agreements, the Government of Bangladesh charges zero consular visa fee for Indian citizens; only administrative processing fees apply.",
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description:
          "We review your intended travel itinerary, planned travel dates, entry checkpoints (by air via Dhaka or land borders like Haridaspur/Benapole), and local accommodation.",
        tip: "OUR GUIDANCE: Specifying the correct entry port (air vs. land port) is essential for smooth immigration clearance.",
      },
      {
        number: "02",
        title: "REVIEW",
        description:
          "We verify your Indian address proof (Aadhaar or utility bill), employer NOC or student ID, recent 35x45mm photographs, and confirmed hotel vouchers or host invitation letters.",
        tip: "OUR GUIDANCE: Providing a verifiable stay address in Bangladesh with local contact phone numbers prevents processing holds.",
      },
      {
        number: "03",
        title: "ONLINE LODGEMENT",
        description:
          "We fill out your complete application on the official visa.gov.bd portal, check all biographical declarations, and generate your printable PDF dossier.",
        tip: "OUR GUIDANCE: Handwritten corrections on printed forms are not accepted by the consular visa centers.",
      },
      {
        number: "04",
        title: "IVAC SUBMISSION",
        description:
          "We prepare your complete physical file organized in the High Commission's prescribed order for submission at your regional Bangladesh Visa Application Centre.",
        tip: "OUR GUIDANCE: There is zero government visa fee for Indian citizens; only centre service charges apply.",
      },
      {
        number: "05",
        title: "DECISION & RETURN",
        description:
          "We monitor your application tracking reference until the High Commission issues your visa sticker and coordinate safe passport delivery.",
        tip: "OUR GUIDANCE: Processing typically takes 7 to 10 working days.",
      },
    ],
  },
  documents: {
    title: "Required Documents",
    subtitle: "As per High Commission of Bangladesh in India & IVAC",
    authorityNote: "As per Bangladesh Immigration",
    checklistItems: [
      "ORIGINAL PASSPORT (VALID FOR MINIMUM 6 MONTHS WITH AT LEAST 2 BLANK PAGES)",
      "ALL PREVIOUS ORIGINAL PASSPORTS (IF APPLICABLE)",
      "PRINTED ONLINE VISA APPLICATION FORM FROM VISA.GOV.BD WITH SIGNATURE",
      "TWO RECENT COLOR PHOTOGRAPHS (35X45MM, WHITE BACKGROUND, TAKEN WITHIN 3 MONTHS)",
      "PROOF OF INDIAN RESIDENCE (COPY OF AADHAAR CARD, VOTER ID, OR RECENT UTILITY BILL)",
      "EMPLOYMENT LEAVE NOC / STUDENT ID CARD / BUSINESS REGISTRATION PROOF",
      "CONFIRMED HOTEL RESERVATIONS OR INVITATION LETTER WITH BANGLADESHI HOST NID COPY",
      "BANK STATEMENT FOR LAST 6 MONTHS (SHOWING SUFFICIENT FINANCIAL BALANCE)",
    ],
  },
  verification: {
    badge: "BANGLADESH CONSULAR GUIDELINES",
    title: "WALK IN PREPARED.",
    subtitle: "Know what to expect at the Bangladesh Visa Application Centre.",
    officerLabel: "VO",
    topicLabel: "IVAC Submission Checklist",
    qa: [],
    mistakes: [],
  },
  faq: [
    {
      q: "Is there an official visa fee for Indian citizens visiting Bangladesh?",
      a: "No! Under bilateral agreements between India and Bangladesh, there is no government visa fee for Indian passport holders. Applicants only pay administrative service fees charged by the visa application centre.",
    },
    {
      q: "Can Indian tourists enter Bangladesh by land borders?",
      a: "Yes. Indian tourists can enter Bangladesh via designated international land ports (such as Petrapole–Benapole, Gede–Darshana, or Agartala–Akhaura) or international airports, as long as the route is declared on your application.",
    },
    {
      q: "How long does it take to get a Bangladesh tourist visa in India?",
      a: "Standard processing at the Bangladesh High Commission / Deputy High Commissions typically takes between 7 to 10 working days following physical document submission.",
    },
    {
      q: "What residential proof is required for Indian applicants?",
      a: "Applicants must provide a clear photocopy of their Aadhaar card, voter ID, or latest utility/electricity bill verifying their current residential address in India.",
    },
  ],
};
