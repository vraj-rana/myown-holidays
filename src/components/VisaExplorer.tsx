import { useState, useMemo, useEffect, useRef } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Search,
  Compass,
  Clock,
  SlidersHorizontal,
  ArrowUpRight,
  Globe2,
  ChevronDown,
  ChevronRight,
  X,
  RotateCcw,
} from "lucide-react";
import {
  VISAS,
  Visa,
  getIndianVisaDetails,
  VisaEligibility,
  getVisaDocumentCategory,
  getVisaDeliveryTimeCategory,
  getPassportEligibility,
} from "@/data/visas";
import { openWhatsAppChat } from "@/utils/whatsapp";

const VISA_TYPES = ["All", "Schengen", "Sticker", "E-Visa"];

const PASSPORTS = [
  { code: "India", label: "🇮🇳 Indian Passport" },
  { code: "US", label: "🇺🇸 US Passport" },
  { code: "UK", label: "🇬🇧 UK Passport" },
  { code: "Canada", label: "🇨🇦 Canadian Passport" },
  { code: "Singapore", label: "🇸🇬 Singaporean Passport" },
];

// Helper to parse price string to number for sorting
const parsePrice = (priceStr: string): number => {
  const match = priceStr.match(/[\d,]+/);
  if (!match) return 0;
  return parseInt(match[0].replace(/,/g, ""), 10);
};

// Helper to parse processing time to days for sorting
const parseProcessingTime = (timeStr: string): number => {
  const lower = timeStr.toLowerCase();
  if (lower.includes("hour")) return 1;
  if (lower.includes("day")) {
    const match = lower.match(/\d+/);
    return match ? parseInt(match[0], 10) : 5;
  }
  if (lower.includes("week")) {
    const match = lower.match(/\d+/);
    return match ? parseInt(match[0], 10) * 7 : 21;
  }
  return 30;
};

const DESTINATION_SLUG_MAP: Record<string, string> = {
  // Batch 1: Sticker Visa
  USA: "usa",
  "United Kingdom": "uk",
  Canada: "canada",
  Australia: "australia",
  China: "china",
  Japan: "japan",
  Turkey: "turkey",
  Brazil: "brazil",
  Philippines: "philippines",
  Vietnam: "vietnam",
  Bangladesh: "bangladesh",
  Cyprus: "cyprus",
  Ireland: "ireland",
  Taiwan: "taiwan",

  // Batch 2: Schengen
  "Europe (Schengen)": "europe",
  Switzerland: "switzerland",
  France: "france",
  Germany: "germany",
  Italy: "italy",
  Netherlands: "netherlands",
  Portugal: "portugal",
  Poland: "poland",
  Austria: "austria",
  Spain: "spain",
  Hungary: "hungary",
  Belgium: "belgium",
  Bulgaria: "bulgaria",
  Croatia: "croatia",
  Denmark: "denmark",
  Greece: "greece",
  Estonia: "estonia",
  Finland: "finland",
  Latvia: "latvia",
  Luxembourg: "luxembourg",
  Malta: "malta",
  Romania: "romania",
  Sweden: "sweden",
  Norway: "norway",
  Iceland: "iceland",
  Liechtenstein: "liechtenstein",
  "Czech Republic": "czech-republic",
  Lithuania: "lithuania",

  // Batch 3: e-Visa
  Dubai: "dubai",
  "Dubai (UAE)": "dubai",
  Singapore: "singapore",
  Malaysia: "malaysia",
  Thailand: "thailand",
  Indonesia: "indonesia",
  Azerbaijan: "azerbaijan",
  Georgia: "georgia",
  Russia: "russia",
  "Sri Lanka": "sri-lanka",
  Egypt: "egypt",
  Kenya: "kenya",
  Oman: "oman",
  Kazakhstan: "kazakhstan",
  Uzbekistan: "uzbekistan",
  Morocco: "morocco",
  Cambodia: "cambodia",
  Armenia: "armenia",
  "Hong Kong": "hong-kong",
  Bahrain: "bahrain",
  Qatar: "qatar",
  Kuwait: "kuwait",
  "Saudi Arabia": "saudi-arabia",
  Jordan: "jordan",
  Kyrgyzstan: "kyrgyzstan",
  Tajikistan: "tajikistan",

  // Batch 4: Final 4 Destinations
  "New Zealand": "new-zealand",
  "South Africa": "south-africa",
  "South Korea": "south-korea",
  Colombia: "colombia",
};

