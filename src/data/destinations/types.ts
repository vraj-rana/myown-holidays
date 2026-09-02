export interface QuickInfoItem {
  icon: "file" | "calendar" | "clock" | "mapPin" | "shield" | "fingerprint";
  label: string;
  value: string;
}

export interface CarouselImage {
  src: string;
  location: string;
}

export interface SnapshotCard {
  number: string;
  category: string;
  title: string;
  badge: string;
  description: string;
  iconType: "globe" | "form" | "fingerprint" | "passport" | "approval";
}

export interface JourneyStep {
  number: string;
  title: string;
  description: string;
  tip: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  description: string;
}

export interface VerificationQA {
  id: number;
  question: string;
  approach: string;
}

export interface VerificationMistake {
  title: string;
  description: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface OfficialSource {
  title: string;
  url: string;
  authority: string;
}

export interface DestinationData {
  country: string;
  countryCode: string;
  slug: string;
  visaType: string;
  price: string;
  lastVerified: string;
  hasInterview?: boolean | undefined;
  visaOnArrival?: boolean | undefined;
  visaOnArrivalBadge?: string | undefined;
  officialSources: OfficialSource[];
  hero: {
    eyebrow: string;
    titleLines: string[];
    supportingText: string;
    bgImage: string;
    carouselImages: CarouselImage[];
    cardTitle: string;
    checklist: string[];
    quickInfo: QuickInfoItem[];
  };
  snapshot: {
    title: string;
    subtitle: string;
    badge: string;
    cards: SnapshotCard[];
    disclaimer: string;
  };
  journey: {
    title: string;
    subtitle: string;
    steps: JourneyStep[];
  };
  documents: {
    title: string;
    subtitle: string;
    authorityNote: string;
    checklistItems: string[];
  };
  verification: {
    badge: string;
    title: string;
    subtitle: string;
    officerLabel: string;
    topicLabel: string;
    qa: VerificationQA[];
    mistakes: VerificationMistake[];
  };
  faq: FAQItem[];
}
