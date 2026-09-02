import { buildEvisaDestination } from "./evisaHelper";

// 1. Dubai (UAE)
export const dubaiDestinationData = buildEvisaDestination({
  country: "Dubai (UAE)",
  countryCode: "AE",
  slug: "dubai",
  price: "Rs. 7,500/-",
  processingTime: "24–48 Hours",
  stayDuration: "30 / 60 Days",
  entryType: "Single / Multiple",
  officialPortal: "GDRFA / ICP UAE Portal",
  officialSources: [
    {
      title: "General Directorate of Residency and Foreigners Affairs (GDRFA) Dubai",
      url: "https://www.gdrfad.gov.ae/",
      authority: "Government of Dubai",
    },
  ],
  titleLines: ["DUBAI", "UAE"],
  supportingText:
    "From the towering Burj Khalifa and luxury shopping at Dubai Mall to desert safaris and Palm Jumeirah. Express 24-hour Dubai e-Visa processing for Indian passport holders.",
  bgImage:
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop",
      location: "Burj Khalifa & Downtown Dubai, UAE",
    },
    {
      src: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=800&auto=format&fit=crop",
      location: "Burj Al Arab & Jumeirah Beach, Dubai",
    },
    {
      src: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=800&auto=format&fit=crop",
      location: "Dubai Marina Skyline, UAE",
    },
    {
      src: "https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=800&auto=format&fit=crop",
      location: "Sheikh Zayed Grand Mosque, Abu Dhabi",
    },
  ],
  cardTitle: "Dubai Tourist e-Visa (30/60 Days)",
  specificChecklist: [
    "Express 24-48h Official GDRFA Issuance",
    "Zero Embassy Visits or Passport Hold",
    "Digital Passport & Photo Compliance Check",
    "Free OK-to-Board (OTB) Verification",
    "Instant Barcoded PDF Sent to WhatsApp",
  ],
  portalStepDetail:
    "Applications are submitted directly to the General Directorate of Residency and Foreigners Affairs (GDRFA) Dubai or Federal Authority for Identity (ICP).",
});

// 2. Singapore
export const singaporeDestinationData = buildEvisaDestination({
  country: "Singapore",
  countryCode: "SG",
  slug: "singapore",
  price: "Rs. 4,000/-",
  processingTime: "3–5 Working Days",
  stayDuration: "Up to 30 Days",
  entryType: "Multiple Entry",
  officialPortal: "ICA SAVE Singapore",
  officialSources: [
    {
      title: "Immigration & Checkpoints Authority (ICA) Singapore",
      url: "https://www.ica.gov.sg/enter-transit-depart/entering-singapore/visa_requirements",
      authority: "ICA Singapore",
    },
  ],
  titleLines: ["SINGAPORE"],
  supportingText:
    "Marvel at Marina Bay Sands, the futuristic Supertree Grove, Universal Studios Sentosa, and world-class street food at Newton Circus. Authorized Singapore e-Visa lodgement.",
  bgImage:
    "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=800&auto=format&fit=crop",
      location: "Marina Bay Sands & SkyPark, Singapore",
    },
    {
      src: "https://myownholidays.com/source/upload/destination/638709800734795589.jpeg",
      location: "Gardens by the Bay & Waterfront, Singapore",
    },
    {
      src: "https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=800&auto=format&fit=crop",
      location: "Jewel Changi Rain Vortex, Singapore",
    },
    {
      src: "https://images.unsplash.com/photo-1508963493744-76fce69379c0?q=80&w=800&auto=format&fit=crop",
      location: "Merlion Park & Singapore River",
    },
  ],
  cardTitle: "Singapore Tourist e-Visa",
  specificChecklist: [
    "ICA SAVE Official Agent Submission",
    "Digital Passport & Form 14A Verification",
    "SG Arrival Card (SGAC) Guidance Included",
    "Multiple-Entry Tourist Visa Eligibility",
    "Official e-Visa PDF Delivery",
  ],
  portalStepDetail:
    "Lodge your application through authorized visa agents via the Immigration & Checkpoints Authority (ICA) SAVE portal.",
});

// 3. Malaysia
export const malaysiaDestinationData = buildEvisaDestination({
  country: "Malaysia",
  countryCode: "MY",
  slug: "malaysia",
  price: "Rs. 500/-",
  processingTime: "2–3 Days",
  stayDuration: "Up to 30 Days",
  entryType: "Visa-Free / e-Visa",
  officialPortal: "Malaysia Digital Arrival Card (MDAC) / Official eVisa",
  officialSources: [
    {
      title: "Immigration Department of Malaysia — Official Portal",
      url: "https://www.imi.gov.my/",
      authority: "Immigration Department of Malaysia",
    },
  ],
  titleLines: ["MALAYSIA"],
  supportingText:
    "From the iconic Petronas Towers and Batu Caves in Kuala Lumpur to Langkawi's beaches and Penang's culinary heritage. Assistance with Malaysia visa-free MDAC filing.",
  bgImage:
    "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=800&auto=format&fit=crop",
      location: "Langkawi Cable Car & Islands, Malaysia",
    },
    {
      src: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=800&auto=format&fit=crop",
      location: "Batu Caves Lord Murugan Statue, Malaysia",
    },
    {
      src: "https://images.unsplash.com/photo-1584646098378-0874589d76b1?q=80&w=800&auto=format&fit=crop",
      location: "KLCC Park & City Skyline, Malaysia",
    },
    {
      src: "https://myownholidays.com/source/upload/destination/638709799954809828.jpeg",
      location: "Petronas Twin Towers, Kuala Lumpur",
    },
  ],
  cardTitle: "Malaysia Tourist Entry Clearance",
  specificChecklist: [
    "30-Day Visa Exemption Guidance for Indians",
    "MDAC Digital Arrival Registration",
    "Return Flight & Hotel Verification",
    "Zero Embassy Physical Visits",
    "24-Hour Digital Entry Clearance",
  ],
  portalStepDetail:
    "Indian citizens enjoy visa-free entry for up to 30 days. We register your mandatory Malaysia Digital Arrival Card (MDAC) within 3 days before arrival.",
  visaOnArrival: true,
  visaOnArrivalBadge: "VISA FREE ON ARRIVAL",
});

