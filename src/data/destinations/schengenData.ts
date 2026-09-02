import { buildSchengenDestination } from "./schengenHelper";

// 1. Europe (Schengen Overview / Hub)
export const europeDestinationData = buildSchengenDestination({
  country: "Europe (Schengen)",
  countryCode: "EU",
  slug: "europe",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global / BLS / TLS",
  officialPortal: "EU Schengen Portal",
  officialSources: [
    {
      title: "European Commission — Schengen Area & Visa Policy",
      url: "https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en",
      authority: "European Commission",
    },
  ],
  titleLines: ["EUROPE", "SCHENGEN"],
  supportingText:
    "Complete advisory for the 29-nation European Schengen Zone. We guide you on determining your primary destination country, assembling required documents, and scheduling biometric appointments.",
  bgImage:
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop",
      location: "Eiffel Tower & Paris, France",
    },
    {
      src: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop",
      location: "Swiss Alps & Zermatt, Switzerland",
    },
    {
      src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800&auto=format&fit=crop",
      location: "Colosseum, Rome, Italy",
    },
    {
      src: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=800&auto=format&fit=crop",
      location: "Amsterdam Canals, Netherlands",
    },
  ],
  cardTitle: "Uniform Schengen Visa (Type C)",
  specificChecklist: [
    "Main Destination Rule Audit",
    "Consular Portal Form Lodgement",
    "€30,000 Travel Medical Insurance",
    "VFS Biometrics & Appointment Slot",
    "29 Schengen Nations Access",
  ],
  portalStepDetail:
    "Determine the member state where you spend the highest number of nights. Lodge your electronic application via that country's designated official visa system.",
  jurisdictionNote:
    "One single Schengen visa grants unrestricted border-free travel across all 29 member countries.",
});

// 2. Switzerland
export const switzerlandDestinationData = buildSchengenDestination({
  country: "Switzerland",
  countryCode: "CH",
  slug: "switzerland",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Swiss Consular Online Portal",
  officialSources: [
    {
      title: "Embassy of Switzerland in India — Visa Information",
      url: "https://www.eda.admin.ch/countries/india/en/home/visa/entry-ch.html",
      authority: "Federal Department of Foreign Affairs (FDFA)",
    },
  ],
  titleLines: ["SWITZERLAND"],
  supportingText:
    "Explore the majestic Swiss Alps, scenic lakes, and pristine alpine villages. From itinerary planning to VFS Switzerland biometrics, we ensure seamless Swiss visa advisory.",
  bgImage:
    "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop",
      location: "Matterhorn & Zermatt, Switzerland",
    },
    {
      src: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?q=80&w=800&auto=format&fit=crop",
      location: "Lake Geneva & Montreux, Switzerland",
    },
    {
      src: "https://images.unsplash.com/photo-1573155993874-d5d48af862ba?q=80&w=800&auto=format&fit=crop",
      location: "Lucerne Chapel Bridge, Switzerland",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Lauterbrunnen Valley, Switzerland",
    },
  ],
  cardTitle: "Swiss Schengen Tourist Visa",
  specificChecklist: [
    "Swiss Itinerary & Rail Pass Verification",
    "VFS Switzerland Slot Scheduling",
    "Mandatory €30,000 Travel Health Insurance",
    "Financial Proof & Income Tax Review",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official Swiss visa application form, detailing your daily alpine hotel stays and inter-city Swiss Travel Pass or train routes.",
  jurisdictionNote:
    "Processed through VFS Global Switzerland centres across India on behalf of the Swiss Embassy.",
});

// 3. France
export const franceDestinationData = buildSchengenDestination({
  country: "France",
  countryCode: "FR",
  slug: "france",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "France-Visas",
  officialSources: [
    {
      title: "France-Visas — Official Portal for Visas in France",
      url: "https://france-visas.gouv.fr/",
      authority: "Ministère de l'Intérieur / France-Visas",
    },
  ],
  titleLines: ["FRANCE"],
  supportingText:
    "From Paris and the Louvre to the French Riviera and lavender fields of Provence. Complete guidance on France-Visas registration, receipt generation, and VFS France submission.",
  bgImage:
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop",
      location: "Eiffel Tower, Paris, France",
    },
    {
      src: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=800&auto=format&fit=crop",
      location: "Louvre Museum Pyramid, France",
    },
    {
      src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop",
      location: "French Riviera, Nice, France",
    },
    {
      src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop",
      location: "Mont Saint-Michel, France",
    },
  ],
  cardTitle: "France Schengen Short Stay Visa",
  specificChecklist: [
    "France-Visas Official Online Registration",
    "Application Receipt (Récépissé) Validation",
    "VFS France Biometrics Scheduling",
    "Accommodation & Transport Proof Audit",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official France-Visas online questionnaire, generate your formal application summary and registration receipt (Récépissé).",
  jurisdictionNote:
    "Applications are submitted through VFS Global France application centres in India.",
});

// 4. Germany
export const germanyDestinationData = buildSchengenDestination({
  country: "Germany",
  countryCode: "DE",
  slug: "germany",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "VIDEX Portal",
  officialSources: [
    {
      title: "German Missions in India — Visa Regulations",
      url: "https://india.diplo.de/in-en/service/-/1801264",
      authority: "Federal Foreign Office, Germany",
    },
  ],
  titleLines: ["GERMANY"],
  supportingText:
    "Discover historic castles, modern architecture, and scenic Bavarian landscapes. Precise advisory for German Schengen visa filing using the official VIDEX platform and VFS Global.",
  bgImage:
    "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800&auto=format&fit=crop",
      location: "Neuschwanstein Castle, Germany",
    },
    {
      src: "https://images.unsplash.com/photo-1560969184-10fe8719e047?q=80&w=800&auto=format&fit=crop",
      location: "Brandenburg Gate, Berlin, Germany",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Cologne Cathedral & Rhine, Germany",
    },
    {
      src: "https://images.unsplash.com/photo-1595867818082-083862f3d630?q=80&w=800&auto=format&fit=crop",
      location: "Munich Marienplatz, Germany",
    },
  ],
  cardTitle: "Germany Schengen Tourist Visa",
  specificChecklist: [
    "VIDEX Form with 2D Barcode",
    "VFS Germany Appointment Scheduling",
    "Proof of Genuine Economic & Social Ties",
    "Compliant Travel Medical Insurance Cover",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Fill out the official German VIDEX online form, ensuring accurate entry dates, employer details, and scannable 2D barcode generation.",
  jurisdictionNote: "Processed through VFS Global Germany centres across India.",
});

