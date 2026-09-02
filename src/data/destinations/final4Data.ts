import { buildEvisaDestination } from "./evisaHelper";

// 1. New Zealand
export const newZealandDestinationData = buildEvisaDestination({
  country: "New Zealand",
  countryCode: "NZ",
  slug: "new-zealand",
  price: "Rs. 30,000/-",
  processingTime: "4–8 Weeks",
  stayDuration: "Up to 9 Months",
  entryType: "Multiple Entry Visitor Visa",
  officialPortal: "Immigration Online / Immigration New Zealand",
  officialSources: [
    {
      title: "Immigration New Zealand (INZ) — Official Visitor Visa",
      url: "https://www.immigration.govt.nz/",
      authority: "Ministry of Business, Innovation & Employment NZ",
    },
  ],
  titleLines: ["NEW", "ZEALAND"],
  supportingText:
    "From the majestic fiords of Milford Sound and alpine peaks of Queenstown to Rotorua's geothermal wonders and Maori heritage. Complete New Zealand Visitor Visa lodgement.",
  bgImage:
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?q=80&w=800&auto=format&fit=crop",
      location: "Milford Sound & Fiordland National Park",
    },
    {
      src: "https://images.unsplash.com/photo-1589802829985-817e51171b92?q=80&w=800&auto=format&fit=crop",
      location: "Queenstown Lake Wakatipu & Remarkables",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Mount Cook / Aoraki Southern Alps",
    },
    {
      src: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=800&auto=format&fit=crop",
      location: "Hobbiton & Waikato Rolling Hills",
    },
  ],
  cardTitle: "New Zealand Visitor Visa (Online)",
  specificChecklist: [
    "Immigration Online (INZ) Account",
    "Employment & Financial Audit",
    "Day-Wise Travel Itinerary Review",
    "Genuine Visitor Assessment Check",
    "Digital eVisa Travel Authorization",
  ],
  portalStepDetail:
    "Submitted online via Immigration New Zealand's official portal (immigration.govt.nz) with full biometrics or passport dispatch as advised by INZ.",
});

// 2. South Africa
export const southAfricaDestinationData = buildEvisaDestination({
  country: "South Africa",
  countryCode: "ZA",
  slug: "south-africa",
  price: "Rs. 10,000/-",
  processingTime: "2–4 Weeks",
  stayDuration: "Up to 90 Days",
  entryType: "Single / Multiple Entry",
  officialPortal: "Department of Home Affairs South Africa / VFS Global",
  officialSources: [
    {
      title: "Department of Home Affairs Republic of South Africa",
      url: "http://www.dha.gov.za/",
      authority: "DHA South Africa / VFS Global",
    },
  ],
  titleLines: ["SOUTH", "AFRICA"],
  supportingText:
    "From the iconic flat-topped silhouette of Table Mountain and Cape Town's Waterfront to big-five safaris in Kruger National Park and scenic Garden Route panoramas.",
  bgImage:
    "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop",
      location: "Table Mountain & Cape Town Waterfront",
    },
    {
      src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop",
      location: "Kruger National Park Big 5 Safari",
    },
    {
      src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
      location: "Cape Point & Boulders Beach Penguins",
    },
    {
      src: "https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=800&auto=format&fit=crop",
      location: "Drakensberg Mountain Amphitheatre",
    },
  ],
  cardTitle: "South Africa Tourist Visa Dossier",
  specificChecklist: [
    "Home Affairs Official Form Audit",
    "Original Passport Validity Check",
    "3 Months Certified Bank Audit",
    "Flight & Hotel Bookings Match",
    "Day-Wise Safari Itinerary Review",
  ],
  portalStepDetail:
    "Submitted through official South African consular channels and accredited VFS Global visa application centres.",
});

