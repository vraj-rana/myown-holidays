import { DestinationData } from "./types";

export interface EvisaConfig {
  country: string;
  countryCode: string;
  slug: string;
  price: string;
  processingTime: string;
  stayDuration: string;
  entryType: string;
  officialPortal: string;
  officialSources: { title: string; url: string; authority: string }[];
  titleLines: string[];
  supportingText: string;
  bgImage: string;
  carouselImages: { src: string; location: string }[];
  cardTitle: string;
  specificChecklist: string[];
  portalStepDetail: string;
  visaOnArrival?: boolean;
  visaOnArrivalBadge?: string;
  faqs?: { q: string; a: string }[];
}

export function buildEvisaDestination(config: EvisaConfig): DestinationData {
  const defaultFaqs = [
    {
      q: `Do I need to visit an embassy or VFS centre for a ${config.country} e-Visa?`,
      a: `No! The ${config.country} e-Visa is 100% digital. There are zero physical visits or biometric appointments required. The entire process is completed online, and your official e-Visa is sent directly as a digital PDF.`,
    },
    {
      q: `How quickly will my ${config.country} e-Visa be processed?`,
      a: `Standard processing takes ${config.processingTime} from the date of online government submission.`,
    },
    {
      q: `What documents are required for a ${config.country} e-Visa?`,
      a: "Only clear digital copies are needed: passport bio page scan (valid for at least 6 months), recent digital passport photograph (white background), confirmed flight itinerary, and hotel booking confirmation.",
    },
    {
      q: `How do I receive my ${config.country} e-Visa?`,
      a: "Once approved by the immigration department, your official electronic visa is issued with a verifiable QR/barcode and delivered directly to your registered email and WhatsApp.",
    },
  ];

  return {
    country: config.country,
    countryCode: config.countryCode,
    slug: config.slug,
    visaType: `${config.country} Official e-Visa`,
    price: config.price,
    lastVerified: "2026-09-01",
    hasInterview: false,
    visaOnArrival: config.visaOnArrival,
    visaOnArrivalBadge: config.visaOnArrivalBadge,
    officialSources: config.officialSources,
    hero: {
      eyebrow: "ELECTRONIC VISA",
      titleLines: config.titleLines,
      supportingText: config.supportingText,
      bgImage: config.bgImage,
      carouselImages: config.carouselImages,
      cardTitle: config.cardTitle,
      checklist: config.specificChecklist,
      quickInfo: [
        { icon: "file", label: "Visa Type", value: "e-Visa (Digital)" },
        { icon: "calendar", label: "Length of Stay", value: config.stayDuration },
        { icon: "clock", label: "Processing Time", value: config.processingTime },
        { icon: "mapPin", label: "Entry Type", value: config.entryType },
      ],
    },
    snapshot: {
      title: `${config.country.toUpperCase()} E-VISA PROCESS`,
      subtitle: `100% online electronic application with direct digital issuance.`,
      badge: `${config.country.toUpperCase()} E-VISA`,
      cards: [
        {
          number: "/01",
          category: "DIGITAL",
          title: "SCAN AUDIT",
          badge: "ZERO APPOINTMENTS",
          description:
            "Upload clean passport front/back scans and digital photo. Our team audits resolution, clarity, and sovereign spec compliance.",
          iconType: "form",
        },
        {
          number: "/02",
          category: "PORTAL",
          title: "OFFICIAL FILING",
          badge: config.officialPortal,
          description: config.portalStepDetail,
          iconType: "form",
        },
        {
          number: "/03",
          category: "GOVERNMENT",
          title: "IMMIGRATION AUDIT",
          badge: "FAST APPROVAL",
          description: `The sovereign immigration department processes your electronic dossier (${config.processingTime}). No physical biometrics required.`,
          iconType: "fingerprint",
        },
        {
          number: "/04",
          category: "DELIVERY",
          title: "INSTANT PDF",
          badge: "DIRECT DELIVERY",
          description:
            "Receive your official government-verified e-Visa with scannable QR code directly on email and WhatsApp ready for travel.",
          iconType: "approval",
        },
      ],
      disclaimer:
        "Processing times and visa granting remain at the discretion of the sovereign immigration authority.",
    },
    journey: {
      title: "100% ONLINE E-VISA JOURNEY",
      subtitle: "Frictionless digital processing from start to finish.",
      steps: [
        {
          number: "01",
          title: "SUBMIT DIGITAL COPIES",
          description: `Share high-quality digital scans of your Indian passport (minimum 6 months validity) and a white-background digital photograph via our secure portal.`,
          tip: "OUR GUIDANCE: No physical passports are held. You keep your original passport with you at all times.",
        },
        {
          number: "02",
          title: "TECHNICAL DOSSIER AUDIT",
          description:
            "Our visa specialists format, crop, and verify your digital files against the exact pixel dimensions and file-size constraints of the immigration portal.",
          tip: "OUR GUIDANCE: Blurred scans or incorrect photo ratios are the #1 cause of electronic visa rejections.",
        },
        {
          number: "03",
          title: "MINISTRY LODGEMENT",
          description: `We lodge your electronic visa application on the official sovereign portal (${config.officialPortal}) and complete all statutory government fees.`,
          tip: "OUR GUIDANCE: Every applicant receives an official application reference number for real-time tracking.",
        },
        {
          number: "04",
          title: "IMMIGRATION APPROVAL",
          description: `The sovereign immigration authority reviews and approves your electronic travel authorization within ${config.processingTime}.`,
          tip: "OUR GUIDANCE: We monitor status updates around the clock until clearance is granted.",
        },
        {
          number: "05",
          title: "PDF DISPATCH TO WHATSAPP & EMAIL",
          description:
            "Your official barcoded e-Visa PDF is generated, verified, and sent straight to your WhatsApp and email. Simply print and fly!",
          tip: "OUR GUIDANCE: Carry a printed copy of your e-Visa along with your passport for airline check-in and immigration clearance.",
        },
      ],
    },
    documents: {
      title: "Required Documents",
      subtitle: `As per ${config.country} Immigration Authority`,
      authorityNote: `As per ${config.country} e-Visa Portal`,
      checklistItems: [
        "COLOUR SCAN OF INDIAN PASSPORT FIRST & LAST PAGES (VALID FOR AT LEAST 6 MONTHS)",
        "RECENT DIGITAL PASSPORT-SIZE PHOTOGRAPH (PLAIN WHITE BACKGROUND, 80% FACE FOCUS)",
        "CONFIRMED RETURN FLIGHT TICKETS",
        "HOTEL RESERVATION CONFIRMATION / PROOF OF ACCOMMODATION",
        "PROOF OF SUFFICIENT TRAVEL FUNDS (INTERNATIONAL DEBIT/CREDIT CARD OR BANK PROOF)",
      ],
    },
    verification: {
      badge: "ONLINE APPLICATION GUIDELINES",
      title: "WALK IN PREPARED.",
      subtitle: "Important requirements for smooth immigration clearance.",
      officerLabel: "IMMIGRATION",
      topicLabel: "Travel Checklist",
      qa: [],
      mistakes: [],
    },
    faq: config.faqs && config.faqs.length > 0 ? config.faqs : defaultFaqs,
  };
}