// 4. Thailand
export const thailandDestinationData = buildEvisaDestination({
  country: "Thailand",
  countryCode: "TH",
  slug: "thailand",
  price: "Rs. 500/-",
  processingTime: "1–3 Days",
  stayDuration: "Up to 60 Days",
  entryType: "Visa Exemption / e-Visa",
  officialPortal: "Thai e-Visa Official / Exemption Scheme",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs of the Kingdom of Thailand",
      url: "https://thaievisa.go.th/",
      authority: "Department of Consular Affairs Thailand",
    },
  ],
  titleLines: ["THAILAND"],
  supportingText:
    "From Bangkok's ornate Grand Palace and Wat Arun to Phuket's turquoise waters and Chiang Mai's mountain temples. Hassle-free travel clearance for Indian tourists.",
  bgImage:
    "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=800&auto=format&fit=crop",
      location: "Wat Arun Temple of Dawn, Bangkok",
    },
    {
      src: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop",
      location: "Phi Phi Islands & Maya Bay, Thailand",
    },
    {
      src: "https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=800&auto=format&fit=crop",
      location: "Chiang Mai Wat Phra That Doi Suthep",
    },
    {
      src: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?q=80&w=800&auto=format&fit=crop",
      location: "Phuket Big Buddha & Andaman Coast",
    },
  ],
  cardTitle: "Thailand Tourist Entry Clearance",
  specificChecklist: [
    "60-Day Visa Exemption Clearance",
    "Flight & Hotel Dossier Review",
    "Proof of Funds (10,000 THB)",
    "Pre-Travel Document Verification",
    "Zero Embassy Visits Required",
  ],
  portalStepDetail:
    "Indian passport holders can visit Thailand for tourism for up to 60 days under the visa exemption scheme, or obtain an electronic visa via thaievisa.go.th.",
  visaOnArrival: true,
  visaOnArrivalBadge: "VISA ON ARRIVAL",
});

// 5. Indonesia
export const indonesiaDestinationData = buildEvisaDestination({
  country: "Indonesia",
  countryCode: "ID",
  slug: "indonesia",
  price: "Rs. 4,790/-",
  processingTime: "24–48 Hours",
  stayDuration: "30 Days (Extendable)",
  entryType: "Single Entry (B1/B211A)",
  officialPortal: "Molina / Directorate General of Immigration",
  officialSources: [
    {
      title: "Directorate General of Immigration Indonesia — Official e-Visa",
      url: "https://evisa.imigrasi.go.id/",
      authority: "Ministry of Law and Human Rights Indonesia",
    },
  ],
  titleLines: ["INDONESIA", "BALI"],
  supportingText:
    "Explore Bali's iconic sea temples, Ubud's rice terraces, Nusa Penida's dramatic cliffs, and ancient Borobudur. Official electronic Visa on Arrival (e-VOA) processing.",
  bgImage:
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop",
      location: "Ulun Danu Beratan Temple, Bali",
    },
    {
      src: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=800&auto=format&fit=crop",
      location: "Nusa Penida Kelingking Beach, Bali",
    },
    {
      src: "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?q=80&w=800&auto=format&fit=crop",
      location: "Borobudur Ancient Temple, Java",
    },
    {
      src: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800&auto=format&fit=crop",
      location: "Mount Bromo Volcanic Sunrise, Indonesia",
    },
  ],
  cardTitle: "Indonesia e-VOA / Tourist e-Visa",
  specificChecklist: [
    "Official Molina e-VOA Pre-Approved Online",
    "Fast-Track Airport Entry Clearance",
    "Fast 24-48h Electronic Issuance",
    "Digital Passport & Photo Audit",
    "Direct PDF Delivery with Barcode",
  ],
  portalStepDetail:
    "Lodge through Indonesia's official Molina portal (evisa.imigrasi.go.id), complete the immigration fee, and download the official 30-day e-VOA.",
  visaOnArrival: true,
  visaOnArrivalBadge: "VISA ON ARRIVAL",
});

// 6. Azerbaijan
export const azerbaijanDestinationData = buildEvisaDestination({
  country: "Azerbaijan",
  countryCode: "AZ",
  slug: "azerbaijan",
  price: "Rs. 3,300/-",
  processingTime: "3–5 Working Days",
  stayDuration: "Up to 30 Days",
  entryType: "Single Entry",
  officialPortal: "ASAN Visa Portal",
  officialSources: [
    {
      title: "State Agency for Public Service and Social Innovations — ASAN Visa",
      url: "https://evisa.gov.az/en/",
      authority: "Government of the Republic of Azerbaijan",
    },
  ],
  titleLines: ["AZERBAIJAN"],
  supportingText:
    "From Baku's illuminated Flame Towers and futuristic Heydar Aliyev Center to the mud volcanoes of Gobustan and mountain village of Sheki. Direct ASAN e-Visa filing.",
  bgImage:
    "https://images.unsplash.com/photo-1578895210405-907db486c111?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://vf-portal.visafir.com/assets/main-img/img_69844cc875d9a.jpg",
      location: "Flame Towers & Baku Boulevard, Azerbaijan",
    },
    {
      src: "https://images.unsplash.com/photo-1578895210405-907db486c111?q=80&w=800&auto=format&fit=crop",
      location: "Heydar Aliyev Center, Baku, Azerbaijan",
    },
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Baku Old City (Icherisheher), Azerbaijan",
    },
    {
      src: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=800&auto=format&fit=crop",
      location: "Caspian Sea Waterfront, Baku",
    },
  ],
  cardTitle: "Azerbaijan ASAN Tourist e-Visa",
  specificChecklist: [
    "Official ASAN Electronic Visa Issuance",
    "Passport Bio Scan Resolution Audit",
    "Zero Embassy Visits or Physical Paperwork",
    "Express 3-Hour Processing Available",
    "Approved PDF Delivered with Barcode",
  ],
  portalStepDetail:
    "Submitted directly through the Republic of Azerbaijan's official ASAN Visa portal (evisa.gov.az).",
});