// 5. Italy
export const italyDestinationData = buildSchengenDestination({
  country: "Italy",
  countryCode: "IT",
  slug: "italy",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Il Visto per l'Italia",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Italy — Visa for Italy",
      url: "https://vistoperitalia.esteri.it/",
      authority: "Ministero degli Affari Esteri e della Cooperazione Internazionale",
    },
  ],
  titleLines: ["ITALY"],
  supportingText:
    "From the ancient monuments of Rome and romantic canals of Venice to the Renaissance art of Florence. Full guidance on Italian Schengen tourist visa preparation and VFS Italy submission.",
  bgImage:
    "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800&auto=format&fit=crop",
      location: "Colosseum, Rome, Italy",
    },
    {
      src: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?q=80&w=800&auto=format&fit=crop",
      location: "Venice Grand Canal & Gondolas, Italy",
    },
    {
      src: "https://images.unsplash.com/photo-1543429776-2782fc8e1acd?q=80&w=800&auto=format&fit=crop",
      location: "Florence Duomo, Italy",
    },
    {
      src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop",
      location: "Amalfi Coast Cliffs, Italy",
    },
  ],
  cardTitle: "Italy Schengen Tourist Visa",
  specificChecklist: [
    "Italian Visa Dossier Audit",
    "VFS Italy Appointment Booking",
    "Verifiable Italian Hotel Bookings",
    "Financial Solvency & ITR Compliance",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official Italian visa form, verifying daily hotel reservations and internal train bookings connecting Rome, Florence, Venice, or Milan.",
  jurisdictionNote:
    "Submitted at VFS Global Italy centres adhering strictly to regional consular jurisdictions.",
});

// 6. Netherlands
export const netherlandsDestinationData = buildSchengenDestination({
  country: "Netherlands",
  countryCode: "NL",
  slug: "netherlands",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Netherlands Worldwide Portal",
  officialSources: [
    {
      title: "Government of the Netherlands — Applying for a Schengen Visa in India",
      url: "https://www.netherlandsworldwide.nl/visa-the-netherlands",
      authority: "Ministry of Foreign Affairs Netherlands",
    },
  ],
  titleLines: ["NETHERLANDS"],
  supportingText:
    "Explore historic Amsterdam canals, famous tulip gardens, and historic windmills. Comprehensive advisory for the Netherlands Schengen visa via VFS Global.",
  bgImage:
    "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=800&auto=format&fit=crop",
      location: "Amsterdam Canals & Bikes, Netherlands",
    },
    {
      src: "https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?q=80&w=800&auto=format&fit=crop",
      location: "Zaanse Schans Windmills, Netherlands",
    },
    {
      src: "https://images.unsplash.com/photo-1589802829985-817e51171b92?q=80&w=800&auto=format&fit=crop",
      location: "Keukenhof Tulip Fields, Netherlands",
    },
    {
      src: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=800&auto=format&fit=crop",
      location: "Rotterdam Modern Skyline, Netherlands",
    },
  ],
  cardTitle: "Netherlands Schengen Visa",
  specificChecklist: [
    "Netherlands Portal Lodgement",
    "VFS Netherlands Appointment Scheduling",
    "Detailed Dutch Travel Plan & Accommodation",
    "€30,000 Travel Health Insurance Audit",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the online Schengen form on Netherlands Worldwide, print and sign the checklist, and assemble supporting financial proofs.",
  jurisdictionNote: "Submitted via VFS Global Netherlands application centres across India.",
});

// 7. Portugal
export const portugalDestinationData = buildSchengenDestination({
  country: "Portugal",
  countryCode: "PT",
  slug: "portugal",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "E-Visto Portugal",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Portugal — Consular Visas",
      url: "https://vistos.mne.gov.pt/en/short-stay-visas-schengen",
      authority: "Ministério dos Negócios Estrangeiros",
    },
  ],
  titleLines: ["PORTUGAL"],
  supportingText:
    "From Lisbon's historic trams and Sintra's fairy-tale palaces to the golden beaches of Algarve. Full visa preparation and VFS Portugal scheduling.",
  bgImage:
    "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=800&auto=format&fit=crop",
      location: "Belem Tower, Lisbon, Portugal",
    },
    {
      src: "https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?q=80&w=800&auto=format&fit=crop",
      location: "Pena Palace, Sintra, Portugal",
    },
    {
      src: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=800&auto=format&fit=crop",
      location: "Porto Dom Luis I Bridge, Portugal",
    },
    {
      src: "https://images.unsplash.com/photo-1512753360435-329c4535a9a7?q=80&w=800&auto=format&fit=crop",
      location: "Algarve Golden Coast, Portugal",
    },
  ],
  cardTitle: "Portugal Schengen Tourist Visa",
  specificChecklist: [
    "E-Visto Portugal Online Registration",
    "VFS Portugal Appointment Scheduling",
    "Flight Reservations & Hotel Bookings Audit",
    "Financial Capacity & ITR Audit",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the online application via the E-Visto portal, print the completed application form, and assemble your supporting dossier.",
  jurisdictionNote: "Lodged through VFS Global Portugal visa centres in India.",
});

