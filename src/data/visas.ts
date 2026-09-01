export type VisaEligibility = "Visa Free" | "eVisa" | "Visa on Arrival" | "Sticker Visa";

export type Visa = {
  name: string;
  price: string;
  img: string;
  href: string;
  region: string;
  processing: string;
  visaType: "Schengen" | "Sticker" | "E-Visa";
  eligibility?: VisaEligibility;
  requirements?: string[];
};

export const getIndianVisaDetails = (visaName: string, type: Visa["visaType"]): { eligibility: VisaEligibility; reqs: string[] } => {
  const name = visaName.toLowerCase();
  
  // 1. Determine eligibility status for Indian Passports
  let eligibility: VisaEligibility = "Sticker Visa";
  if (type === "Schengen") {
    eligibility = "Sticker Visa";
  } else if (type === "E-Visa") {
    eligibility = "eVisa";
  }
  
  // Country specific overrides for Indian passport holders based on current travel treaties
  if (name.includes("malaysia") || name.includes("thailand") || name.includes("indonesia") || name.includes("vietnam")) {
    eligibility = "Visa Free";
  } else if (name.includes("sri lanka") || name.includes("maldives") || name.includes("mauritius")) {
    eligibility = "Visa Free";
  } else if (name.includes("dubai") || name.includes("azerbaijan") || name.includes("qatar") || name.includes("georgia") || name.includes("oman") || name.includes("russia") || name.includes("egypt")) {
    eligibility = "eVisa";
  }
  
  // 2. Setup standard checklist for Indian applicants
  let reqs = [
    "Original Indian Passport (valid for at least 6 months)",
    "2 recent passport-size photographs (35x44mm, white background)",
    "Personal bank statement (last 6 months, signed & stamped)",
    "Income Tax Returns (ITR-V) for the last 2 assessment years"
  ];
  
  if (eligibility === "eVisa" || eligibility === "Visa Free") {
    reqs = [
      "Scan of Indian Passport front & back pages (valid for 6 months)",
      "1 digital passport photograph (white background)",
      "Confirmed return flight tickets",
      "Hotel booking confirmation / proof of stay",
      "Sufficient funds (international card or foreign exchange proof)"
    ];
  }
  
  if (type === "Schengen" || name.includes("usa") || name.includes("canada") || name.includes("united kingdom") || name.includes("australia") || name.includes("japan")) {
    reqs.push(
      "Detailed day-wise travel itinerary",
      "Salary slips (last 3 months) or Business Registration certificate",
      "No Objection Certificate (NOC) from employer or leave approval letter"
    );
  }
  
  return { eligibility, reqs };
};

export const getPassportEligibility = (countryName: string, passportCountry: string, defaultType: Visa["visaType"]): VisaEligibility => {
  if (passportCountry === "India") {
    return getIndianVisaDetails(countryName, defaultType).eligibility;
  }
  
  const name = countryName.toLowerCase();
  const pass = passportCountry.toLowerCase();
  
  // Clean fallback mapping for US, UK, Canada, and Singapore citizens who enjoy high visa-free mobility
  if (pass === "us" || pass === "uk" || pass === "canada" || pass === "singapore") {
    if (
      name.includes("europe") ||
      name.includes("schengen") ||
      name.includes("united kingdom") ||
      name.includes("canada") ||
      name.includes("usa") ||
      name.includes("japan") ||
      name.includes("vietnam") ||
      name.includes("malaysia") ||
      name.includes("thailand") ||
      name.includes("singapore") ||
      name.includes("indonesia") ||
      name.includes("switzerland") ||
      name.includes("france") ||
      name.includes("germany") ||
      name.includes("italy") ||
      name.includes("spain") ||
      name.includes("austria") ||
      name.includes("netherlands")
    ) {
      return "Visa Free";
    }
    return "eVisa";
  }
  
  return defaultType === "E-Visa" ? "eVisa" : "Sticker Visa";
};