// 7. Georgia
export const georgiaDestinationData = buildEvisaDestination({
  country: "Georgia",
  countryCode: "GE",
  slug: "georgia",
  price: "Rs. 3,600/-",
  processingTime: "5–10 Working Days",
  stayDuration: "Up to 30 Days",
  entryType: "Multiple Entry",
  officialPortal: "e-Visa Portal Georgia",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs of Georgia — Electronic Visa Portal",
      url: "https://www.evisa.gov.ge/",
      authority: "Ministry of Foreign Affairs of Georgia",
    },
  ],
  titleLines: ["GEORGIA"],
  supportingText:
    "From historic Tbilisi's sulfur baths and cobblestone lanes to Gergeti Trinity Church under Mount Kazbek and Kakheti's wine cradle. Official Georgia e-Visa advisory.",
  bgImage:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=800&auto=format&fit=crop",
      location: "Gergeti Trinity Church & Kazbegi Mount",
    },
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Tbilisi Old Town & Narikala Fortress",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Caucasus Mountain Peaks, Georgia",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Signagi Wine Valley, Kakheti, Georgia",
    },
  ],
  cardTitle: "Georgia Short-Term Tourist e-Visa",
  specificChecklist: [
    "Official evisa.gov.ge Portal Submission",
    "Photo & Passport Formatting",
    "Valid US/UK/Schengen Exemption Screening",
    "Mandatory Travel Medical Insurance Audit",
    "Electronic Visa PDF Delivered via Email",
  ],
  portalStepDetail:
    "Submitted online through the Ministry of Foreign Affairs of Georgia (evisa.gov.ge). Note: Indian passport holders with valid US, UK, or Schengen visas may be eligible for visa-free entry.",
});

// 8. Russia
export const russiaDestinationData = buildEvisaDestination({
  country: "Russia",
  countryCode: "RU",
  slug: "russia",
  price: "Rs. 5,000/-",
  processingTime: "4–6 Calendar Days",
  stayDuration: "Up to 16 Days",
  entryType: "Single Entry",
  officialPortal: "Unified Electronic Visa Portal (MFA Russia)",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs of the Russian Federation — Unified e-Visa",
      url: "https://electronic-visa.kdmid.ru/",
      authority: "Consular Department of MFA Russia",
    },
  ],
  titleLines: ["RUSSIA"],
  supportingText:
    "From the colourful domes of Saint Basil's on Moscow's Red Square to Saint Petersburg's Hermitage Museum and imperial palaces. Unified e-Visa processing for Indians.",
  bgImage:
    "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Saint Basil Cathedral, Red Square, Moscow",
    },
    {
      src: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=800&auto=format&fit=crop",
      location: "Hermitage Museum & Saint Petersburg Canals",
    },
    {
      src: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?q=80&w=800&auto=format&fit=crop",
      location: "Moscow Kremlin & Riverfront",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Lake Baikal Ice & Mountains, Russia",
    },
  ],
  cardTitle: "Russia Unified Electronic Visa",
  specificChecklist: [
    "Official electronic-visa.kdmid.ru Filing",
    "ICAO Compliant Photo Verification",
    "No Invitation Voucher Required",
    "Mandatory Travel Medical Insurance Cover",
    "Official Barcoded eVisa PDF",
  ],
  portalStepDetail:
    "The Russian Unified Electronic Visa is valid for 60 days from issuance and permits a stay of up to 16 days across the Russian Federation without an invitation voucher.",
});

// 9. Sri Lanka
export const sriLankaDestinationData = buildEvisaDestination({
  country: "Sri Lanka",
  countryCode: "LK",
  slug: "sri-lanka",
  price: "Rs. 2,800/-",
  processingTime: "24–48 Hours",
  stayDuration: "Up to 30 Days",
  entryType: "Double Entry",
  officialPortal: "Department of Immigration and Emigration Sri Lanka",
  officialSources: [
    {
      title: "Department of Immigration & Emigration Sri Lanka — e-Visa",
      url: "https://www.eta.gov.lk/",
      authority: "Government of Sri Lanka",
    },
  ],
  titleLines: ["SRI LANKA"],
  supportingText:
    "From Sigiriya's ancient Lion Rock Fortress and Ella's picturesque Nine Arch Bridge to Galle Fort and Mirissa's whale-watching coast. Fast e-Visa clearance.",
  bgImage:
    "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=800&auto=format&fit=crop",
      location: "Sigiriya Lion Rock Fortress, Sri Lanka",
    },
    {
      src: "https://images.unsplash.com/photo-1588598198321-9735fd52455b?q=80&w=800&auto=format&fit=crop",
      location: "Nine Arch Bridge, Ella, Sri Lanka",
    },
    {
      src: "https://images.unsplash.com/photo-1578895210405-907db486c111?q=80&w=800&auto=format&fit=crop",
      location: "Galle Dutch Fort & Lighthouse, Sri Lanka",
    },
    {
      src: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?q=80&w=800&auto=format&fit=crop",
      location: "Mirissa Coconut Tree Hill & Beach",
    },
  ],
  cardTitle: "Sri Lanka Tourist Electronic Authorization",
  specificChecklist: [
    "24-Hour Express Digital Issuance",
    "Passport Front & Back Page Audit",
    "Return Air Ticket & Stay Verification",
    "Double Entry Tourist Privilege",
    "Approval Notice Sent to WhatsApp & Email",
  ],
  portalStepDetail:
    "Submitted directly through the Department of Immigration & Emigration Sri Lanka online portal.",
  visaOnArrival: true,
  visaOnArrivalBadge: "VISA ON ARRIVAL",
});