// 8. Poland
export const polandDestinationData = buildSchengenDestination({
  country: "Poland",
  countryCode: "PL",
  slug: "poland",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "e-Konsulat",
  officialSources: [
    {
      title: "Republic of Poland — Visa Information for India",
      url: "https://www.gov.pl/web/india/c-type-schengen-visa",
      authority: "Ministry of Foreign Affairs of Poland",
    },
  ],
  titleLines: ["POLAND"],
  supportingText:
    "Explore Krakow's medieval Market Square, Warsaw's restored Royal Castle, and the dramatic Tatra Mountains. Professional Poland Schengen visa filing assistance.",
  bgImage:
    "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Krakow Main Market Square, Poland",
    },
    {
      src: "https://images.unsplash.com/photo-1578895210405-907db486c111?q=80&w=800&auto=format&fit=crop",
      location: "Warsaw Old Town & Castle, Poland",
    },
    {
      src: "https://images.unsplash.com/photo-1587330979470-3595ac045ab0?q=80&w=800&auto=format&fit=crop",
      location: "Wroclaw Colorful Market, Poland",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Tatra Mountains, Zakopane, Poland",
    },
  ],
  cardTitle: "Poland Schengen Tourist Visa",
  specificChecklist: [
    "e-Konsulat Online Application Filing",
    "VFS Poland Appointment Scheduling",
    "Detailed Polish Itinerary & Hotel Vouchers",
    "Travel Medical Insurance (€30,000 Cover)",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Fill in the electronic application via the official e-Konsulat portal, print the generated form with barcode, and prepare supporting files.",
  jurisdictionNote: "Submitted through VFS Global Poland application centres in India.",
});

// 9. Austria
export const austriaDestinationData = buildSchengenDestination({
  country: "Austria",
  countryCode: "AT",
  slug: "austria",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Austrian MFA Visa System",
  officialSources: [
    {
      title: "Austrian Embassy New Delhi — Visa Information",
      url: "https://www.bmeia.gv.at/en/austrian-embassy-new-delhi/travels-to-austria/visa-information/",
      authority: "Federal Ministry for European and International Affairs Austria",
    },
  ],
  titleLines: ["AUSTRIA"],
  supportingText:
    "From Vienna's imperial palaces and Salzburg's musical heritage to the postcard-perfect alpine village of Hallstatt. Seamless Austria Schengen visa advisory.",
  bgImage:
    "https://images.unsplash.com/photo-1516550893923-42d28e5677af?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?q=80&w=800&auto=format&fit=crop",
      location: "Hallstatt Alpine Village, Austria",
    },
    {
      src: "https://images.unsplash.com/photo-1507619579562-f2e10da1ec86?q=80&w=800&auto=format&fit=crop",
      location: "Salzburg Fortress & Old Town, Austria",
    },
    {
      src: "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=800&auto=format&fit=crop",
      location: "Innsbruck Alpine Valley, Austria",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Vienna Historic Architecture, Austria",
    },
  ],
  cardTitle: "Austria Schengen Tourist Visa",
  specificChecklist: [
    "Austrian Visa Application Preparation",
    "VFS Austria Appointment Scheduling",
    "Flight & Hotel Vouchers Audit",
    "Financial Dossier & Income Tax Review",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official Austrian Schengen visa application form, verifying flight reservations and hotel bookings across Vienna, Salzburg, or Innsbruck.",
  jurisdictionNote: "Handled through authorized VFS Global Austria centres across India.",
});

// 10. Spain
export const spainDestinationData = buildSchengenDestination({
  country: "Spain",
  countryCode: "ES",
  slug: "spain",
  price: "Rs. 22,000/-",
  vacPartner: "BLS International",
  officialPortal: "BLS Spain Portal",
  officialSources: [
    {
      title: "Embassy of Spain in India / BLS Spain",
      url: "https://india.blsspainvisa.com/",
      authority: "Ministry of Foreign Affairs, European Union and Cooperation Spain",
    },
  ],
  titleLines: ["SPAIN"],
  supportingText:
    "Experience Barcelona's Sagrada Familia, Madrid's Royal Palace, Seville's flamenco rhythms, and the beaches of Costa del Sol. Expert advisory for BLS Spain visa lodgement.",
  bgImage:
    "https://images.unsplash.com/photo-1583422409516-2895a77efded?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1583422409516-2895a77efded?q=80&w=800&auto=format&fit=crop",
      location: "Sagrada Familia, Barcelona, Spain",
    },
    {
      src: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?q=80&w=800&auto=format&fit=crop",
      location: "Plaza de Espana, Seville, Spain",
    },
    {
      src: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=800&auto=format&fit=crop",
      location: "Royal Palace, Madrid, Spain",
    },
    {
      src: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?q=80&w=800&auto=format&fit=crop",
      location: "Alhambra Palace, Granada, Spain",
    },
  ],
  cardTitle: "Spain Schengen Tourist Visa",
  specificChecklist: [
    "BLS Spain Form & Dossier Prep",
    "BLS International Appointment Scheduling",
    "Confirmed Flight & Hotel Vouchers Audit",
    "Mandatory €30,000 Travel Health Insurance",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official Spanish visa application via BLS International, verifying regional jurisdiction (Embassy in New Delhi vs Consulate General in Mumbai).",
  jurisdictionNote: "Applications for Spain are processed through BLS International, not VFS.",
});

// 11. Hungary
export const hungaryDestinationData = buildSchengenDestination({
  country: "Hungary",
  countryCode: "HU",
  slug: "hungary",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Consular Services Hungary",
  officialSources: [
    {
      title: "Embassy of Hungary in New Delhi — Visa Information",
      url: "https://delhi.mfa.gov.hu/eng/page/c-type-schengen-visa",
      authority: "Ministry of Foreign Affairs and Trade of Hungary",
    },
  ],
  titleLines: ["HUNGARY"],
  supportingText:
    "From the majestic Hungarian Parliament on the Danube to historic thermal baths and Buda Castle. Professional advisory for Hungary Schengen tourist visa processing.",
  bgImage:
    "https://images.unsplash.com/photo-1541849546-216549ae216d?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1541849546-216549ae216d?q=80&w=800&auto=format&fit=crop",
      location: "Hungarian Parliament, Budapest",
    },
    {
      src: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=800&auto=format&fit=crop",
      location: "Buda Castle & Chain Bridge, Hungary",
    },
    {
      src: "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=800&auto=format&fit=crop",
      location: "Fisherman Bastion, Budapest, Hungary",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Danube Riverfront, Budapest, Hungary",
    },
  ],
  cardTitle: "Hungary Schengen Tourist Visa",
  specificChecklist: [
    "Hungarian Visa Form Preparation",
    "VFS Hungary Appointment Scheduling",
    "Danube & Hotel Bookings Audit",
    "Financial Solvency & Tax Records Review",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official Hungarian visa form, verifying accommodation across Budapest and travel insurance coverage.",
  jurisdictionNote: "Lodge your documents at VFS Global Hungary centres in India.",
});

