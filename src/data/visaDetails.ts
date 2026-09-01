export interface VisaJourneyStep {
  number: string;
  title: string;
  description: string;
  tip?: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  description: string;
}

export interface JourneyStage {
  id: string;
  label: string;
  focusTitle: string;
  points: string[];
}

export interface InterviewQA {
  id: number;
  question: string;
  approach: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface VisaDetailData {
  country: string;
  countryCode: string;
  visaType: string;
  hero: {
    eyebrow: string;
    title: string;
    supportingText: string;
    image: string;
  };
  snapshot: {
    title: string;
    subtitle: string;
    purpose: string[];
    application: string;
    interview: string;
    fees: string;
    disclaimer: string;
  };
  journey: {
    title: string;
    subtitle: string;
    steps: VisaJourneyStep[];
  };
  documents: {
    title: string;
    subtitle: string;
    leftStack: DocumentItem[];
    rightEssential: string[];
    rightSupporting: string[];
  };
  stages: JourneyStage[];
  interview: {
    title: string;
    subtitle: string;
    qa: InterviewQA[];
    mistakes: {
      title: string;
      description: string;
    }[];
  };
  trust: {
    title: string;
    description: string;
    stats: {
      val: string;
      label: string;
    }[];
  };
  faq: FAQItem[];
}

export const usaVisaDetail: VisaDetailData = {
  country: "USA",
  countryCode: "US",
  visaType: "B1/B2 Visitor Visa",
  hero: {
    eyebrow: "USA VISA",
    title: "Unlock Your American Dream, Simplify Your USA Visa",
    supportingText: "Navigate the USA visa process with confidence. From application to approval, we're with you every step of the way.",
    image: "https://images.unsplash.com/photo-1541845157-a6d2d100c931?q=80&w=1600&auto=format&fit=crop" // Atmospheric Mount Rushmore cityscape
  },
  snapshot: {
    title: "USA B1/B2 VISITOR VISA",
    subtitle: "For tourism, visiting family/friends and eligible business activities.",
    purpose: ["Tourism", "Family Visits", "Eligible Business Activities"],
    application: "DS-160",
    interview: "Generally required, subject to applicable rules",
    fees: "Government fee applicable",
    disclaimer: "Visa requirements, fees and processing procedures may change. Verify current requirements before applying."
  },
  journey: {
    title: "FROM APPLICATION TO APPROVAL",
    subtitle: "Every step handled. Every detail reviewed.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description: "We first understand why you want to visit the USA, your travel plans, and your overall profile. We assess whether your purpose can be presented clearly and convincingly to a consular officer.",
        tip: "OUR GUIDANCE: If we identify anything that could weaken your case, we suggest practical changes before moving forward."
      },
      {
        number: "02",
        title: "REVIEW",
        description: "We carefully review your documents and identify missing, outdated, or weak information. We guide you on corrections and help organize the supporting documents needed to present your case clearly.",
        tip: "OUR GUIDANCE: A stronger, more consistent document set helps you avoid unnecessary mistakes before applying."
      },
      {
        number: "03",
        title: "APPLICATION",
        description: "We complete your online DS-160 application, assist with the application fee payment, and book both required appointments — biometrics and the consular interview.",
        tip: "OUR GUIDANCE: We handle the application workflow carefully so your information stays consistent across the process."
      },
      {
        number: "04",
        title: "INTERVIEW",
        description: "We guide you through your biometric appointment and prepare you for the consular interview with practical guidance and mock interview practice.",
        tip: "OUR GUIDANCE: We help you understand what to expect, answer clearly, and present your case with confidence."
      },
      {
        number: "05",
        title: "DECISION",
        description: "Once your visa is approved and your passport is returned, we make sure it reaches you safely with your USA visa sticker.",
        tip: "OUR GUIDANCE: Your journey with us ends when your passport is safely back in your hands."
      }
    ]
  },
  documents: {
    title: "DOCUMENTS YOU'LL NEED",
    subtitle: "Know what may be relevant before you begin.",
    leftStack: [
      { id: "passport", name: "PASSPORT", description: "Your current passport valid for at least 6 months, plus old passports." },
      { id: "ds160", name: "DS-160 FORM", description: "The printed confirmation page with the barcode and application number." },
      { id: "appointment", name: "APPOINTMENT CONFIRMATION", description: "Your interview slots and biometric slot confirmation printout." },
      { id: "supporting", name: "SUPPORTING EVIDENCE", description: "Financial reports, employment NOCs, invitation details." }
    ],
    rightEssential: [
      "Valid passport with at least 6 months validity",
      "DS-160 online application confirmation page printout",
      "Consular interview appointment confirmation letter",
      "1 physical photograph (5x5cm, white background, no glasses)"
    ],
    rightSupporting: [
      "Financial evidence (signed and stamped bank statements for the last 6 months)",
      "Employment details (salary slips, NOC leave approval from your HR)",
      "Business owners: registration documents, corporate bank statements, ITR records",
      "Travel details (itinerary outline, host invitation details if visiting family)",
      "Note: Supporting evidence may be required depending on your personal circumstances."
    ]
  },
  stages: [
    {
      id: "exploring",
      label: "JUST EXPLORING",
      focusTitle: "Here's what you should focus on next:",
      points: [
        "Read about B1/B2 travel conditions",
        "Verify your passport validity period",
        "Estimate your travel timeline",
        "Compare consulate appointment wait times"
      ]
    },
    {
      id: "ready",
      label: "READY TO APPLY",
      focusTitle: "Here's what you should focus on next:",
      points: [
        "Review your documents checklist",
        "Complete your DS-160 form entries",
        "Prepare digital passport photograph",
        "Pay consular application booking fee"
      ]
    },
    {
      id: "submitted",
      label: "APPLICATION SUBMITTED",
      focusTitle: "Here's what you should focus on next:",
      points: [
        "Print DS-160 confirmation page",
        "Register on appointment scheduler portal",
        "Select your courier passport pickup option",
        "Schedule your biometric and consular slots"
      ]
    },
    {
      id: "interview",
      label: "INTERVIEW COMING UP",
      focusTitle: "Here's what you should focus on next:",
      points: [
        "Re-verify consistency of your DS-160 details",
        "Organize original document folders",
        "Rehearse conversational answers",
        "Review travel itinerary details"
      ]
    },
    {
      id: "waiting",
      label: "WAITING FOR A DECISION",
      focusTitle: "Here's what you should focus on next:",
      points: [
        "Track passport status on registry portal",
        "Draft flight and lodging options (do not purchase)",
        "Plan your port of entry checklist details",
        "Review currency exchange setup"
      ]
    }
  ],
  interview: {
    title: "WALK IN PREPARED.",
    subtitle: "Know what to expect and prepare to answer clearly and honestly.",
    qa: [
      {
        id: 1,
        question: "Why are you visiting the United States?",
        approach: "State your travel purpose directly (e.g., 'To attend a 3-day tech conference in Chicago' or 'For a 2-week vacation in California'). Keep it brief, honest, and aligned with your DS-160 form."
      },
      {
        id: 2,
        question: "How long do you plan to stay?",
        approach: "State a precise duration that matches your leave approval and itinerary (e.g., '12 days, returning on October 15th'). Avoid vague statements like 'a few months' which suggest indefinite intent."
      },
      {
        id: 3,
        question: "What do you do for a living?",
        approach: "Clearly name your designation, employer, and length of tenure (e.g., 'I have been a Marketing Manager at DevCo for 4 years'). This demonstrates your professional roots and ties to return."
      },
      {
        id: 4,
        question: "Who is paying for your trip?",
        approach: "Declare who is funding the trip simply (e.g., 'I am self-sponsoring using my personal savings' or 'My company is covering the conference and travel fees'). Have supporting statements ready."
      }
    ],
    mistakes: [
      {
        title: "INCONSISTENT INFO",
        description: "Your interview answers must match your DS-160 form details exactly."
      },
      {
        title: "INCOMPLETE APPLICATION",
        description: "Vague entries in your DS-160 form reduce credibility."
      },
      {
        title: "UNCLEAR PURPOSE",
        description: "Failing to explain exactly where you are going raises travel intent concerns."
      },
      {
        title: "OVER-REHEARSED ANSWERS",
        description: "Reciting memorized scripts sounds unnatural. Keep it conversational."
      }
    ]
  },
  trust: {
    title: "MORE THAN A VISA. A JOURNEY.",
    description: "My Own Holidays has been helping travelers explore the world since 2006, combining years of experience with personalized visa and travel guidance.",
    stats: [
      { val: "SINCE 2006", label: "YEARS OF TRUST" },
      { val: "100K+", label: "HAPPY CUSTOMERS" },
      { val: "20+", label: "DESTINATIONS" },
      { val: "3", label: "GLOBAL BRANCHES" }
    ]
  },
  faq: [
    {
      q: "What is the USA B1/B2 visa?",
      a: "The B1/B2 visitor visa is a non-immigrant visa for people who want to enter the United States temporarily for business (B1), tourism, pleasure, or visiting family (B2)."
    },
    {
      q: "What documents may I need?",
      a: "Every applicant needs a valid passport, a DS-160 confirmation page, and an appointment letter. Supporting files like bank statements, employment letters, or business licenses help demonstrate ties."
    },
    {
      q: "Is an interview required?",
      a: "Yes, visitor visa applicants aged 14 to 79 are generally required to attend a quick consular interview. Renewal waivers are available for eligible applicants."
    },
    {
      q: "How does the DS-160 work?",
      a: "The DS-160 is a fully online form. You must answer all questions truthfully, submit it, print the barcode confirmation page, and bring it to your appointments."
    },
    {
      q: "How long does the process take?",
      a: "Appointment slot availability varies significantly by location. The visa processing itself is typically completed within 3 to 7 working days after your interview approval."
    },
    {
      q: "Can My Own Holidays help me with my visa journey?",
      a: "Yes! Since 2006, My Own Holidays has assisted travelers by reviewing DS-160 entries, organizing document folders, and conducting simulated mock interview reviews."
    }
  ]
};