// 10. Egypt
export const egyptDestinationData = buildEvisaDestination({
  country: "Egypt",
  countryCode: "EG",
  slug: "egypt",
  price: "Rs. 3,000/-",
  processingTime: "5–7 Business Days",
  stayDuration: "Up to 30 Days",
  entryType: "Single / Multiple",
  officialPortal: "Egypt e-Visa Portal",
  officialSources: [
    {
      title: "Ministry of Interior Egypt — Official e-Visa Portal",
      url: "https://visa2egypt.gov.eg/",
      authority: "Government of Egypt",
    },
  ],
  titleLines: ["EGYPT"],
  supportingText:
    "Behold the Great Pyramids of Giza, cruise the timeless Nile River, explore Karnak Temple in Luxor, and dive the Red Sea in Sharm El Sheikh. Official Egypt e-Visa advisory.",
  bgImage:
    "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=800&auto=format&fit=crop",
      location: "Great Pyramids of Giza & Sphinx, Egypt",
    },
    {
      src: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=800&auto=format&fit=crop",
      location: "Karnak Temple & Luxor Nile, Egypt",
    },
    {
      src: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?q=80&w=800&auto=format&fit=crop",
      location: "Abu Simbel Sun Temples, Egypt",
    },
    {
      src: "https://images.unsplash.com/photo-1512753360435-329c4535a9a7?q=80&w=800&auto=format&fit=crop",
      location: "Red Sea Coast, Sharm El Sheikh, Egypt",
    },
  ],
  cardTitle: "Egypt Tourist e-Visa",
  specificChecklist: [
    "visa2egypt.gov.eg Portal Lodgement",
    "Passport Bio Page Scan Audit",
    "Hotel & Egypt Itinerary Audit",
    "Zero Consular Visit or Embassy Queuing",
    "eVisa Sent to WhatsApp & Email",
  ],
  portalStepDetail:
    "Submitted through the Ministry of Interior's official e-Visa portal (visa2egypt.gov.eg) at least 7 days before departure.",
});

// 11. Kenya
export const kenyaDestinationData = buildEvisaDestination({
  country: "Kenya",
  countryCode: "KE",
  slug: "kenya",
  price: "Rs. 4,968/-",
  processingTime: "3–5 Days",
  stayDuration: "Up to 90 Days",
  entryType: "Electronic Travel Authorisation (eTA)",
  officialPortal: "Kenya Electronic Travel Authorisation (eTA)",
  officialSources: [
    {
      title: "Government of Kenya — Official Electronic Travel Authorisation",
      url: "https://www.etakenya.go.ke/",
      authority: "Department of Immigration Services Kenya",
    },
  ],
  titleLines: ["KENYA"],
  supportingText:
    "Witness the Great Wildebeest Migration in Maasai Mara, gaze at Mount Kilimanjaro from Amboseli, and relax on Diani's pristine Indian Ocean beaches. Seamless Kenya eTA filing.",
  bgImage:
    "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop",
      location: "Maasai Mara Safari & Wildlife, Kenya",
    },
    {
      src: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?q=80&w=800&auto=format&fit=crop",
      location: "Mount Kilimanjaro & Amboseli, Kenya",
    },
    {
      src: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800&auto=format&fit=crop",
      location: "Nairobi National Park & Skyline",
    },
    {
      src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
      location: "Diani Beach & Indian Ocean, Kenya",
    },
  ],
  cardTitle: "Kenya Electronic Travel Authorisation (eTA)",
  specificChecklist: [
    "Official etakenya.go.ke System Submission",
    "Digital Photo & Passport Clarity Check",
    "Flight & Safari Lodge Vouchers",
    "Zero Embassy Visits",
    "Official Kenya eTA QR Code PDF Delivery",
  ],
  portalStepDetail:
    "Kenya replaced traditional visas with an all-digital Electronic Travel Authorisation (eTA) via etakenya.go.ke.",
});

// 12. Oman
export const omanDestinationData = buildEvisaDestination({
  country: "Oman",
  countryCode: "OM",
  slug: "oman",
  price: "Rs. 3,450/-",
  processingTime: "24–72 Hours",
  stayDuration: "10–30 Days",
  entryType: "Single Entry",
  officialPortal: "Royal Oman Police e-Visa Portal",
  officialSources: [
    {
      title: "Royal Oman Police — Official e-Visa Portal",
      url: "https://evisa.rop.gov.om/",
      authority: "Directorate General of Passports & Civil Status Oman",
    },
  ],
  titleLines: ["OMAN"],
  supportingText:
    "Discover Muscat's Sultan Qaboos Grand Mosque, swim in emerald pools at Wadi Shab, explore ancient forts, and camp under the stars in Wahiba Sands. Official Oman e-Visa support.",
  bgImage:
    "https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=800&auto=format&fit=crop",
      location: "Sultan Qaboos Grand Mosque, Muscat",
    },
    {
      src: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=800&auto=format&fit=crop",
      location: "Mutrah Corniche & Port, Muscat, Oman",
    },
    {
      src: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=800&auto=format&fit=crop",
      location: "Wahiba Sands Desert Dunes, Oman",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Wadi Shab Turquoise Pools, Oman",
    },
  ],
  cardTitle: "Sultanate of Oman Tourist e-Visa",
  specificChecklist: [
    "Royal Oman Police Portal Lodgement",
    "Passport & Photo Validation",
    "Hotel Booking Confirmation",
    "Fast 24-72 Hour Electronic Clearance",
    "e-Visa PDF Delivered with Official Barcode",
  ],
  portalStepDetail:
    "Submitted directly through the Royal Oman Police electronic visa system (evisa.rop.gov.om).",
});