// 12. Belgium
export const belgiumDestinationData = buildSchengenDestination({
  country: "Belgium",
  countryCode: "BE",
  slug: "belgium",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Visa On Web (VOW)",
  officialSources: [
    {
      title: "FPS Foreign Affairs Belgium — Visa for Belgium",
      url: "https://diplomatie.belgium.be/en/travel-belgium/visa-belgium",
      authority: "Federal Public Service Foreign Affairs Belgium",
    },
  ],
  titleLines: ["BELGIUM"],
  supportingText:
    "Explore Brussels' Grand Place, fairy-tale canals of Bruges, medieval Ghent, and Antwerp's diamond district. Seamless Belgium Schengen visa advisory via Visa On Web.",
  bgImage:
    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
      location: "Grand Place, Brussels, Belgium",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Ghent Medieval Quays, Belgium",
    },
    {
      src: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=800&auto=format&fit=crop",
      location: "Bruges Historic Canals, Belgium",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Antwerp Central Station, Belgium",
    },
  ],
  cardTitle: "Belgium Schengen Tourist Visa",
  specificChecklist: [
    "Visa On Web (VOW) Application",
    "VFS Belgium Appointment Scheduling",
    "Detailed Belgian Itinerary & Hotel Proof",
    "Mandatory €30,000 Travel Health Insurance",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Register on Belgium's official Visa On Web (VOW) platform, submit the electronic application, and print your signed application form.",
  jurisdictionNote: "Submitted through VFS Global Belgium centres in India.",
});

// 13. Bulgaria
export const bulgariaDestinationData = buildSchengenDestination({
  country: "Bulgaria",
  countryCode: "BG",
  slug: "bulgaria",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Bulgarian MFA Visa Portal",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Bulgaria — Schengen Visa",
      url: "https://www.mfa.bg/en/services-travel/consular-services/visa-for-bulgaria",
      authority: "Ministry of Foreign Affairs of the Republic of Bulgaria",
    },
  ],
  titleLines: ["BULGARIA"],
  supportingText:
    "Bulgaria is a member of the Schengen Area (since March 2024). Explore Sofia's Alexander Nevsky Cathedral, Black Sea resorts, and the Rila Mountains.",
  bgImage:
    "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop",
      location: "Alexander Nevsky Cathedral, Sofia, Bulgaria",
    },
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Plovdiv Ancient Roman Theater, Bulgaria",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Rila Monastery & Balkan Mountains, Bulgaria",
    },
    {
      src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop",
      location: "Black Sea Coast, Varna, Bulgaria",
    },
  ],
  cardTitle: "Bulgaria Schengen Tourist Visa",
  specificChecklist: [
    "Bulgarian Schengen Application Lodgement",
    "VFS Bulgaria Appointment Scheduling",
    "Schengen Acquis Travel Medical Insurance",
    "Financial Stability & Bank Verification",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official Schengen visa form for Bulgaria, accounting for air/sea Schengen border protocols established in 2024.",
  jurisdictionNote:
    "Bulgaria now issues standard Uniform Schengen Visas (Type C) valid across all 29 member states.",
});

// 14. Croatia
export const croatiaDestinationData = buildSchengenDestination({
  country: "Croatia",
  countryCode: "HR",
  slug: "croatia",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Croatia MVEP Portal",
  officialSources: [
    {
      title: "Ministry of Foreign and European Affairs Croatia — Visas",
      url: "https://mvep.gov.hr/services-for-citizens/consular-information-22802/visas-22807/22807",
      authority: "Ministry of Foreign and European Affairs of Croatia",
    },
  ],
  titleLines: ["CROATIA"],
  supportingText:
    "From Dubrovnik's medieval fortress walls to Split's Diocletian Palace and cascading waterfalls of Plitvice Lakes. Croatia is a full Schengen member state.",
  bgImage:
    "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop",
      location: "Dubrovnik Old Town Walls, Croatia",
    },
    {
      src: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800&auto=format&fit=crop",
      location: "Plitvice Lakes Waterfalls, Croatia",
    },
    {
      src: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?q=80&w=800&auto=format&fit=crop",
      location: "Split & Diocletian Palace, Croatia",
    },
    {
      src: "https://images.unsplash.com/photo-1512753360435-329c4535a9a7?q=80&w=800&auto=format&fit=crop",
      location: "Hvar Island & Adriatic Coast, Croatia",
    },
  ],
  cardTitle: "Croatia Schengen Tourist Visa",
  specificChecklist: [
    "Croatia MVEP Electronic Application Form",
    "VFS Croatia Appointment Booking",
    "Confirmed Adriatic Hotel Vouchers",
    "Mandatory €30,000 Travel Health Insurance",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the online application through Croatia's official consular portal (crovisa.mvep.hr) and print the signed submission voucher.",
  jurisdictionNote: "Croatia joined the Schengen Area in 2023, issuing Uniform Schengen Visas.",
});