export const getVisaDocumentCategory = (visaName: string, visaType: string, eligibility: string): string => {
  const name = visaName.toLowerCase();
  
  if (
    name.includes("turkey") ||
    name.includes("saudi") ||
    name.includes("dubai") ||
    name.includes("oman") ||
    name.includes("azerbaijan") ||
    name.includes("georgia")
  ) {
    return "With US/UK/Schengen visa";
  }

  if (
    eligibility === "Visa Free" ||
    name.includes("malaysia") ||
    name.includes("thailand") ||
    name.includes("indonesia") ||
    name.includes("vietnam") ||
    name.includes("sri lanka") ||
    name.includes("maldives") ||
    name.includes("mauritius")
  ) {
    return "Only Passport";
  }

  if (
    name.includes("russia") ||
    name.includes("egypt") ||
    name.includes("qatar") ||
    name.includes("south africa") ||
    name.includes("singapore")
  ) {
    return "Passport & Bank Statements";
  }

  return "Passport, Bank Statements & Income Tax Return";
};

export const getVisaDeliveryTimeCategory = (processingStr: string): string => {
  const p = processingStr.toLowerCase();
  if (p.includes("24 hour") || p.includes("in 24 hours") || p.includes("1 day")) {
    return "Under 24 hours";
  }
  if (p.includes("hour") || p.includes("1-3 day") || p.includes("2 day") || p.includes("3 day") || p.includes("instant")) {
    return "Instant";
  }
  if (p.includes("day") && (p.includes("5") || p.includes("7") || p.includes("6") || p.includes("2-5") || p.includes("3-7"))) {
    return "5-7 days";
  }
  if (p.includes("week") && (p.includes("1") || p.includes("2") || p.includes("1-2"))) {
    return "1-2 weeks";
  }
  return "3-4 weeks";
};

const B = "https://myownholidays.com/source/upload/destination/";
const V = "https://myownholidays.com/visa/";