// 13. Kazakhstan
export const kazakhstanDestinationData = buildEvisaDestination({
  country: "Kazakhstan",
  countryCode: "KZ",
  slug: "kazakhstan",
  price: "Rs. 5,500/-",
  processingTime: "5–7 Days",
  stayDuration: "Up to 14 Days (Visa-Free) / 30 Days (eVisa)",
  entryType: "Single Entry",
  officialPortal: "Visa-Migration Portal of the Republic of Kazakhstan",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Republic of Kazakhstan — Entry Regulations",
      url: "https://www.vmp.gov.kz/",
      authority: "Ministry of Internal Affairs Kazakhstan",
    },
  ],
  titleLines: ["KAZAKHSTAN"],
  supportingText:
    "From the dramatic cliffs of Charyn Canyon and turquoise Big Almaty Lake to Astana's futuristic skyline and the sunken forest of Lake Kaindy. Complete Kazakhstan visa support.",
  bgImage:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Charyn Canyon Grand Vista, Kazakhstan",
    },
    {
      src: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop",
      location: "Almaty Big Lake & Tien Shan Mountains",
    },
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Astana Baiterek Tower & Modern Skyline",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Kaindy Sunken Forest Lake, Kazakhstan",
    },
  ],
  cardTitle: "Kazakhstan Tourist Electronic Visa",
  specificChecklist: [
    "14-Day Visa-Free Policy Guidance",
    "30-Day eVisa on vmp.gov.kz",
    "Flight & Hotel Booking Audit",
    "Zero Embassy Physical Attendance",
    "Fast Digital Issuance",
  ],
  portalStepDetail:
    "Indian citizens enjoy a 14-day visa-free regime for tourism, with extended stays accommodated via the official Visa-Migration portal.",
  visaOnArrival: true,
  visaOnArrivalBadge: "14-DAY VISA FREE ON LANDING",
});

// 14. Uzbekistan
export const uzbekistanDestinationData = buildEvisaDestination({
  country: "Uzbekistan",
  countryCode: "UZ",
  slug: "uzbekistan",
  price: "Rs. 4,992/-",
  processingTime: "3 Working Days",
  stayDuration: "Up to 30 Days",
  entryType: "Single / Multiple",
  officialPortal: "Official e-Visa Portal of the Republic of Uzbekistan",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Uzbekistan — Official e-Visa",
      url: "https://e-visa.gov.uz/",
      authority: "Government of Uzbekistan",
    },
  ],
  titleLines: ["UZBEKISTAN"],
  supportingText:
    "Follow the Silk Road through Samarkand's stunning blue-tiled Registan, the minarets of historic Bukhara, and the mud-brick citadel of Khiva. Fast Uzbekistan e-Visa filing.",
  bgImage:
    "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=800&auto=format&fit=crop",
      location: "Registan Square & Madrasahs, Samarkand",
    },
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Bukhara Kalyan Minaret & Old City",
    },
    {
      src: "https://images.unsplash.com/photo-1578895210405-907db486c111?q=80&w=800&auto=format&fit=crop",
      location: "Khiva Itchan Kala Fortress, Uzbekistan",
    },
    {
      src: "https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=800&auto=format&fit=crop",
      location: "Shah-i-Zinda Blue Tile Mausoleum",
    },
  ],
  cardTitle: "Uzbekistan Silk Road Tourist e-Visa",
  specificChecklist: [
    "Official e-visa.gov.uz System Submission",
    "Digital Photo Spec Verification (300 DPI)",
    "Passport Bio Scan Formatting",
    "Guaranteed 3-Day Government Turnaround",
    "Official e-Visa PDF Delivered with QR Code",
  ],
  portalStepDetail:
    "Submitted directly through the official e-visa portal of Uzbekistan (e-visa.gov.uz).",
});

// 15. Morocco
export const moroccoDestinationData = buildEvisaDestination({
  country: "Morocco",
  countryCode: "MA",
  slug: "morocco",
  price: "Rs. 11,262/-",
  processingTime: "3–5 Business Days",
  stayDuration: "Up to 30 Days",
  entryType: "Single Entry",
  officialPortal: "Access Maroc (acces-maroc.ma)",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Morocco — Access Maroc e-Visa",
      url: "https://www.acces-maroc.ma/",
      authority: "Kingdom of Morocco Ministry of Foreign Affairs",
    },
  ],
  titleLines: ["MOROCCO"],
  supportingText:
    "From the blue-washed alleyways of Chefchaouen and bustling souks of Marrakech to the sand dunes of the Sahara and ancient Ait Benhaddou. Seamless Morocco e-Visa service.",
  bgImage:
    "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop",
      location: "Chefchaouen Blue Pearl Medina, Morocco",
    },
    {
      src: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800&auto=format&fit=crop",
      location: "Marrakech Jemaa el-Fnaa & Koutoubia",
    },
    {
      src: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=800&auto=format&fit=crop",
      location: "Ait Benhaddou Clay Kasbah, Morocco",
    },
    {
      src: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=800&auto=format&fit=crop",
      location: "Sahara Desert Merzouga Dunes, Morocco",
    },
  ],
  cardTitle: "Kingdom of Morocco Tourist e-Visa",
  specificChecklist: [
    "Official Access Maroc Portal Submission",
    "US/UK/Schengen Visa Audit",
    "Zero Physical Passport Submission",
    "Fast 3-5 Day Government Clearance",
    "eVisa Sent to WhatsApp & Email",
  ],
  portalStepDetail: "Submitted through Morocco's official electronic visa portal (acces-maroc.ma).",
});

// 16. Cambodia
export const cambodiaDestinationData = buildEvisaDestination({
  country: "Cambodia",
  countryCode: "KH",
  slug: "cambodia",
  price: "Rs. 3,108/-",
  processingTime: "3 Working Days",
  stayDuration: "Up to 30 Days",
  entryType: "Single Entry",
  officialPortal: "Ministry of Foreign Affairs & International Cooperation Cambodia",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Cambodia — Official e-Visa",
      url: "https://www.evisa.gov.kh/",
      authority: "Government of Cambodia",
    },
  ],
  titleLines: ["CAMBODIA"],
  supportingText:
    "Witness the unforgettable sunrise over Angkor Wat, the mysterious smiling stone faces of Bayon, and the jungle-embraced temple ruins of Ta Prohm. Fast Cambodia e-Visa service.",
  bgImage:
    "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=800&auto=format&fit=crop",
      location: "Angkor Wat Sunrise & Reflection Pool",
    },
    {
      src: "https://images.unsplash.com/photo-1541849546-216549ae216d?q=80&w=800&auto=format&fit=crop",
      location: "Bayon Temple Stone Faces, Angkor",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Ta Prohm Jungle Tree Temple, Cambodia",
    },
    {
      src: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=800&auto=format&fit=crop",
      location: "Phnom Penh Royal Palace & Mekong",
    },
  ],
  cardTitle: "Cambodia Tourist e-Visa (Type T)",
  specificChecklist: [
    "evisa.gov.kh Portal Submission",
    "Digital Photo & Passport Scan Formatting",
    "Zero Embassy Visits or Passport Hold",
    "Official QR-Coded eVisa in 3 Days",
    "Direct PDF Delivery to WhatsApp & Email",
  ],
  portalStepDetail: "Submitted directly through Cambodia's official e-Visa portal (evisa.gov.kh).",
  visaOnArrival: true,
  visaOnArrivalBadge: "VISA ON ARRIVAL",
});