// 15. Denmark
export const denmarkDestinationData = buildSchengenDestination({
  country: "Denmark",
  countryCode: "DK",
  slug: "denmark",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "ApplyVisa.um.dk",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Denmark — ApplyVisa",
      url: "https://applyvisa.um.dk/",
      authority: "Ministry of Foreign Affairs of Denmark",
    },
  ],
  titleLines: ["DENMARK"],
  supportingText:
    "From Copenhagen's colorful Nyhavn harbor and Tivoli Gardens to historic Kronborg Castle. Dedicated advisory for Denmark Schengen visas via ApplyVisa.",
  bgImage:
    "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Nyhavn Colorful Harbor, Copenhagen, Denmark",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Frederiksborg Castle, Denmark",
    },
    {
      src: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=800&auto=format&fit=crop",
      location: "Copenhagen Waterfront, Denmark",
    },
    {
      src: "https://images.unsplash.com/photo-1560969184-10fe8719e047?q=80&w=800&auto=format&fit=crop",
      location: "Aarhus Modern Architecture, Denmark",
    },
  ],
  cardTitle: "Denmark Schengen Tourist Visa",
  specificChecklist: [
    "ApplyVisa.um.dk Official Online Lodgement",
    "Online Fee & Cover Letter Prep",
    "VFS Denmark Biometrics Scheduling",
    "Nordic Travel Medical Insurance Audit",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Register and pay the official visa fee on the Danish ApplyVisa portal, then download your official Cover Letter for submission at VFS.",
  jurisdictionNote: "Submitted through VFS Global Denmark application centres in India.",
});

// 16. Greece
export const greeceDestinationData = buildSchengenDestination({
  country: "Greece",
  countryCode: "GR",
  slug: "greece",
  price: "Rs. 22,000/-",
  vacPartner: "GVCW / VFS Global",
  officialPortal: "Ministry of Foreign Affairs Greece",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Greece — Schengen Visas",
      url: "https://www.mfa.gr/en/visas/visas-for-foreigners-traveling-to-greece/",
      authority: "Hellenic Republic Ministry of Foreign Affairs",
    },
  ],
  titleLines: ["GREECE"],
  supportingText:
    "From the iconic whitewashed cliff houses of Santorini and windmills of Mykonos to the ancient Acropolis in Athens. Full Greek Schengen visa support.",
  bgImage:
    "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800&auto=format&fit=crop",
      location: "Santorini Blue Domes & Oia, Greece",
    },
    {
      src: "https://images.unsplash.com/photo-1555993539-1732b0258235?q=80&w=800&auto=format&fit=crop",
      location: "Acropolis & Parthenon, Athens, Greece",
    },
    {
      src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop",
      location: "Mykonos Windmills & Sea, Greece",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Meteora Monasteries, Greece",
    },
  ],
  cardTitle: "Greece Schengen Tourist Visa",
  specificChecklist: [
    "Greek National Visa Form Completion",
    "GVCW / VFS Greece Appointment Scheduling",
    "Ferry & Hotel Vouchers Audit",
    "Financial Records & Funds Audit",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official Schengen visa form, detailing Greek island accommodation bookings, inter-island ferry tickets, and return flights.",
  jurisdictionNote:
    "Applications are handled through authorized visa application partners (GVCW / VFS) in India.",
});

// 17. Estonia
export const estoniaDestinationData = buildSchengenDestination({
  country: "Estonia",
  countryCode: "EE",
  slug: "estonia",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Estonian MFA Visa Portal",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Estonia — Schengen Visa",
      url: "https://vm.ee/en/consular-visa-and-travel-information/visa-information",
      authority: "Ministry of Foreign Affairs of Estonia",
    },
  ],
  titleLines: ["ESTONIA"],
  supportingText:
    "Discover Tallinn's preserved UNESCO medieval Old Town, digital innovation hub, and serene Baltic islands. Expert guidance for Estonia Schengen visas.",
  bgImage:
    "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Tallinn Old Town & Alexander Nevsky, Estonia",
    },
    {
      src: "https://images.unsplash.com/photo-1578895210405-907db486c111?q=80&w=800&auto=format&fit=crop",
      location: "Tallinn Medieval Town Hall Square, Estonia",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Lahemaa National Park Coast, Estonia",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Baltic Coastline & Kadriorg Palace, Estonia",
    },
  ],
  cardTitle: "Estonia Schengen Tourist Visa",
  specificChecklist: [
    "Estonian Electronic Visa Application Form",
    "VFS Estonia Appointment Scheduling",
    "Baltic Travel Insurance Audit",
    "Hotel Bookings & Financial Capacity Audit",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Fill in the online application through Estonia's official portal (eelviisataotlus.vm.ee) and print the signed form with barcode.",
  jurisdictionNote: "Submitted at VFS Global Estonia application centres across India.",
});

// 18. Finland
export const finlandDestinationData = buildSchengenDestination({
  country: "Finland",
  countryCode: "FI",
  slug: "finland",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Finland Abroad Portal",
  officialSources: [
    {
      title: "Ministry for Foreign Affairs of Finland — Visa to Finland",
      url: "https://finlandabroad.fi/web/ind/visa-to-visit-finland",
      authority: "Ministry for Foreign Affairs of Finland",
    },
  ],
  titleLines: ["FINLAND"],
  supportingText:
    "From Helsinki's neoclassical architecture and Baltic design to Lapland's Northern Lights and Santa Claus Village. Complete Finland Schengen visa support.",
  bgImage:
    "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=800&auto=format&fit=crop",
      location: "Lapland Aurora Borealis, Finland",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Helsinki Cathedral & Senate Square, Finland",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Finnish Lakeland & Forest Cabin, Finland",
    },
    {
      src: "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=800&auto=format&fit=crop",
      location: "Suomenlinna Sea Fortress, Helsinki, Finland",
    },
  ],
  cardTitle: "Finland Schengen Tourist Visa",
  specificChecklist: [
    "Finland Abroad Electronic Form Completion",
    "VFS Finland Appointment Scheduling",
    "Arctic Travel Itinerary Audit",
    "Mandatory €30,000 Travel Health Insurance",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official electronic visa form via Finland Abroad (visa.finland.fi), print the application summary, and prepare supporting documents.",
  jurisdictionNote: "Lodge your documents through VFS Global Finland application centres in India.",
});