// 3. South Korea
export const southKoreaDestinationData = buildEvisaDestination({
  country: "South Korea",
  countryCode: "KR",
  slug: "south-korea",
  price: "Rs. 6,000/-",
  processingTime: "1–2 Weeks",
  stayDuration: "Up to 90 Days",
  entryType: "Single / Multiple Entry (C-3-9)",
  officialPortal: "Korea Visa Portal / KVAC / K-ETA",
  officialSources: [
    {
      title: "Korea Visa Portal — Ministry of Justice Republic of Korea",
      url: "https://www.visa.go.kr/",
      authority: "Korea Immigration Service",
    },
  ],
  titleLines: ["SOUTH", "KOREA"],
  supportingText:
    "From historic Gyeongbokgung Palace and vibrant Myeongdong street food in Seoul to the coastal beauty of Haeundae Beach in Busan and scenic Jeju Island.",
  bgImage:
    "https://images.unsplash.com/photo-1538485399081-7191377e8241?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1538485399081-7191377e8241?q=80&w=800&auto=format&fit=crop",
      location: "Gyeongbokgung Palace & Mount Bugak, Seoul",
    },
    {
      src: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?q=80&w=800&auto=format&fit=crop",
      location: "N Seoul Tower & Vibrant City Skyline",
    },
    {
      src: "https://images.unsplash.com/photo-1548115184-bc6544d06a58?q=80&w=800&auto=format&fit=crop",
      location: "Bukchon Hanok Heritage Village, Seoul",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Haeundae Beach & Coastal Walk, Busan",
    },
  ],
  cardTitle: "Republic of Korea Tourist Visa (C-3-9)",
  specificChecklist: [
    "KVAC Center Official Lodgement",
    "Passport Front & Back Scan Audit",
    "6-Month Bank & 2-Year ITR Audit",
    "Flight Tickets & Hotel Matching",
    "Official Korea Visa Grant Notice",
  ],
  portalStepDetail:
    "Applications for Indian travelers are processed via the Korea Visa Application Center (KVAC) and verified directly through the official Korea Visa Portal (visa.go.kr).",
});

// 4. Colombia
export const colombiaDestinationData = buildEvisaDestination({
  country: "Colombia",
  countryCode: "CO",
  slug: "colombia",
  price: "Rs. 8,499/-",
  processingTime: "30–45 Days",
  stayDuration: "Up to 90 Days",
  entryType: "Single / Multiple Entry (Type V)",
  officialPortal: "Cancillería de Colombia — Trámites de Visas",
  officialSources: [
    {
      title: "Ministerio de Relaciones Exteriores — Cancillería de Colombia",
      url: "https://www.cancilleria.gov.co/tramites_servicios/visa",
      authority: "Cancillería de Colombia",
    },
  ],
  titleLines: ["COLOMBIA"],
  supportingText:
    "From the colorful colonial balconies of Cartagena and the monolithic rock of Guatapé to Bogotá's mountaintop Monserrate and the towering wax palms of Cocora Valley.",
  bgImage:
    "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1583531352515-8884af319dc1?q=80&w=800&auto=format&fit=crop",
      location: "Cartagena Colonial Old Town & Historic Walls",
    },
    {
      src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop",
      location: "Guatapé Peñol Giant Rock & Lake",
    },
    {
      src: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=800&auto=format&fit=crop",
      location: "Bogotá Monserrate Sanctuary & Vista",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Cocora Valley Wax Palms & Coffee Region",
    },
  ],
  cardTitle: "Colombia Visitor Visa (Type V)",
  specificChecklist: [
    "Cancillería Colombia Portal Filing",
    "Passport Bio Page Scan Audit",
    "6-Month Financial Solvency Audit",
    "Return Flight & Hotel Vouchers",
    "Official Cancillería eVisa PDF",
  ],
  portalStepDetail:
    "Submitted directly through Colombia's official Ministry of Foreign Affairs electronic visa platform (cancilleria.gov.co). Once approved, an electronic visa resolution is issued.",
});

export const allFinal4Destinations = [
  newZealandDestinationData,
  southAfricaDestinationData,
  southKoreaDestinationData,
  colombiaDestinationData,
];