// 17. Armenia
export const armeniaDestinationData = buildEvisaDestination({
  country: "Armenia",
  countryCode: "AM",
  slug: "armenia",
  price: "Rs. 2,500/-",
  processingTime: "3 Working Days",
  stayDuration: "Up to 21 / 120 Days",
  entryType: "Single Entry",
  officialPortal: "E-Visa Republic of Armenia",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Republic of Armenia — e-Visa Portal",
      url: "https://evisa.mfa.am/",
      authority: "MFA Armenia",
    },
  ],
  titleLines: ["ARMENIA"],
  supportingText:
    "From dramatic Khor Virap Monastery with Mount Ararat backdrop and Yerevan's pink tufa architecture to high-altitude Lake Sevan and Garni Temple. Fast Armenia e-Visa advisory.",
  bgImage:
    "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=800&auto=format&fit=crop",
      location: "Khor Virap Monastery & Mount Ararat",
    },
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Yerevan Republic Square & Cascade",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Lake Sevan Turquoise Shore, Armenia",
    },
    {
      src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800&auto=format&fit=crop",
      location: "Garni Greco-Roman Temple, Armenia",
    },
  ],
  cardTitle: "Armenia Tourist Electronic Visa",
  specificChecklist: [
    "Official evisa.mfa.am Government Lodgement",
    "Digital Passport & Photo Formatting",
    "Hotel & Flight Booking Verification",
    "Zero Embassy Visits",
    "Approved e-Visa PDF Delivered in 3 Days",
  ],
  portalStepDetail:
    "Submitted directly through the Republic of Armenia Ministry of Foreign Affairs electronic system (evisa.mfa.am).",
});

// 18. Hong Kong
export const hongKongDestinationData = buildEvisaDestination({
  country: "Hong Kong",
  countryCode: "HK",
  slug: "hong-kong",
  price: "Rs. 1,100/-",
  processingTime: "Instant / 24 Hours",
  stayDuration: "Up to 14 Days",
  entryType: "Multiple Entry (Pre-Arrival Registration)",
  officialPortal: "GovHK Pre-Arrival Registration (PAR)",
  officialSources: [
    {
      title: "Immigration Department Hong Kong — Pre-arrival Registration for Indian Nationals",
      url: "https://www.immd.gov.hk/eng/services/visas/pre-arrival_registration_for_indian_nationals.html",
      authority: "Government of Hong Kong Special Administrative Region",
    },
  ],
  titleLines: ["HONG KONG"],
  supportingText:
    "Experience the glittering Victoria Harbour skyline from the Star Ferry, take the historic Peak Tram, visit the Big Buddha on Lantau Island, and explore vibrant street markets.",
  bgImage:
    "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=800&auto=format&fit=crop",
      location: "Victoria Harbour Skyline & Star Ferry",
    },
    {
      src: "https://images.unsplash.com/photo-1534430480872-3498386e7856?q=80&w=800&auto=format&fit=crop",
      location: "Victoria Peak & City Neon Lights",
    },
    {
      src: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=800&auto=format&fit=crop",
      location: "Tian Tan Big Buddha, Lantau Island",
    },
    {
      src: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
      location: "Mong Kok Neon Streets & Markets",
    },
  ],
  cardTitle: "Hong Kong Pre-Arrival Registration (PAR)",
  specificChecklist: [
    "Instant PAR Registration for Indians",
    "Passport & Flight Plan Audit",
    "Zero Embassy Visits or Biometrics",
    "6-Month Multi-Entry Validity",
    "Official PAR Slip Sent Instantly",
  ],
  portalStepDetail:
    "Indian nationals must complete an online Pre-Arrival Registration (PAR) via GovHK before boarding flights to Hong Kong.",
});

// 19. Bahrain
export const bahrainDestinationData = buildEvisaDestination({
  country: "Bahrain",
  countryCode: "BH",
  slug: "bahrain",
  price: "Rs. 5,500/-",
  processingTime: "3–5 Working Days",
  stayDuration: "14–30 Days",
  entryType: "Single / Multiple",
  officialPortal: "Kingdom of Bahrain eVisa System",
  officialSources: [
    {
      title: "Ministry of Interior Bahrain — Nationality, Passports and Residence Affairs",
      url: "https://www.evisa.gov.bh/",
      authority: "NPRA Bahrain",
    },
  ],
  titleLines: ["BAHRAIN"],
  supportingText:
    "From the modern Bahrain World Trade Center and Al Fateh Grand Mosque to ancient Portuguese forts and the Formula 1 Bahrain International Circuit. Official Bahrain e-Visa service.",
  bgImage:
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop",
      location: "Bahrain World Trade Center, Manama",
    },
    {
      src: "https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=800&auto=format&fit=crop",
      location: "Al Fateh Grand Mosque, Manama, Bahrain",
    },
    {
      src: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=800&auto=format&fit=crop",
      location: "Qalat al-Bahrain Portuguese Fort",
    },
    {
      src: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=800&auto=format&fit=crop",
      location: "Bahrain Financial Harbour Waterfront",
    },
  ],
  cardTitle: "Kingdom of Bahrain Tourist e-Visa",
  specificChecklist: [
    "evisa.gov.bh Portal Lodgement",
    "Digital Passport & Bank Audit",
    "Flight & Hotel Vouchers Check",
    "Zero Consular Visits",
    "Approved Electronic Visa PDF Delivered",
  ],
  portalStepDetail:
    "Submitted directly through the official electronic visa portal of the Kingdom of Bahrain (evisa.gov.bh).",
});