// 19. Latvia
export const latviaDestinationData = buildSchengenDestination({
  country: "Latvia",
  countryCode: "LV",
  slug: "latvia",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Latvian Consular Portal",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs of Latvia — Entry Visas",
      url: "https://www.mfa.gov.lv/en/entry-visas",
      authority: "Ministry of Foreign Affairs of the Republic of Latvia",
    },
  ],
  titleLines: ["LATVIA"],
  supportingText:
    "From Riga's renowned Art Nouveau district and medieval Old Town to the sandy beaches of Jurmala and Gauja National Park. Full Latvia visa filing advisory.",
  bgImage:
    "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Riga Old Town & House of the Blackheads, Latvia",
    },
    {
      src: "https://images.unsplash.com/photo-1578895210405-907db486c111?q=80&w=800&auto=format&fit=crop",
      location: "Riga Art Nouveau Architecture, Latvia",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Gauja National Park & Turaida Castle, Latvia",
    },
    {
      src: "https://images.unsplash.com/photo-1512753360435-329c4535a9a7?q=80&w=800&auto=format&fit=crop",
      location: "Jurmala Baltic Sea Beach, Latvia",
    },
  ],
  cardTitle: "Latvia Schengen Tourist Visa",
  specificChecklist: [
    "Latvian Electronic Visa Form Lodgement",
    "VFS Latvia Appointment Scheduling",
    "Baltic Accommodation & Flight Proof",
    "Financial & Income Tax Audit",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Fill in the online application on epak.pmlp.gov.lv, print the signed form with barcode, and assemble the necessary supporting proofs.",
  jurisdictionNote: "Processed through VFS Global Latvia centres in India.",
});

// 20. Luxembourg
export const luxembourgDestinationData = buildSchengenDestination({
  country: "Luxembourg",
  countryCode: "LU",
  slug: "luxembourg",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Guichet.lu Portal",
  officialSources: [
    {
      title: "Ministry of Foreign and European Affairs Luxembourg — Visas",
      url: "https://maee.gouvernement.lu/en/directions-du-ministere/immigration/visa.html",
      authority: "Ministry of Foreign and European Affairs of Luxembourg",
    },
  ],
  titleLines: ["LUXEMBOURG"],
  supportingText:
    "Discover Luxembourg City's dramatic cliffside Bock Casemates, grand ducal palaces, and fairytale Vianden Castle. Specialized Luxembourg Schengen visa filing.",
  bgImage:
    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
      location: "Luxembourg City Alzette Valley & Viaduct",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Vianden Castle, Luxembourg",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Grand Ducal Palace, Luxembourg",
    },
    {
      src: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=800&auto=format&fit=crop",
      location: "Grund Historic Quarters, Luxembourg",
    },
  ],
  cardTitle: "Luxembourg Schengen Tourist Visa",
  specificChecklist: [
    "Official Luxembourg Schengen Form Preparation",
    "VFS Luxembourg Appointment Scheduling",
    "Mandatory €30,000 Travel Medical Insurance",
    "Financial Dossier & Hotel Vouchers Audit",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official Schengen visa application for Luxembourg, verifying hotel bookings and financial evidence.",
  jurisdictionNote:
    "Submitted via VFS Global on behalf of the Embassy of the Grand Duchy of Luxembourg in India.",
});

// 21. Malta
export const maltaDestinationData = buildSchengenDestination({
  country: "Malta",
  countryCode: "MT",
  slug: "malta",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Central Visa Unit Malta",
  officialSources: [
    {
      title: "Identity Malta / Central Visa Unit — Schengen Visas",
      url: "https://identitymalta.com/services/central-visa-unit/",
      authority: "Ministry for Foreign and European Affairs and Trade Malta",
    },
  ],
  titleLines: ["MALTA"],
  supportingText:
    "Explore Valletta's baroque architecture, the Blue Lagoon of Comino, Gozo's citadels, and prehistoric megalithic temples in sunny Mediterranean Malta.",
  bgImage:
    "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop",
      location: "Valletta Grand Harbour & Waterfront, Malta",
    },
    {
      src: "https://images.unsplash.com/photo-1512753360435-329c4535a9a7?q=80&w=800&auto=format&fit=crop",
      location: "Blue Lagoon & Comino Island, Malta",
    },
    {
      src: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800&auto=format&fit=crop",
      location: "Mdina Silent City & Fortifications, Malta",
    },
    {
      src: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800&auto=format&fit=crop",
      location: "Gozo Island Citadella, Malta",
    },
  ],
  cardTitle: "Malta Schengen Tourist Visa",
  specificChecklist: [
    "Malta Central Visa Unit Form Preparation",
    "VFS Malta Appointment Scheduling",
    "Mediterranean Travel Medical Insurance",
    "Proof of Sufficient Liquid Financial Means",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official Maltese Schengen visa application form, verifying accommodation across Malta and Gozo.",
  jurisdictionNote: "Lodged through VFS Global Malta application centres in India.",
});

// 22. Romania
export const romaniaDestinationData = buildSchengenDestination({
  country: "Romania",
  countryCode: "RO",
  slug: "romania",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "eViza Romania Portal",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Romania — eViza Portal",
      url: "https://eviza.mae.ro/",
      authority: "Ministry of Foreign Affairs of Romania",
    },
  ],
  titleLines: ["ROMANIA"],
  supportingText:
    "Romania is a member of the Schengen Area (since March 2024). Explore Bran Castle in Transylvania, Bucharest's grand boulevards, and the Carpathian Mountains.",
  bgImage:
    "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop",
      location: "Bran Castle (Dracula Castle), Transylvania, Romania",
    },
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Palace of the Parliament, Bucharest, Romania",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Peles Castle & Carpathian Mountains, Romania",
    },
    {
      src: "https://images.unsplash.com/photo-1578895210405-907db486c111?q=80&w=800&auto=format&fit=crop",
      location: "Brasov Medieval Old Town Square, Romania",
    },
  ],
  cardTitle: "Romania Schengen Tourist Visa",
  specificChecklist: [
    "eViza Romania Online Portal Submission",
    "VFS Romania Appointment Scheduling",
    "Schengen Acquis Travel Medical Insurance",
    "Transylvania Tour Itinerary & Hotel Proof",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Submit your pre-application through the official eViza Romania portal (eviza.mae.ro) before attending your physical biometric appointment.",
  jurisdictionNote:
    "Romania issues standard Uniform Schengen Visas (Type C) valid across all 29 member states.",
});