const COUNTRY_FLAGS: Record<string, string> = {
  USA: "🇺🇸",
  Canada: "🇨🇦",
  "United Kingdom": "🇬🇧",
  "Europe (Schengen)": "🇪🇺",
  "New Zealand": "🇳🇿",
  Australia: "🇦🇺",
  Dubai: "🇦🇪",
  "Dubai (UAE)": "🇦🇪",
  Malaysia: "🇲🇾",
  Singapore: "🇸🇬",
  "South Africa": "🇿🇦",
  "Sri Lanka": "🇱🇰",
  Thailand: "🇹🇭",
  China: "🇨🇳",
  Indonesia: "🇮🇩",
  Japan: "🇯🇵",
  Russia: "🇷🇺",
  Turkey: "🇹🇷",
  Egypt: "🇪🇬",
  "Saudi Arabia": "🇸🇦",
  Brazil: "🇧🇷",
  Philippines: "🇵🇭",
  "South Korea": "🇰🇷",
  Oman: "🇴🇲",
  Vietnam: "🇻🇳",
  Switzerland: "🇨🇭",
  France: "🇫🇷",
  Germany: "🇩🇪",
  Italy: "🇮🇹",
  Netherlands: "🇳🇱",
  Portugal: "🇵🇹",
  Poland: "🇵🇱",
  Austria: "🇦🇹",
  Spain: "🇪🇸",
  Hungary: "🇭🇺",
  Belgium: "🇧🇪",
  Bulgaria: "🇧🇬",
  Croatia: "🇭🇷",
  Denmark: "🇩🇰",
  Greece: "🇬🇷",
  Estonia: "🇪🇪",
  Finland: "🇫🇮",
  Latvia: "🇱🇻",
  Luxembourg: "🇱🇺",
  Malta: "🇲🇹",
  Romania: "🇷🇴",
  Sweden: "🇸🇪",
  Norway: "🇳🇴",
  Iceland: "🇮🇸",
  Liechtenstein: "🇱🇮",
  "Czech Republic": "🇨🇿",
  Lithuania: "🇱🇹",
  Bangladesh: "🇧🇩",
  Cyprus: "🇨🇾",
  Ireland: "🇮🇪",
  Taiwan: "🇹🇼",
  Georgia: "🇬🇪",
  Azerbaijan: "🇦🇿",
  Qatar: "🇶🇦",
  Bahrain: "🇧🇭",
  Cambodia: "🇰🇭",
  Colombia: "🇨🇴",
  "Hong Kong": "🇭🇰",
  Kenya: "🇰🇪",
  Morocco: "🇲🇦",
  Uzbekistan: "🇺🇿",
  Kazakhstan: "🇰🇿",
  Armenia: "🇦🇲",
  Jordan: "🇯🇴",
  Kuwait: "🇰🇼",
  Kyrgyzstan: "🇰🇬",
  Tajikistan: "🇹🇯",
};

const getCardAmbientShadow = (name: string) => {
  const n = name.toLowerCase();
  if (n === "usa" || n.includes("united states")) {
    return "shadow-[0_20px_45px_-12px_rgba(30,58,138,0.45)] hover:shadow-[0_28px_55px_-10px_rgba(59,130,246,0.65)]";
  }
  if (n.includes("dubai") || n.includes("uae")) {
    return "shadow-[0_20px_45px_-12px_rgba(126,34,206,0.45)] hover:shadow-[0_28px_55px_-10px_rgba(168,85,247,0.7)]";
  }
  if (n.includes("indonesia") || n.includes("vietnam")) {
    return "shadow-[0_20px_45px_-12px_rgba(6,78,59,0.45)] hover:shadow-[0_28px_55px_-10px_rgba(16,185,129,0.65)]";
  }
  if (n.includes("turkey") || n.includes("japan") || n.includes("china")) {
    return "shadow-[0_20px_45px_-12px_rgba(153,27,27,0.4)] hover:shadow-[0_28px_55px_-10px_rgba(239,68,68,0.6)]";
  }
  if (
    n.includes("europe") ||
    n.includes("switzerland") ||
    n.includes("france") ||
    n.includes("uk") ||
    n.includes("germany")
  ) {
    return "shadow-[0_20px_45px_-12px_rgba(14,116,144,0.4)] hover:shadow-[0_28px_55px_-10px_rgba(6,182,212,0.6)]";
  }
  return "shadow-[0_20px_45px_-12px_rgba(15,23,42,0.45)] hover:shadow-[0_28px_55px_-10px_rgba(15,23,42,0.65)]";
};

const getCardGradient = (name: string) => {
  const n = name.toLowerCase();
  if (n === "usa" || n.includes("united states")) {
    return "from-[#081226]/95 via-[#0b1b36]/70 via-50% to-transparent";
  }
  if (n.includes("dubai") || n.includes("uae")) {
    return "from-[#1d0b30]/95 via-[#2b1047]/70 via-50% to-transparent";
  }
  if (n.includes("indonesia") || n.includes("vietnam")) {
    return "from-[#07241c]/95 via-[#0b382d]/70 via-50% to-transparent";
  }
  if (n.includes("turkey")) {
    return "from-[#111a2d]/95 via-[#18263f]/70 via-50% to-transparent";
  }
  return "from-slate-950/95 via-slate-950/70 via-50% to-transparent";
};

const TRENDING_NAMES = ["United Kingdom", "USA", "Dubai", "Vietnam", "Australia"];
const FAST_VISA_NAMES = ["Dubai", "Singapore", "Sri Lanka", "Malaysia", "Thailand"];
const SCHENGEN_NAMES = ["France", "Switzerland", "Germany", "Italy", "Spain"];

interface VisaCardItemProps {
  c: Visa;
  onApplySelect?: (visa: Visa) => void;
}