// 20. Qatar
export const qatarDestinationData = buildEvisaDestination({
  country: "Qatar",
  countryCode: "QA",
  slug: "qatar",
  price: "Rs. 3,500/-",
  processingTime: "24–48 Hours",
  stayDuration: "Up to 30 Days",
  entryType: "Single / Multiple (Hayya Portal)",
  officialPortal: "Hayya with Me / Ministry of Interior Qatar",
  officialSources: [
    {
      title: "State of Qatar — Official Hayya Portal",
      url: "https://hayya.qa/",
      authority: "Government of the State of Qatar",
    },
  ],
  titleLines: ["QATAR"],
  supportingText:
    "Admire the Doha Corniche skyline, explore the world-renowned Museum of Islamic Art, wander through vibrant Souq Waqif, and cruise the waters of The Pearl-Qatar.",
  bgImage:
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop",
      location: "Doha Corniche & Modern City Skyline",
    },
    {
      src: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=800&auto=format&fit=crop",
      location: "Museum of Islamic Art & Bay, Doha",
    },
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Souq Waqif Heritage Alleys, Qatar",
    },
    {
      src: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=800&auto=format&fit=crop",
      location: "The Pearl-Qatar Island Marina, Doha",
    },
  ],
  cardTitle: "State of Qatar Tourist e-Visa / Hayya Entry",
  specificChecklist: [
    "Official Hayya Portal Entry Registration",
    "Discover Qatar Hotel Booking Check",
    "Fast 24-48 Hour Electronic Issuance",
    "Zero Embassy Physical Visits",
    "Official Hayya Entry Permit PDF",
  ],
  portalStepDetail:
    "Submitted through the official Hayya Portal (hayya.qa). Note: Mandatory hotel booking via Discover Qatar and approved travel health insurance are required for entry.",
  visaOnArrival: true,
  visaOnArrivalBadge: "VISA ON ARRIVAL",
});

// 21. Kuwait
export const kuwaitDestinationData = buildEvisaDestination({
  country: "Kuwait",
  countryCode: "KW",
  slug: "kuwait",
  price: "Rs. 3,500/-",
  processingTime: "24–72 Hours",
  stayDuration: "Up to 30 Days",
  entryType: "Single Entry",
  officialPortal: "Kuwait Ministry of Interior eVisa Portal",
  officialSources: [
    {
      title: "Ministry of Interior State of Kuwait — Electronic Visa",
      url: "https://evisa.moi.gov.kw/",
      authority: "General Department of Residency Kuwait",
    },
  ],
  titleLines: ["KUWAIT"],
  supportingText:
    "From the iconic sphere towers overlooking the Arabian Gulf and the Grand Mosque to the heritage stalls of Souk Al-Mubarakiya. Official Kuwait tourist e-Visa advisory.",
  bgImage:
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop",
      location: "Kuwait Towers & Arabian Gulf Coast",
    },
    {
      src: "https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=800&auto=format&fit=crop",
      location: "Grand Mosque of Kuwait, Kuwait City",
    },
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Souk Al-Mubarakiya Heritage Bazaar",
    },
    {
      src: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=800&auto=format&fit=crop",
      location: "Kuwait Marina & Al Shaheed Park",
    },
  ],
  cardTitle: "State of Kuwait Tourist e-Visa",
  specificChecklist: [
    "evisa.moi.gov.kw Portal Lodgement",
    "Digital Passport & Document Audit",
    "Flight & Hotel Booking Audit",
    "Zero Embassy Physical Visits",
    "Official eVisa PDF Issued Directly",
  ],
  portalStepDetail:
    "Submitted through the Ministry of Interior Kuwait e-Visa system (evisa.moi.gov.kw).",
});

// 22. Saudi Arabia
export const saudiArabiaDestinationData = buildEvisaDestination({
  country: "Saudi Arabia",
  countryCode: "SA",
  slug: "saudi-arabia",
  price: "Rs. 22,000/-",
  processingTime: "24–48 Hours",
  stayDuration: "Up to 90 Days",
  entryType: "Multiple Entry (1 Year)",
  officialPortal: "KSA Visa / MOFA / Visit Saudi",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Saudi Arabia — KSA Visa",
      url: "https://ksavisa.sa/",
      authority: "Kingdom of Saudi Arabia MOFA",
    },
  ],
  titleLines: ["SAUDI", "ARABIA"],
  supportingText:
    "From Riyadh's gleaming Kingdom Centre and the ancient rock tombs of AlUla Hegra to Jeddah's UNESCO-listed Al-Balad coral houses and Umrah pilgrimage journeys.",
  bgImage:
    "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?q=80&w=800&auto=format&fit=crop",
      location: "Kingdom Centre Tower, Riyadh Skyline",
    },
    {
      src: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=800&auto=format&fit=crop",
      location: "AlUla Hegra Ancient Nabataean Tombs",
    },
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Jeddah Historic Al-Balad Coral Houses",
    },
    {
      src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop",
      location: "Red Sea Coastline & Corniche, Jeddah",
    },
  ],
  cardTitle: "Saudi Arabia Tourist & Umrah e-Visa",
  specificChecklist: [
    "ksavisa.sa Sovereign Lodgement",
    "1-Year Multiple Entry Validity",
    "Includes Government Health Cover",
    "Permits Tourism & Performing Umrah",
    "Barcoded eVisa in 24-48 Hours",
  ],
  portalStepDetail:
    "Submitted directly through the unified KSA Visa platform (ksavisa.sa). Grants multiple entries across 1 full year with integrated government health insurance.",
});