// 23. Sweden
export const swedenDestinationData = buildSchengenDestination({
  country: "Sweden",
  countryCode: "SE",
  slug: "sweden",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Swedish Migration Agency (Migrationsverket)",
  officialSources: [
    {
      title: "Swedish Migration Agency — Visiting Sweden",
      url: "https://www.migrationsverket.se/English/Private-individuals/Visiting-Sweden.html",
      authority: "Migrationsverket / Embassy of Sweden in New Delhi",
    },
  ],
  titleLines: ["SWEDEN"],
  supportingText:
    "From Stockholm's 14 islands and Gamla Stan cobblestones to the Arctic wilderness of Abisko and Gothenburg's archipelagos. Full Sweden Schengen visa advisory.",
  bgImage:
    "https://images.unsplash.com/photo-1509233725247-49e657c54213?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1509233725247-49e657c54213?q=80&w=800&auto=format&fit=crop",
      location: "Stockholm Gamla Stan & Waterfront, Sweden",
    },
    {
      src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=800&auto=format&fit=crop",
      location: "Lapland Northern Lights & Arctic Snow, Sweden",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Gothenburg Archipelago & Canals, Sweden",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Royal Palace & Riddarholmen, Stockholm, Sweden",
    },
  ],
  cardTitle: "Sweden Schengen Tourist Visa",
  specificChecklist: [
    "Swedish Migration Agency Application Filing",
    "VFS Sweden Appointment Scheduling",
    "Nordic Travel Health Insurance Audit",
    "Proof of Funds & Employment Documentation",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official Swedish visa application form, verifying flight reservations and hotel bookings across Sweden.",
  jurisdictionNote: "Submitted through VFS Global Sweden application centres across India.",
});

// 24. Norway
export const norwayDestinationData = buildSchengenDestination({
  country: "Norway",
  countryCode: "NO",
  slug: "norway",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "UDI Application Portal",
  officialSources: [
    {
      title: "Norwegian Directorate of Immigration (UDI) — Visitor's Visa",
      url: "https://www.udi.no/en/want-to-apply/visit-and-holiday/",
      authority: "Utlendingsdirektoratet (UDI)",
    },
  ],
  titleLines: ["NORWAY"],
  supportingText:
    "Marvel at Norway's deep blue fjords, cascading waterfalls, midnight sun, and Lofoten peaks. Complete guidance on Norway UDI portal filing and VFS Norway appointment.",
  bgImage:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Geirangerfjord & Aurlandsfjord, Norway",
    },
    {
      src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=800&auto=format&fit=crop",
      location: "Tromso Northern Lights, Norway",
    },
    {
      src: "https://images.unsplash.com/photo-1512753360435-329c4535a9a7?q=80&w=800&auto=format&fit=crop",
      location: "Lofoten Islands Fishing Villages, Norway",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Oslo Opera House & Fjord Waterfront, Norway",
    },
  ],
  cardTitle: "Norway Schengen Tourist Visa",
  specificChecklist: [
    "UDI Application Portal Online Registration & Fee",
    "VFS Norway Biometrics Scheduling",
    "Fjord Cruise & Hotel Itinerary Verification",
    "Mandatory €30,000 Travel Health Insurance",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Register on the official UDI Application Portal (selfservice.udi.no), pay the visa fee online, and print the signed Cover Letter receipt.",
  jurisdictionNote: "Submitted through VFS Global Norway application centres across India.",
});

// 25. Iceland
export const icelandDestinationData = buildSchengenDestination({
  country: "Iceland",
  countryCode: "IS",
  slug: "iceland",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Directorate of Immigration Iceland / Denmark ApplyVisa",
  officialSources: [
    {
      title: "Government of Iceland — Visa Information",
      url: "https://island.is/en/o/directorate-of-immigration/visas",
      authority: "Directorate of Immigration Iceland",
    },
  ],
  titleLines: ["ICELAND"],
  supportingText:
    "From erupting geysers and massive glaciers to the black sand beaches of Vik and geothermal Blue Lagoon. Comprehensive Iceland Schengen visa assistance.",
  bgImage:
    "https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=800&auto=format&fit=crop",
      location: "Skogafoss Waterfall & Glaciers, Iceland",
    },
    {
      src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=800&auto=format&fit=crop",
      location: "Reykjavik Northern Lights & Sky, Iceland",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Jokulsarlon Glacier Lagoon & Icebergs, Iceland",
    },
    {
      src: "https://images.unsplash.com/photo-1512753360435-329c4535a9a7?q=80&w=800&auto=format&fit=crop",
      location: "Reynisfjara Black Sand Beach & Sea Stacks, Iceland",
    },
  ],
  cardTitle: "Iceland Schengen Tourist Visa",
  specificChecklist: [
    "Danish MFA ApplyVisa System Lodgement (Iceland Representation)",
    "VFS Iceland / Denmark Appointment Scheduling",
    "Ring Road Self-Drive & Hotel Itinerary Audit",
    "Arctic Travel Medical Insurance (€30,000 Cover)",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "In India, Iceland visa processing is represented by Denmark via the ApplyVisa portal, with physical submission handled at VFS Global.",
  jurisdictionNote:
    "Applications are submitted through VFS Global (Denmark/Iceland counter) across India.",
});