function VisaCardItem({ c, onApplySelect }: VisaCardItemProps) {
  const slug = DESTINATION_SLUG_MAP[c.name];
  const flag = COUNTRY_FLAGS[c.name];
  const ambientShadow = getCardAmbientShadow(c.name);

  const cardContent = (
    <>
      {/* Full-bleed destination background image */}
      <img
        src={c.img}
        alt={`${c.name} visa destination`}
        width={600}
        height={800}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Frosted glass blur effect on the lower side matching reference image */}
      <div
        className="absolute inset-x-0 bottom-0 h-[44%] pointer-events-none backdrop-blur-md bg-gradient-to-t from-black/45 via-black/15 to-transparent"
        style={{
          WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)",
          maskImage: "linear-gradient(to top, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Content Container - Bottom Aligned */}
      <div className="relative z-20 p-3 sm:p-4 w-full flex flex-col justify-end">
        {/* Destination Name + National Flag */}
        <div className="flex items-center gap-1.5 min-w-0">
          <h4 className="text-sm sm:text-base md:text-lg font-bold text-white tracking-tight drop-shadow-sm truncate">
            {c.name}
          </h4>
          {flag && (
            <span
              className="text-xs sm:text-sm leading-none select-none drop-shadow-sm shrink-0 px-1.5 py-0.5 rounded bg-white/15 text-white/95 font-mono font-semibold"
              role="img"
              aria-label={`${c.name} flag`}
            >
              {flag}
            </span>
          )}
        </div>

        {/* Subtitle Line with dot separated metrics */}
        <div className="mt-1 flex items-center justify-between gap-1 text-[0.66rem] sm:text-[0.74rem] text-white/90 font-medium drop-shadow-sm">
          <span className="truncate">{c.processing}</span>
          <span className="text-white/40 shrink-0">•</span>
          <span className="text-white font-bold shrink-0">{c.price}</span>
        </div>

        {/* Translucent Frosted Glass CTA Button */}
        <div className="mt-2 sm:mt-2.5 flex items-center justify-between px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl bg-black/25 group-hover:bg-black/40 backdrop-blur-sm border border-white/15 text-white shadow-inner transition-all duration-300">
          <span className="text-[0.68rem] sm:text-xs font-semibold tracking-wide">Explore Now</span>
          <ChevronRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-white/80 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </>
  );

  const cardClasses = `group relative isolate overflow-hidden rounded-2xl sm:rounded-[24px] w-full min-w-0 aspect-[3/4] sm:aspect-[3/4.2] transition-all duration-500 ease-out hover:-translate-y-2 active:scale-[0.98] cursor-pointer flex flex-col justify-end select-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${ambientShadow}`;

  return slug ? (
    <Link
      to="/visa/$country"
      params={{ country: slug }}
      aria-label={`View details and apply for ${c.name} visa`}
      className={cardClasses}
    >
      {cardContent}
    </Link>
  ) : (
    <article
      onClick={() => onApplySelect?.(c)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onApplySelect?.(c);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Request advisory for ${c.name} visa`}
      className={cardClasses}
    >
      {cardContent}
    </article>
  );
}

export function VisaExplorer() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedVisaType, setSelectedVisaType] = useState("All");
  const [selectedDoc, setSelectedDoc] = useState("Any Documents");
  const [selectedTime, setSelectedTime] = useState("Any Delivery Time");
  const [activeDropdown, setActiveDropdown] = useState<"type" | "doc" | "time" | null>(null);
  const [sortBy, setSortBy] = useState("default");
  const [isSticky, setIsSticky] = useState(false);
  const [passport, setPassport] = useState("India");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // Active filter count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedVisaType !== "All") count++;
    if (selectedDoc !== "Any Documents") count++;
    if (selectedTime !== "Any Delivery Time") count++;
    if (sortBy !== "default") count++;
    if (passport !== "India") count++;
    return count;
  }, [selectedVisaType, selectedDoc, selectedTime, sortBy, passport]);

  // Lead / Application Modal state
  const [selectedVisaForApply, setSelectedVisaForApply] = useState<Visa | null>(null);

  // Stable initial count & loaded more state (eliminates 20->5 hydration flash)
  const [visibleLimit, setVisibleLimit] = useState(20);
  const [hasLoadedMore, setHasLoadedMore] = useState(false);

  const visaTypeCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: VISAS.length,
      Schengen: 0,
      Sticker: 0,
      "E-Visa": 0,
    };
    for (const v of VISAS) {
      if (counts[v.visaType] !== undefined) {
        counts[v.visaType] = (counts[v.visaType] ?? 0) + 1;
      }
    }
    return counts;
  }, []);

  const docCounts = useMemo(() => {
    const counts: Record<string, number> = {
      "Any Documents": VISAS.length,
      "Only Passport": 0,
      "Passport & Bank Statements": 0,
      "Passport, Bank Statements & Income Tax Return": 0,
      "With US/UK/Schengen visa": 0,
    };
    for (const v of VISAS) {
      const cat = getVisaDocumentCategory(
        v.name,
        v.visaType,
        getPassportEligibility(v.name, passport, v.visaType),
      );
      if (counts[cat] !== undefined) {
        counts[cat]++;
      }
    }
    return counts;
  }, [passport]);

  const timeCounts = useMemo(() => {
    const counts: Record<string, number> = {
      "Any Delivery Time": VISAS.length,
      Instant: 0,
      "Under 24 hours": 0,
      "5-7 days": 0,
      "1-2 weeks": 0,
      "3-4 weeks": 0,
    };
    for (const v of VISAS) {
      const cat = getVisaDeliveryTimeCategory(v.processing);
      if (counts[cat] !== undefined) {
        counts[cat]++;
      }
    }
    return counts;
  }, []);

  const handleCardClick = (visa: Visa) => {
    const slug = DESTINATION_SLUG_MAP[visa.name];
    if (slug) {
      navigate({
        to: "/visa/$country",
        params: { country: slug },
      });
    } else {
      setSelectedVisaForApply(visa);
    }
  };

  useEffect(() => {
    // Reset limit and load more state when filters change
    setHasLoadedMore(false);
    setVisibleLimit(20);
  }, [search, selectedVisaType, selectedDoc, selectedTime, sortBy, passport]);

  useEffect(() => {
    const sentinel = document.getElementById("search-sticky-sentinel");
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const stuck = !entry.isIntersecting && entry.boundingClientRect.top <= 0;
        setIsSticky(stuck);
        window.dispatchEvent(new CustomEvent("search-sticky-change", { detail: stuck }));
      },
      { threshold: 0 },
    );

    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      window.dispatchEvent(new CustomEvent("search-sticky-change", { detail: false }));
    };
  }, []);

  const handleResetFilters = () => {
    updateVisaType("All");
    updateDoc("Any Documents");
    updateTime("Any Delivery Time");
    updateSortBy("default");
    updatePassport("India");
  };

  // Keyboard accessibility: Close active dropdown or modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFilterOpen(false);
        setActiveDropdown(null);
        setSelectedVisaForApply(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close filter panel on outside click
  useEffect(() => {
    if (!isFilterOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setIsFilterOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isFilterOpen]);

  // Sync state from sticky bar changes
  useEffect(() => {
    const handleSync = (e: Event) => {
      const customEvent = e as CustomEvent<{
        search: string;
        visaType: string;
        document: string;
        deliveryTime: string;
        sortBy: string;
        passport: string;
      }>;
      const {
        search: s,
        visaType: v,
        document: d,
        deliveryTime: t,
        sortBy: sb,
        passport: p,
      } = customEvent.detail;
      if (s !== undefined) setSearch(s);
      if (v !== undefined) setSelectedVisaType(v);
      if (d !== undefined) setSelectedDoc(d || "Any Documents");
      if (t !== undefined) setSelectedTime(t || "Any Delivery Time");
      if (sb !== undefined) setSortBy(sb);
      if (p !== undefined) setPassport(p || "India");
    };
    window.addEventListener("visa-explorer-sync", handleSync);
    return () => window.removeEventListener("visa-explorer-sync", handleSync);
  }, []);

  const updateSearch = (s: string) => {
    setSearch(s);
    window.dispatchEvent(
      new CustomEvent("visa-explorer-sync", {
        detail: {
          search: s,
          visaType: selectedVisaType,
          document: selectedDoc,
          deliveryTime: selectedTime,
          passport,
          sortBy,
        },
      }),
    );
  };
  const updateVisaType = (v: string) => {
    setSelectedVisaType(v);
    window.dispatchEvent(
      new CustomEvent("visa-explorer-sync", {
        detail: {
          search,
          visaType: v,
          document: selectedDoc,
          deliveryTime: selectedTime,
          passport,
          sortBy,
        },
      }),
    );
  };
  const updateDoc = (d: string) => {
    setSelectedDoc(d);
    window.dispatchEvent(
      new CustomEvent("visa-explorer-sync", {
        detail: {
          search,
          visaType: selectedVisaType,
          document: d,
          deliveryTime: selectedTime,
          passport,
          sortBy,
        },
      }),
    );
  };
  const updateTime = (t: string) => {
    setSelectedTime(t);
    window.dispatchEvent(
      new CustomEvent("visa-explorer-sync", {
        detail: {
          search,
          visaType: selectedVisaType,
          document: selectedDoc,
          deliveryTime: t,
          passport,
          sortBy,
        },
      }),
    );
  };
  const updateSortBy = (sb: string) => {
    setSortBy(sb);
    window.dispatchEvent(
      new CustomEvent("visa-explorer-sync", {
        detail: {
          search,
          visaType: selectedVisaType,
          document: selectedDoc,
          deliveryTime: selectedTime,
          passport,
          sortBy: sb,
        },
      }),
    );
  };
  const updatePassport = (p: string) => {
    setPassport(p);
    window.dispatchEvent(
      new CustomEvent("visa-explorer-sync", {
        detail: {
          search,
          visaType: selectedVisaType,
          document: selectedDoc,
          deliveryTime: selectedTime,
          passport: p,
          sortBy,
        },
      }),
    );
  };

  const filteredVisas = useMemo(() => {
    let result = [...VISAS];

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.region.toLowerCase().includes(q) ||
          v.visaType.toLowerCase().includes(q),
      );
    }

    // Visa Type filter
    if (selectedVisaType !== "All") {
      result = result.filter((v) => v.visaType === selectedVisaType);
    }

    // Document filter
    if (selectedDoc !== "Any Documents") {
      result = result.filter((v) => {
        const docCat = getVisaDocumentCategory(
          v.name,
          v.visaType,
          getPassportEligibility(v.name, passport, v.visaType),
        );
        return docCat === selectedDoc;
      });
    }

    // Delivery Time filter
    if (selectedTime !== "Any Delivery Time") {
      result = result.filter((v) => {
        const timeCat = getVisaDeliveryTimeCategory(v.processing);
        return timeCat === selectedTime;
      });
    }

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    } else if (sortBy === "fastest") {
      result.sort((a, b) => parseProcessingTime(a.processing) - parseProcessingTime(b.processing));
    }

    return result;
  }, [search, selectedVisaType, selectedDoc, selectedTime, sortBy, passport]);

  const isFiltering = Boolean(
    search.trim() ||
    selectedVisaType !== "All" ||
    selectedDoc !== "Any Documents" ||
    selectedTime !== "Any Delivery Time" ||
    sortBy !== "default" ||
    passport !== "India",
  );

  const trendingVisas = useMemo(() => {
    return TRENDING_NAMES.map((name) =>
      VISAS.find((v) => v.name.toLowerCase() === name.toLowerCase()),
    ).filter(Boolean) as Visa[];
  }, []);

  const fastVisas = useMemo(() => {
    return FAST_VISA_NAMES.map((name) => {
      const v = VISAS.find((x) => x.name.toLowerCase() === name.toLowerCase());
      if (!v) return null;
      return { ...v, processing: "In 24 hours" };
    }).filter(Boolean) as Visa[];
  }, []);

  const schengenVisas = useMemo(() => {
    return SCHENGEN_NAMES.map((name) =>
      VISAS.find((v) => v.name.toLowerCase() === name.toLowerCase()),
    ).filter(Boolean) as Visa[];
  }, []);

  return (
    <div className="w-full">
      {/* Invisible sentinel to detect when search bar is stuck */}
      <div id="search-sticky-sentinel" className="h-px w-full pointer-events-none" />

      {/* Search & Filters Controls: Solid #1E325E background with white text */}
      <div
        ref={filterRef}
        className="bg-[#1E325E] text-white rounded-2xl sm:rounded-3xl p-3 sm:p-4.5 md:p-5 shadow-lg mb-6 sm:mb-8 border border-[#1E325E] relative transition-all duration-300"
      >
        {/* Main Row: Long Search Bar + Filter Button */}
        <div className="flex items-center gap-2 sm:gap-3.5">
          {/* Long search bar */}
          <div className="relative flex-1 min-w-0 flex items-center bg-[#F8F0E5] rounded-xl sm:rounded-2xl border border-transparent shadow-sm transition-all duration-300 focus-within:ring-2 focus-within:ring-white/40 overflow-hidden pr-1 sm:pr-1.5 py-1 pl-1">
            <div className="relative flex-1 min-w-0 flex items-center">
              <Search
                className="absolute left-2.5 sm:left-3.5 h-4 w-4 text-[#1E325E]/60 pointer-events-none shrink-0"
                aria-hidden="true"
              />
              <input
                type="text"
                placeholder="Search destinations..."
                aria-label="Search visa destinations"
                value={search}
                onChange={(e) => updateSearch(e.target.value)}
                className="w-full bg-transparent py-2 sm:py-2 pl-8 sm:pl-9 pr-2 text-xs sm:text-sm outline-none text-[#1E325E] placeholder:text-[#1E325E]/50 font-semibold min-h-[38px] sm:min-h-[44px]"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => updateSearch("")}
                  className="p-1 mr-1 text-[#1E325E]/50 hover:text-[#1E325E] rounded-full transition-colors cursor-pointer shrink-0"
                  aria-label="Clear search text"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <button
              type="button"
              aria-label="Search"
              className="rounded-lg sm:rounded-xl bg-[#1E325E] px-2.5 sm:px-6 py-2 min-h-[36px] sm:min-h-[40px] text-xs font-bold uppercase tracking-wider text-white hover:opacity-90 active:scale-[0.98] transition-all duration-300 shrink-0 cursor-pointer shadow-sm flex items-center gap-1.5"
            >
              <span className="hidden sm:inline">Search</span>
              <Search className="h-3.5 w-3.5 sm:hidden" />
            </button>
          </div>

          {/* Filter Button */}
          <button
            type="button"
            onClick={() => setIsFilterOpen((prev) => !prev)}
            aria-expanded={isFilterOpen}
            aria-label="Toggle all filters"
            className={`flex items-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl px-3 sm:px-5 py-2 sm:py-2.5 min-h-[42px] sm:min-h-[48px] text-xs sm:text-sm font-bold shadow-sm transition-all duration-200 cursor-pointer shrink-0 select-none ${
              isFilterOpen || activeFilterCount > 0
                ? "bg-white text-[#1E325E] ring-2 ring-white/60"
                : "bg-[#F8F0E5] text-[#1E325E] hover:bg-white active:scale-[0.98]"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#1E325E]" />
            <span className="hidden sm:inline">Filters</span>
            {activeFilterCount > 0 && (
              <span className="flex items-center justify-center bg-[#1E325E] text-white text-[0.65rem] font-bold h-5 w-5 rounded-full shrink-0">
                {activeFilterCount}
              </span>
            )}
            <ChevronDown
              className={`h-3.5 w-3.5 text-[#1E325E]/70 transition-transform duration-200 shrink-0 ${isFilterOpen ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        {/* Filter Dropdown Panel (Contains all select options inside the filter button) */}
        {isFilterOpen && (
          <div className="mt-4 pt-4 border-t border-white/15 animate-in fade-in duration-200">
            {/* Header: Title + Active count + Reset all + Close */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                  Filter & Sort Destinations
                </span>
                {activeFilterCount > 0 && (
                  <span className="text-[0.7rem] bg-white/20 text-white px-2 py-0.5 rounded-full font-semibold">
                    {activeFilterCount} active
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white underline cursor-pointer py-1 px-2 rounded hover:bg-white/10 transition-colors"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset all
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsFilterOpen(false)}
                  className="p-1 text-white/60 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close filters"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Filter Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
              {/* 1. Passport Selector */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.65rem] font-bold uppercase tracking-wider text-white/70 flex items-center gap-1.5 pl-0.5">
                  <Globe2 className="h-3.5 w-3.5 text-white/60" />
                  Passport
                </label>
                <div className="relative">
                  <select
                    value={passport}
                    onChange={(e) => updatePassport(e.target.value)}
                    aria-label="Select passport country"
                    className="w-full rounded-xl border border-transparent bg-[#F8F0E5] px-3.5 py-2.5 text-xs font-bold text-[#1E325E] shadow-sm outline-none cursor-pointer hover:bg-white focus-visible:ring-2 focus-visible:ring-white/40 appearance-none min-h-[42px] pr-8"
                  >
                    {PASSPORTS.map((p) => (
                      <option key={p.code} value={p.code} className="bg-[#F8F0E5] text-[#1E325E]">
                        {p.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1E325E]/60 pointer-events-none" />
                </div>
              </div>

              {/* 2. Sort Order */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.65rem] font-bold uppercase tracking-wider text-white/70 flex items-center gap-1.5 pl-0.5">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-white/60" />
                  Sort Order
                </label>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => updateSortBy(e.target.value)}
                    aria-label="Sort destinations"
                    className="w-full rounded-xl border border-transparent bg-[#F8F0E5] px-3.5 py-2.5 text-xs font-bold text-[#1E325E] shadow-sm outline-none cursor-pointer hover:bg-white focus-visible:ring-2 focus-visible:ring-white/40 appearance-none min-h-[42px] pr-8"
                  >
                    <option value="default" className="bg-[#F8F0E5] text-[#1E325E]">
                      Default Order
                    </option>
                    <option value="price-asc" className="bg-[#F8F0E5] text-[#1E325E]">
                      Price: Low to High
                    </option>
                    <option value="price-desc" className="bg-[#F8F0E5] text-[#1E325E]">
                      Price: High to Low
                    </option>
                    <option value="fastest" className="bg-[#F8F0E5] text-[#1E325E]">
                      Fastest Processing
                    </option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1E325E]/60 pointer-events-none" />
                </div>
              </div>

              {/* 3. Visa Type */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.65rem] font-bold uppercase tracking-wider text-white/70 pl-0.5">
                  Visa Type
                </label>
                <div className="relative">
                  <select
                    value={selectedVisaType}
                    onChange={(e) => updateVisaType(e.target.value)}
                    aria-label="Filter by visa type"
                    className="w-full rounded-xl border border-transparent bg-[#F8F0E5] px-3.5 py-2.5 text-xs font-bold text-[#1E325E] shadow-sm outline-none cursor-pointer hover:bg-white focus-visible:ring-2 focus-visible:ring-white/40 appearance-none min-h-[42px] pr-8"
                  >
                    {["All", "Schengen", "Sticker", "E-Visa"].map((type) => {
                      const count = visaTypeCounts[type] ?? 0;
                      return (
                        <option key={type} value={type} className="bg-[#F8F0E5] text-[#1E325E]">
                          {type === "All" ? "All Types" : type} ({count})
                        </option>
                      );
                    })}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1E325E]/60 pointer-events-none" />
                </div>
              </div>

              {/* 4. Documents Required */}
              <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-2">
                <label className="text-[0.65rem] font-bold uppercase tracking-wider text-white/70 pl-0.5">
                  Documents Required
                </label>
                <div className="relative">
                  <select
                    value={selectedDoc}
                    onChange={(e) => updateDoc(e.target.value)}
                    aria-label="Filter by documents required"
                    className="w-full rounded-xl border border-transparent bg-[#F8F0E5] px-3.5 py-2.5 text-xs font-bold text-[#1E325E] shadow-sm outline-none cursor-pointer hover:bg-white focus-visible:ring-2 focus-visible:ring-white/40 appearance-none min-h-[42px] pr-8"
                  >
                    {[
                      "Any Documents",
                      "Only Passport",
                      "Passport & Bank Statements",
                      "Passport, Bank Statements & Income Tax Return",
                      "With US/UK/Schengen visa",
                    ].map((docOpt) => {
                      const count = docCounts[docOpt] ?? 0;
                      return (
                        <option key={docOpt} value={docOpt} className="bg-[#F8F0E5] text-[#1E325E]">
                          {docOpt} ({count})
                        </option>
                      );
                    })}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1E325E]/60 pointer-events-none" />
                </div>
              </div>

              {/* 5. Visa Delivery Time */}
              <div className="flex flex-col gap-1.5 sm:col-span-1 lg:col-span-1">
                <label className="text-[0.65rem] font-bold uppercase tracking-wider text-white/70 pl-0.5">
                  Visa Delivery Time
                </label>
                <div className="relative">
                  <select
                    value={selectedTime}
                    onChange={(e) => updateTime(e.target.value)}
                    aria-label="Filter by delivery time"
                    className="w-full rounded-xl border border-transparent bg-[#F8F0E5] px-3.5 py-2.5 text-xs font-bold text-[#1E325E] shadow-sm outline-none cursor-pointer hover:bg-white focus-visible:ring-2 focus-visible:ring-white/40 appearance-none min-h-[42px] pr-8"
                  >
                    {[
                      "Any Delivery Time",
                      "Instant",
                      "Under 24 hours",
                      "5-7 days",
                      "1-2 weeks",
                      "3-4 weeks",
                    ].map((timeOpt) => {
                      const count = timeCounts[timeOpt] ?? 0;
                      return (
                        <option
                          key={timeOpt}
                          value={timeOpt}
                          className="bg-[#F8F0E5] text-[#1E325E]"
                        >
                          {timeOpt} ({count})
                        </option>
                      );
                    })}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1E325E]/60 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Done / Apply Bar */}
            <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-white/80 font-medium">
                Showing <strong className="text-white font-bold">{filteredVisas.length}</strong>{" "}
                matching destinations
              </span>
              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                className="bg-white text-[#1E325E] font-bold text-xs uppercase tracking-wider px-5 py-2 rounded-xl hover:bg-white/90 active:scale-[0.98] transition-all cursor-pointer shadow-sm"
              >
                Done
              </button>
            </div>
          </div>
        )}

        {/* Active Filter Pills (Visible when panel is closed and filters are applied) */}
        {!isFilterOpen && activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-white/10 animate-in fade-in duration-150">
            <span className="text-[0.68rem] uppercase tracking-wider text-white/60 font-bold">
              Active:
            </span>
            {selectedVisaType !== "All" && (
              <span className="inline-flex items-center gap-1.5 bg-white/15 text-white text-xs px-2.5 py-1 rounded-lg font-medium">
                {selectedVisaType}
                <button
                  type="button"
                  onClick={() => updateVisaType("All")}
                  className="hover:text-red-300 cursor-pointer"
                  aria-label="Remove visa type filter"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            {selectedDoc !== "Any Documents" && (
              <span className="inline-flex items-center gap-1.5 bg-white/15 text-white text-xs px-2.5 py-1 rounded-lg font-medium max-w-[220px]">
                <span className="truncate">{selectedDoc}</span>
                <button
                  type="button"
                  onClick={() => updateDoc("Any Documents")}
                  className="hover:text-red-300 shrink-0 cursor-pointer"
                  aria-label="Remove document filter"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            {selectedTime !== "Any Delivery Time" && (
              <span className="inline-flex items-center gap-1.5 bg-white/15 text-white text-xs px-2.5 py-1 rounded-lg font-medium">
                {selectedTime}
                <button
                  type="button"
                  onClick={() => updateTime("Any Delivery Time")}
                  className="hover:text-red-300 cursor-pointer"
                  aria-label="Remove delivery time filter"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            {sortBy !== "default" && (
              <span className="inline-flex items-center gap-1.5 bg-white/15 text-white text-xs px-2.5 py-1 rounded-lg font-medium">
                {sortBy === "price-asc"
                  ? "Price: Low to High"
                  : sortBy === "price-desc"
                    ? "Price: High to Low"
                    : "Fastest Processing"}
                <button
                  type="button"
                  onClick={() => updateSortBy("default")}
                  className="hover:text-red-300 cursor-pointer"
                  aria-label="Remove sort filter"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            {passport !== "India" && (
              <span className="inline-flex items-center gap-1.5 bg-white/15 text-white text-xs px-2.5 py-1 rounded-lg font-medium">
                {PASSPORTS.find((p) => p.code === passport)?.label || passport}
                <button
                  type="button"
                  onClick={() => updatePassport("India")}
                  className="hover:text-red-300 cursor-pointer"
                  aria-label="Reset passport to India"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-[0.72rem] text-white/70 hover:text-white underline cursor-pointer ml-1"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Cards Display Section */}
      {isFiltering ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-foreground text-left">
              Search Results ({filteredVisas.length})
            </h3>
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs text-primary hover:underline cursor-pointer"
            >
              Clear search
            </button>
          </div>

          {filteredVisas.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-4 lg:gap-5">
              {filteredVisas.map((c) => (
                <VisaCardItem
                  key={c.name}
                  c={c}
                  onApplySelect={(visa) => setSelectedVisaForApply(visa)}
                />
              ))}
            </div>
          ) : (
            <div className="glassmorphic rounded-3xl py-16 px-6 text-center">
              <Compass className="mx-auto h-10 w-10 text-muted-foreground/40 animate-pulse" />
              <h3 className="display-md mt-4 text-lg">No Destinations Found</h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 max-w-sm mx-auto">
                We couldn't find any visa options matching "{search}". Try searching for another
                country or clearing your filters.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-8 sm:space-y-10">
          {/* Row 1: Trending Countries */}
          <section className="space-y-2.5 sm:space-y-3 text-left">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-foreground text-left">
              Trending Countries
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-4 lg:gap-5">
              {trendingVisas.map((c) => (
                <VisaCardItem
                  key={`trending-${c.name}`}
                  c={c}
                  onApplySelect={(visa) => setSelectedVisaForApply(visa)}
                />
              ))}
            </div>
          </section>

          {/* Row 2: Visa within 24 hours */}
          <section className="space-y-2.5 sm:space-y-3 text-left">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-foreground text-left">
              Visa within 24 hours
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-4 lg:gap-5">
              {fastVisas.map((c) => (
                <VisaCardItem
                  key={`fast-${c.name}`}
                  c={c}
                  onApplySelect={(visa) => setSelectedVisaForApply(visa)}
                />
              ))}
            </div>
          </section>

          {/* Row 3: Schengen */}
          <section className="space-y-2.5 sm:space-y-3 text-left">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-foreground text-left">
              Schengen
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-4 lg:gap-5">
              {schengenVisas.map((c) => (
                <VisaCardItem
                  key={`schengen-${c.name}`}
                  c={c}
                  onApplySelect={(visa) => setSelectedVisaForApply(visa)}
                />
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Slide-over Advisory Modal */}
      {selectedVisaForApply && (
        <div
          className="fixed inset-0 z-50 overflow-hidden"
          aria-labelledby="modal-title"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity duration-300 cursor-pointer animate-fade-in"
            onClick={() => setSelectedVisaForApply(null)}
          />

          {/* Modal Panel Container */}
          <div className="fixed inset-y-0 right-0 flex max-w-full pl-0 sm:pl-10">
            <div className="w-screen max-w-full sm:max-w-[460px] transform bg-card border-l border-border shadow-2xl p-5 sm:p-6 md:p-8 flex flex-col justify-between transition-transform duration-300 ease-in-out h-full overflow-y-auto">
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-6 border-b border-border">
                  <div>
                    <span className="eyebrow text-muted-foreground">Advisory Request</span>
                    <h3 id="modal-title" className="display-md text-2xl mt-1 text-foreground">
                      {selectedVisaForApply.name} Visa
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedVisaForApply(null)}
                    aria-label="Close advisory dialog"
                    className="h-11 w-11 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none transition-all duration-300 cursor-pointer"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Body Content */}
                <div className="py-6 space-y-6">
                  {/* Visa Metadata Cards */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-border p-3.5 bg-background/40">
                      <p className="text-[0.55rem] font-bold uppercase tracking-wider text-muted-foreground">
                        Price Estimate
                      </p>
                      <p className="display-md mt-1 text-lg text-primary">
                        {selectedVisaForApply.price}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border p-3.5 bg-background/40">
                      <p className="text-[0.55rem] font-bold uppercase tracking-wider text-muted-foreground">
                        Processing Time
                      </p>
                      <p className="display-md mt-1 text-lg text-foreground">
                        {selectedVisaForApply.processing}
                      </p>
                    </div>
                  </div>

                  {/* Requirements Checklist */}
                  {passport === "India" && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-3">
                        Required Documents (Indian Citizens)
                      </h4>
                      <ul className="space-y-2.5">
                        {getIndianVisaDetails(
                          selectedVisaForApply.name,
                          selectedVisaForApply.visaType,
                        ).reqs.map((req, idx) => (
                          <li
                            key={idx}
                            className="flex gap-2.5 items-start text-xs text-muted-foreground leading-relaxed"
                          >
                            <span className="mt-0.5 text-primary" aria-hidden="true">
                              ✔
                            </span>
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {passport !== "India" && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-3">
                        Standard Requirements
                      </h4>
                      <ul className="space-y-2.5">
                        <li className="flex gap-2.5 items-start text-xs text-muted-foreground leading-relaxed">
                          <span className="mt-0.5 text-primary" aria-hidden="true">
                            ✔
                          </span>
                          <span>
                            Valid passport from {passport} (at least 6 months validity remaining)
                          </span>
                        </li>
                        <li className="flex gap-2.5 items-start text-xs text-muted-foreground leading-relaxed">
                          <span className="mt-0.5 text-primary" aria-hidden="true">
                            ✔
                          </span>
                          <span>Confirmed travel tickets (onward/return flights)</span>
                        </li>
                        <li className="flex gap-2.5 items-start text-xs text-muted-foreground leading-relaxed">
                          <span className="mt-0.5 text-primary" aria-hidden="true">
                            ✔
                          </span>
                          <span>Proof of accommodation (hotel booking or invitation letter)</span>
                        </li>
                        <li className="flex gap-2.5 items-start text-xs text-muted-foreground leading-relaxed">
                          <span className="mt-0.5 text-primary" aria-hidden="true">
                            ✔
                          </span>
                          <span>Sufficient funds to support the stay</span>
                        </li>
                      </ul>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      openWhatsAppChat(selectedVisaForApply.name, selectedVisaForApply.visaType);
                      setSelectedVisaForApply(null);
                    }}
                    aria-label={`Continue on WhatsApp for ${selectedVisaForApply.name} ${selectedVisaForApply.visaType} visa`}
                    className="w-full mt-4 rounded-xl bg-primary py-3.5 min-h-[44px] text-center text-xs font-bold uppercase tracking-[0.15em] text-primary-foreground hover:opacity-90 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary focus-visible:outline-none transition-all duration-300 cursor-pointer shadow-md"
                  >
                    Continue on WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