// 23. Jordan
export const jordanDestinationData = buildEvisaDestination({
  country: "Jordan",
  countryCode: "JO",
  slug: "jordan",
  price: "Rs. 6,500/-",
  processingTime: "48–72 Hours",
  stayDuration: "Up to 30 Days",
  entryType: "Single / Multiple",
  officialPortal: "Ministry of Interior Jordan e-Services",
  officialSources: [
    {
      title: "Ministry of Interior Jordan — Visa e-Services",
      url: "https://eservices.moi.gov.jo/",
      authority: "The Hashemite Kingdom of Jordan MOI",
    },
  ],
  titleLines: ["JORDAN"],
  supportingText:
    "From the rose-red stone city of Petra and Martian red sand dunes of Wadi Rum to the floating salt waters of the Dead Sea and Roman ruins of Amman.",
  bgImage:
    "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=800&auto=format&fit=crop",
      location: "Wadi Rum Martian Red Sand Valley",
    },
    {
      src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800&auto=format&fit=crop",
      location: "Amman Roman Theatre & Citadel, Jordan",
    },
    {
      src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
      location: "Dead Sea Salt Formations & Panorama",
    },
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Jordan Valley & Historic Landscapes",
    },
  ],
  cardTitle: "Hashemite Kingdom of Jordan e-Visa",
  specificChecklist: [
    "Jordan MOI Online Lodgement",
    "Jordan Pass Entry Coordination",
    "Zero Embassy Physical Attendance",
    "Fast 48-72 Hour Processing",
    "Approved QR-Coded eVisa PDF",
  ],
  portalStepDetail:
    "Submitted through the Ministry of Interior's electronic services platform (eservices.moi.gov.jo).",
  visaOnArrival: true,
  visaOnArrivalBadge: "VISA ON ARRIVAL",
});

// 24. Kyrgyzstan
export const kyrgyzstanDestinationData = buildEvisaDestination({
  country: "Kyrgyzstan",
  countryCode: "KG",
  slug: "kyrgyzstan",
  price: "Rs. 4,500/-",
  processingTime: "3–5 Working Days",
  stayDuration: "Up to 30 / 60 Days",
  entryType: "Single / Multiple",
  officialPortal: "Electronic Visa of the Kyrgyz Republic",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Kyrgyz Republic — e-Visa",
      url: "https://evisa.e-gov.kg/",
      authority: "Government of the Kyrgyz Republic",
    },
  ],
  titleLines: ["KYRGYZSTAN"],
  supportingText:
    "From high-altitude alpine Lake Issyk-Kul and dramatic Ala Archa National Park canyons to traditional nomadic yurt camps under the snow-capped Tian Shan mountains.",
  bgImage:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Issyk-Kul Alpine Lake & Mountain Peaks",
    },
    {
      src: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop",
      location: "Ala Archa National Park Canyons",
    },
    {
      src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop",
      location: "Song-Kul Nomadic Yurt Pastures",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Tian Shan Snow Mountains, Kyrgyzstan",
    },
  ],
  cardTitle: "Kyrgyz Republic Tourist Electronic Visa",
  specificChecklist: [
    "Official evisa.e-gov.kg Government Filing",
    "Digital Photo & Passport Spec Audit",
    "Hotel Booking & Flight Reservation Proof",
    "Zero Embassy Visits",
    "Official QR-Coded e-Visa PDF Delivery",
  ],
  portalStepDetail:
    "Submitted directly through the official electronic visa portal of the Kyrgyz Republic (evisa.e-gov.kg).",
});

// 25. Tajikistan
export const tajikistanDestinationData = buildEvisaDestination({
  country: "Tajikistan",
  countryCode: "TJ",
  slug: "tajikistan",
  price: "Rs. 4,500/-",
  processingTime: "3 Working Days",
  stayDuration: "Up to 60 Days",
  entryType: "Single / Multiple",
  officialPortal: "Tajikistan Electronic Visa Portal",
  officialSources: [
    {
      title: "Ministry of Foreign Affairs Republic of Tajikistan — Electronic Visa",
      url: "https://www.evisa.tj/",
      authority: "MFA Tajikistan",
    },
  ],
  titleLines: ["TAJIKISTAN"],
  supportingText:
    "Travel the legendary Pamir Highway across the 'Roof of the World', hike around turquoise Lake Iskanderkul, and marvel at the glacial peaks of the Fann Mountains.",
  bgImage:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop",
  carouselImages: [
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      location: "Pamir Highway & Roof of the World",
    },
    {
      src: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop",
      location: "Iskanderkul Turquoise Alpine Lake",
    },
    {
      src: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800&auto=format&fit=crop",
      location: "Fann Mountains Glacial Peaks, Tajikistan",
    },
    {
      src: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=800&auto=format&fit=crop",
      location: "Dushanbe Somoni Monument & Palace",
    },
  ],
  cardTitle: "Republic of Tajikistan Tourist e-Visa",
  specificChecklist: [
    "Official evisa.tj System Lodgement",
    "GBAO Pamir Permit Included",
    "Digital Photo & Passport Clarity Check",
    "Fast 3-Day Turnaround",
    "Official Electronic Visa PDF with Barcode",
  ],
  portalStepDetail:
    "Submitted directly through Tajikistan's official electronic visa system (evisa.tj) with optional GBAO permit for traveling the Pamir Highway.",
});

export const allEvisaDestinations = [
  dubaiDestinationData,
  singaporeDestinationData,
  malaysiaDestinationData,
  thailandDestinationData,
  indonesiaDestinationData,
  azerbaijanDestinationData,
  georgiaDestinationData,
  russiaDestinationData,
  sriLankaDestinationData,
  egyptDestinationData,
  kenyaDestinationData,
  omanDestinationData,
  kazakhstanDestinationData,
  uzbekistanDestinationData,
  moroccoDestinationData,
  cambodiaDestinationData,
  armeniaDestinationData,
  hongKongDestinationData,
  bahrainDestinationData,
  qatarDestinationData,
  kuwaitDestinationData,
  saudiArabiaDestinationData,
  jordanDestinationData,
  kyrgyzstanDestinationData,
  tajikistanDestinationData,
];