// 26. Liechtenstein
export const liechtensteinDestinationData = buildSchengenDestination({
  country: "Liechtenstein",
  countryCode: "LI",
  slug: "liechtenstein",
  price: "Rs. 22,000/-",
  vacPartner: "VFS Global",
  officialPortal: "Swiss Consular Online Portal (Representing Liechtenstein)",
  officialSources: [
    {
      title: "Principality of Liechtenstein — Entry Regulations",
      url: "https://www.eda.admin.ch/countries/india/en/home/visa/entry-ch.html",
      authority: "Represented by Embassy of Switzerland in India",
    },
  ],
  titleLines: ["LIECHTENSTEIN"],
  supportingText:
    "Nestled in the Rhine Valley between Switzerland and Austria. Liechtenstein is a member of the Schengen Area, with consular representation managed by Switzerland in India.",
  bgImage:
    "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop",
      location: "Vaduz Castle & Rhine Alpine Valley, Liechtenstein",
    },
    {
      src: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?q=80&w=800&auto=format&fit=crop",
      location: "Vaduz Capital & Vineyards, Liechtenstein",
    },
    {
      src: "https://images.unsplash.com/photo-1573155993874-d5d48af862ba?q=80&w=800&auto=format&fit=crop",
      location: "Malbun Mountain Resort, Liechtenstein",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Alps Mountain Panorama, Liechtenstein",
    },
  ],
  cardTitle: "Liechtenstein Schengen Visa",
  specificChecklist: [
    "Swiss Embassy Online Application (Representing Liechtenstein)",
    "VFS Switzerland Appointment Scheduling",
    "Mandatory €30,000 Travel Health Insurance",
    "Rhine Valley Hotel & Transit Itinerary Audit",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Apply using the official Swiss visa application form designating Liechtenstein, and submit files at VFS Global Switzerland.",
  jurisdictionNote:
    "Liechtenstein has no diplomatic mission in India; visas are processed exclusively by the Embassy of Switzerland.",
});

// 27. Czech Republic
export const czechRepublicDestinationData = buildSchengenDestination({
  country: "Czech Republic",
  countryCode: "CZ",
  slug: "czech-republic",
  price: "Rs. 2,220/-",
  vacPartner: "VFS Global",
  officialPortal: "Ministry of Foreign Affairs Czech Republic",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs of the Czech Republic — Visas for Foreigners",
      url: "https://mzv.gov.cz/jnp/en/information_for_aliens/short_stay_visa/index.html",
      authority: "Ministry of Foreign Affairs of the Czech Republic",
    },
  ],
  titleLines: ["CZECH", "REPUBLIC"],
  supportingText:
    "From Prague's Gothic Charles Bridge and Astronomical Clock to the storybook castles of Cesky Krumlov. Full Czech Schengen visa filing advisory.",
  bgImage:
    "https://images.unsplash.com/photo-1541849546-216549ae216d?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1541849546-216549ae216d?q=80&w=800&auto=format&fit=crop",
      location: "Charles Bridge & Prague Castle, Czech Republic",
    },
    {
      src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=800&auto=format&fit=crop",
      location: "Old Town Square & Astronomical Clock, Prague",
    },
    {
      src: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=800&auto=format&fit=crop",
      location: "Cesky Krumlov Medieval Castle & River",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Prague Rooftops & Bridges View, Czech Republic",
    },
  ],
  cardTitle: "Czech Schengen Tourist Visa",
  specificChecklist: [
    "Czech Schengen Form Completion",
    "VFS Czech Republic Appointment Scheduling",
    "Prague & Bohemia Hotel Vouchers Verification",
    "Mandatory €30,000 Travel Health Insurance",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the official Schengen visa application form, verifying flight reservations, hotel vouchers, and financial documentation.",
  jurisdictionNote: "Submitted via VFS Global Czech Republic application centres across India.",
});

// 28. Lithuania
export const lithuaniaDestinationData = buildSchengenDestination({
  country: "Lithuania",
  countryCode: "LT",
  slug: "lithuania",
  price: "Rs. 1,988/-",
  vacPartner: "VFS Global",
  officialPortal: "MIGRIS Portal",
  officialSources: [
    {
      title: "Migration Department Lithuania — Schengen Visa",
      url: "https://migracija.lrv.lt/en/structure-and-contacts/information-services/for-aliens/visas/",
      authority: "Migration Department under the Ministry of the Interior of Lithuania",
    },
  ],
  titleLines: ["LITHUANIA"],
  supportingText:
    "From Vilnius' baroque Old Town and Trakai Island Castle to the Curonian Spit sand dunes. Full advisory for Lithuanian Schengen visa processing via VFS.",
  bgImage:
    "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Vilnius Old Town & Gediminas Tower, Lithuania",
    },
    {
      src: "https://images.unsplash.com/photo-1578895210405-907db486c111?q=80&w=800&auto=format&fit=crop",
      location: "Trakai Island Castle & Lake Galve, Lithuania",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Curonian Spit Sand Dunes & Baltic Sea, Lithuania",
    },
    {
      src: "https://images.unsplash.com/photo-1512753360435-329c4535a9a7?q=80&w=800&auto=format&fit=crop",
      location: "Vilnius Cathedral Square, Lithuania",
    },
  ],
  cardTitle: "Lithuania Schengen Tourist Visa",
  specificChecklist: [
    "MIGRIS Electronic Visa Application Lodgement",
    "VFS Lithuania Appointment Scheduling",
    "Baltic Accommodation & Flight Verification",
    "Mandatory €30,000 Travel Health Insurance",
    "End-to-End Application Guidance",
  ],
  portalStepDetail:
    "Complete the online application via Lithuania's official MIGRIS electronic portal (migris.lt), print the application, and assemble supporting documents.",
  jurisdictionNote: "Lodged through VFS Global Lithuania application centres in India.",
});

export const allSchengenDestinations = [
  europeDestinationData,
  switzerlandDestinationData,
  franceDestinationData,
  germanyDestinationData,
  italyDestinationData,
  netherlandsDestinationData,
  portugalDestinationData,
  polandDestinationData,
  austriaDestinationData,
  spainDestinationData,
  hungaryDestinationData,
  belgiumDestinationData,
  bulgariaDestinationData,
  croatiaDestinationData,
  denmarkDestinationData,
  greeceDestinationData,
  estoniaDestinationData,
  finlandDestinationData,
  latviaDestinationData,
  luxembourgDestinationData,
  maltaDestinationData,
  romaniaDestinationData,
  swedenDestinationData,
  norwayDestinationData,
  icelandDestinationData,
  liechtensteinDestinationData,
  czechRepublicDestinationData,
  lithuaniaDestinationData,
];