export const VISAS: Visa[] = [
  {
    "name": "USA",
    "price": "Rs. 19,999/-",
    "img": "https://myownholidays.com/source/upload/destination/638906003328898975.jpg",
    "href": "https://myownholidays.com/visa/usa-visa/",
    "region": "Americas",
    "processing": "In 30 days",
    "visaType": "Sticker"
  },
  {
    "name": "Canada",
    "price": "Rs. 20,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638712411421623664.jpeg",
    "href": "https://myownholidays.com/visa/canada-visa/",
    "region": "Americas",
    "processing": "4–8 weeks",
    "visaType": "Sticker"
  },
  {
    "name": "United Kingdom",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638709806479059175.jpeg",
    "href": "https://myownholidays.com/visa/uk-visa/",
    "region": "Europe",
    "processing": "3–6 weeks",
    "visaType": "Sticker"
  },
  {
    "name": "Europe (Schengen)",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638712413376894513.jpeg",
    "href": "https://myownholidays.com/visa/europe-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "New Zealand",
    "price": "Rs. 30,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638712413604546007.jpeg",
    "href": "https://myownholidays.com/visa/new-zeland-visa/",
    "region": "Oceania",
    "processing": "4–8 weeks",
    "visaType": "E-Visa"
  },
  {
    "name": "Australia",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638709795527916693.jpeg",
    "href": "https://myownholidays.com/visa/australia-visa/",
    "region": "Oceania",
    "processing": "3–6 weeks",
    "visaType": "E-Visa"
  },
  {
    "name": "Dubai",
    "price": "Rs. 7,500/-",
    "img": "https://myownholidays.com/source/upload/destination/638709799243884862.jpeg",
    "href": "https://myownholidays.com/visa/dubai-visa/",
    "region": "Middle East",
    "processing": "In 24 hours",
    "visaType": "E-Visa"
  },
  {
    "name": "Malaysia",
    "price": "Rs. 500/-",
    "img": "https://myownholidays.com/source/upload/destination/638709799954809828.jpeg",
    "href": "https://myownholidays.com/visa/malaysia-visa/",
    "region": "Asia",
    "processing": "2–5 days",
    "visaType": "E-Visa"
  },
  {
    "name": "Singapore",
    "price": "Rs. 4,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638709800734795589.jpeg",
    "href": "https://myownholidays.com/visa/singapore-visa/",
    "region": "Asia",
    "processing": "3–7 days",
    "visaType": "E-Visa"
  },
  {
    "name": "South Africa",
    "price": "Rs. 10,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638709801970866114.jpeg",
    "href": "https://myownholidays.com/visa/africa-visa/",
    "region": "Africa",
    "processing": "2–4 weeks",
    "visaType": "E-Visa"
  },
  {
    "name": "Sri Lanka",
    "price": "Rs. 2,800/-",
    "img": "https://myownholidays.com/source/upload/destination/638709803711301230.jpeg",
    "href": "https://myownholidays.com/visa/srilanka-visa/",
    "region": "Asia",
    "processing": "1–3 days",
    "visaType": "E-Visa"
  },
  {
    "name": "Thailand",
    "price": "Rs. 500/-",
    "img": "https://myownholidays.com/source/upload/destination/638709804450193006.jpeg",
    "href": "https://myownholidays.com/visa/thailand-visa/",
    "region": "Asia",
    "processing": "3–7 days",
    "visaType": "E-Visa"
  },
  {
    "name": "China",
    "price": "Rs. 11,500/-",
    "img": "https://myownholidays.com/source/upload/destination/638818870101893742.jpg",
    "href": "https://myownholidays.com/visa/china-visa/",
    "region": "Asia",
    "processing": "1–3 weeks",
    "visaType": "Sticker"
  },
  {
    "name": "Indonesia",
    "price": "Rs. 4,790/-",
    "img": "https://myownholidays.com/source/upload/destination/638822197317057456.jpeg",
    "href": "https://myownholidays.com/visa/indonesia-visa/",
    "region": "Asia",
    "processing": "2–5 days",
    "visaType": "E-Visa"
  },
  {
    "name": "Japan",
    "price": "Rs. 3,750/-",
    "img": "https://myownholidays.com/source/upload/destination/638820378241385083.jpg",
    "href": "https://myownholidays.com/visa/japan-visa/",
    "region": "Asia",
    "processing": "1–2 weeks",
    "visaType": "Sticker"
  },
  {
    "name": "Russia",
    "price": "Rs. 5,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638820382823943044.jpg",
    "href": "https://myownholidays.com/visa/russia-visa/",
    "region": "Europe",
    "processing": "1–3 weeks",
    "visaType": "E-Visa"
  },
  {
    "name": "Turkey",
    "price": "Rs. 18,850/-",
    "img": "https://myownholidays.com/source/upload/destination/638820413274125991.jpg",
    "href": "https://myownholidays.com/visa/turkey-visa/",
    "region": "Europe",
    "processing": "1–3 weeks",
    "visaType": "Sticker"
  },
  {
    "name": "Egypt",
    "price": "Rs. 3,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638820442587793891.jpg",
    "href": "https://myownholidays.com/visa/egypt-visa/",
    "region": "Africa",
    "processing": "1–2 weeks",
    "visaType": "E-Visa"
  },
  {
    "name": "Saudi Arabia",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638821300907781037.jpg",
    "href": "https://myownholidays.com/visa/saudi-arabia-visa/",
    "region": "Middle East",
    "processing": "1–2 weeks",
    "visaType": "E-Visa"
  },
  {
    "name": "Brazil",
    "price": "Rs. 10,650/-",
    "img": "https://myownholidays.com/source/upload/destination/638821309586515369.jpg",
    "href": "https://myownholidays.com/visa/brazil-visa/",
    "region": "Americas",
    "processing": "2–4 weeks",
    "visaType": "Sticker"
  },
  {
    "name": "Philippines",
    "price": "Rs. 6,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638821330507657952.jpg",
    "href": "https://myownholidays.com/visa/philippines-visa/",
    "region": "Asia",
    "processing": "1–2 weeks",
    "visaType": "Sticker"
  },
  {
    "name": "South Korea",
    "price": "Rs. 6,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638821391994448649.jpg",
    "href": "https://myownholidays.com/visa/south-korea-visa/",
    "region": "Asia",
    "processing": "1–2 weeks",
    "visaType": "E-Visa"
  },
  {
    "name": "Oman",
    "price": "Rs. 3,450/-",
    "img": "https://myownholidays.com/source/upload/destination/638821445824999592.jpg",
    "href": "https://myownholidays.com/visa/oman-visa/",
    "region": "Middle East",
    "processing": "3–7 days",
    "visaType": "E-Visa"
  },
  {
    "name": "Vietnam",
    "price": "Rs. 4,100/-",
    "img": "https://myownholidays.com/source/upload/destination/638822196153325346.jpeg",
    "href": "https://myownholidays.com/visa/vietnam-visa/",
    "region": "Asia",
    "processing": "3–7 days",
    "visaType": "Sticker"
  },
  {
    "name": "Switzerland",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638822332239485129.jpg",
    "href": "https://myownholidays.com/visa/switzerland-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "France",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638822280712247672.jpg",
    "href": "https://myownholidays.com/visa/france-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Germany",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638822283781165964.jpg",
    "href": "https://myownholidays.com/visa/germany-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Italy",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638822288364277316.jpg",
    "href": "https://myownholidays.com/visa/italy-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Netherlands",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638822292500940971.jpg",
    "href": "https://myownholidays.com/visa/netherlands-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Portugal",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638822296680979348.jpg",
    "href": "https://myownholidays.com/visa/portugal-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Poland",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638822304733297705.jpg",
    "href": "https://myownholidays.com/visa/poland-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Austria",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638822308317138727.jpg",
    "href": "https://myownholidays.com/visa/austria-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Spain",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638822311757767558.jpg",
    "href": "https://myownholidays.com/visa/spain-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Hungary",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638822315509190650.jpg",
    "href": "https://myownholidays.com/visa/hungary-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Belgium",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830925173622523.jpg",
    "href": "https://myownholidays.com/visa/belgium-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Bulgaria",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830932799256438.jpg",
    "href": "https://myownholidays.com/visa/bulgaria-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Croatia",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830935381182946.jpg",
    "href": "https://myownholidays.com/visa/croatia-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Denmark",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830938824428969.jpg",
    "href": "https://myownholidays.com/visa/denmark-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Greece",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830943722372130.jpg",
    "href": "https://myownholidays.com/visa/greece-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Estonia",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830949109798237.jpg",
    "href": "https://myownholidays.com/visa/estonia-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Finland",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830951127719568.jpg",
    "href": "https://myownholidays.com/visa/finland-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Latvia",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830968045816719.jpg",
    "href": "https://myownholidays.com/visa/latvia-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Luxembourg",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830970554626958.jpg",
    "href": "https://myownholidays.com/visa/luxembourg-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Malta",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830971908240501.jpg",
    "href": "https://myownholidays.com/visa/malta-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Romania",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830974497199079.jpg",
    "href": "https://myownholidays.com/visa/romania-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Sweden",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830977054442879.jpg",
    "href": "https://myownholidays.com/visa/sweden-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Norway",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830978368702609.jpg",
    "href": "https://myownholidays.com/visa/norway-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Iceland",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830986840357906.jpg",
    "href": "https://myownholidays.com/visa/iceland-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Liechtenstein",
    "price": "Rs. 22,000/-",
    "img": "https://myownholidays.com/source/upload/destination/638830991181170814.jpg",
    "href": "https://myownholidays.com/visa/liechtenstein-visa/",
    "region": "Europe",
    "processing": "2–4 weeks",
    "visaType": "Schengen"
  },
  {
    "name": "Czech Republic",
    "price": "Rs. 2,220/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/1770889633_czech-republic.jpg",
    "href": "https://visafir.com/en-IN?guide=CZEC450747",
    "region": "Europe",
    "processing": "Visa after appointment within 15",
    "visaType": "Schengen"
  },
  {
    "name": "Lithuania",
    "price": "Rs. 1,988/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/img_697dffefa45ff.jpg",
    "href": "https://visafir.com/en-IN?guide=LITH540264",
    "region": "Europe",
    "processing": "Visa after appointment within 15",
    "visaType": "Schengen"
  },
  {
    "name": "Bangladesh",
    "price": "Rs. 3,000/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/1778853398_kamal-hossain-9V5dyukvQ20-unsplash.jpg",
    "href": "https://visafir.com/en-IN?guide=BANG689731",
    "region": "Asia",
    "processing": "10 Days",
    "visaType": "Sticker"
  },
  {
    "name": "Cyprus",
    "price": "Rs. 10,654/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/1769857121_cyprus.jpg",
    "href": "https://visafir.com/en-IN?guide=CYPR407815",
    "region": "Europe",
    "processing": "15 Days",
    "visaType": "Sticker"
  },
  {
    "name": "Ireland",
    "price": "Rs. 9,000/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/1781692372_ireland.jpg",
    "href": "https://visafir.com/en-IN?guide=IREL515863",
    "region": "Europe",
    "processing": "—",
    "visaType": "Sticker"
  },
  {
    "name": "Taiwan",
    "price": "Rs. 6,300/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/img_69fc3cf419a3f.jpg",
    "href": "https://visafir.com/en-IN?guide=TAIW877142",
    "region": "Asia",
    "processing": "—",
    "visaType": "Sticker"
  },
  {
    "name": "Georgia",
    "price": "Rs. 3,600/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/img_69844f69df4b3.jpg",
    "href": "https://visafir.com/en-IN?guide=GEOR138758",
    "region": "Europe",
    "processing": "10 Days",
    "visaType": "E-Visa"
  },
  {
    "name": "Azerbaijan",
    "price": "Rs. 3,300/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/img_69844cc875d9a.jpg",
    "href": "https://visafir.com/en-IN?guide=AZER200717",
    "region": "Asia",
    "processing": "3-5 Days",
    "visaType": "E-Visa"
  },
  {
    "name": "Qatar",
    "price": "Rs. 3,500/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/img_6980ac2273f50.jpg",
    "href": "https://visafir.com/en-IN?guide=QATA595577",
    "region": "Middle East",
    "processing": "3-4 Days",
    "visaType": "E-Visa"
  },
  {
    "name": "Bahrain",
    "price": "Rs. 5,500/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/img_6980af4479290.jpg",
    "href": "https://visafir.com/en-IN?guide=BAHR489966",
    "region": "Middle East",
    "processing": "5-6 Days",
    "visaType": "E-Visa"
  },
  {
    "name": "Cambodia",
    "price": "Rs. 3,108/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/img_69fc61b5da88b.jpg",
    "href": "https://visafir.com/en-IN?guide=CAMB776706",
    "region": "Asia",
    "processing": "3 Days",
    "visaType": "E-Visa"
  },
  {
    "name": "Colombia",
    "price": "Rs. 8,499/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/img_69844c3040b22.jpg",
    "href": "https://visafir.com/en-IN?guide=COLO843479",
    "region": "Americas",
    "processing": "30-45 Days",
    "visaType": "E-Visa"
  },
  {
    "name": "Hong Kong",
    "price": "Rs. 1,100/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/img_6980b152612a8.jpg",
    "href": "https://visafir.com/en-IN?guide=HONG354696",
    "region": "Asia",
    "processing": "1 Days",
    "visaType": "E-Visa"
  },
  {
    "name": "Kenya",
    "price": "Rs. 4,968/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/img_69842b7c80590.jpg",
    "href": "https://visafir.com/en-IN?guide=KENY927267",
    "region": "Africa",
    "processing": "—",
    "visaType": "E-Visa"
  },
  {
    "name": "Morocco",
    "price": "Rs. 11,262/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/img_69842d0dce600.jpg",
    "href": "https://visafir.com/en-IN?guide=MORO654087",
    "region": "Africa",
    "processing": "5 Days",
    "visaType": "E-Visa"
  },
  {
    "name": "Uzbekistan",
    "price": "Rs. 4,992/-",
    "img": "https://vf-portal.visafir.com/assets/main-img/img_69fc678d2d608.jpg",
    "href": "https://visafir.com/en-IN?guide=UZBE799130",
    "region": "Asia",
    "processing": "—",
    "visaType": "E-Visa"
  }
];
