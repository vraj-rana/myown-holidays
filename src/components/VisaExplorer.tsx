import { useState, useMemo, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import {
  Search,
  Compass,
  Clock,
  SlidersHorizontal,
  ArrowUpRight,
  Globe2,
  ChevronDown,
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

export function VisaExplorer() {
  const [search, setSearch] = useState("");
  const [selectedVisaType, setSelectedVisaType] = useState("All");
  const [selectedDoc, setSelectedDoc] = useState("Any Documents");
  const [selectedTime, setSelectedTime] = useState("Any Delivery Time");
  const [activeDropdown, setActiveDropdown] = useState<"type" | "doc" | "time" | null>(null);
  const [sortBy, setSortBy] = useState("default");
  const [isSticky, setIsSticky] = useState(false);
  const [passport, setPassport] = useState("India");

  // Lead / Application Modal states
  const [selectedVisaForApply, setSelectedVisaForApply] = useState<Visa | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");

  // Grid limit states to show 5 lines
  const [visibleLimit, setVisibleLimit] = useState(20);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) setVisibleLimit(20);
      else if (window.innerWidth >= 1024) setVisibleLimit(15);
      else if (window.innerWidth >= 640) setVisibleLimit(10);
      else setVisibleLimit(5);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    // Reset limit when filters change
    const updateLimit = () => {
      if (window.innerWidth >= 1280) setVisibleLimit(20);
      else if (window.innerWidth >= 1024) setVisibleLimit(15);
      else if (window.innerWidth >= 640) setVisibleLimit(10);
      else setVisibleLimit(5);
    };
    updateLimit();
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

  return (
    <div className="w-full">
      {/* Invisible sentinel to detect when search bar is stuck */}
      <div id="search-sticky-sentinel" className="h-px w-full pointer-events-none" />

      {/* Search & Filters Controls: Solid #1E325E background with white text */}
      <div className="bg-[#1E325E] text-white rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 md:p-6 shadow-lg mb-6 sm:mb-8 border border-[#1E325E]">
        <div className="flex flex-col gap-3 sm:gap-4">
          {/* Upper row: Search, Passport, and Sort */}
          <div className="grid gap-2.5 sm:gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-[1fr_auto_auto]">
            {/* Search bar */}
            <div className="relative col-span-1 sm:col-span-2 md:col-span-1 flex items-center bg-[#F8F0E5] rounded-xl sm:rounded-2xl border border-transparent shadow-sm transition-all duration-300 focus-within:ring-4 focus-within:ring-white/10 overflow-hidden pr-1.5 py-1 pl-1">
              <div className="relative flex-1 flex items-center">
                <Search className="absolute left-3 h-3.5 w-3.5 text-[#1E325E]/60" />
                <input
                  type="text"
                  placeholder="Search destinations..."
                  value={search}
                  onChange={(e) => updateSearch(e.target.value)}
                  className="w-full bg-transparent py-1.5 pl-8 pr-3 text-xs sm:text-sm outline-none text-[#1E325E] placeholder:text-[#1E325E]/40 font-semibold"
                />
              </div>
              <button
                type="button"
                className="rounded-lg sm:rounded-xl bg-[#1E325E] px-3.5 sm:px-4 py-1.5 sm:py-2 text-[0.62rem] font-bold uppercase tracking-wider text-white hover:opacity-90 transition-all duration-300 shrink-0 cursor-pointer shadow-sm"
              >
                Search
              </button>
            </div>

            {/* Passport Selector */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Globe2 className="h-4 w-4 text-white/60 hidden md:block shrink-0" />
              <select
                value={passport}
                onChange={(e) => updatePassport(e.target.value)}
                className="w-full sm:w-auto rounded-xl sm:rounded-2xl border border-transparent bg-[#F8F0E5] px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs outline-none cursor-pointer transition-all duration-300 focus:ring-4 focus:ring-white/10 text-[#1E325E] font-semibold shadow-sm"
              >
                {PASSPORTS.map((p) => (
                  <option key={p.code} value={p.code} className="bg-[#F8F0E5] text-[#1E325E]">
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort selection */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <SlidersHorizontal className="h-4 w-4 text-white/60 hidden md:block shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => updateSortBy(e.target.value)}
                className="w-full sm:w-auto rounded-xl sm:rounded-2xl border border-transparent bg-[#F8F0E5] px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs outline-none cursor-pointer transition-all duration-300 focus:ring-4 focus:ring-white/10 text-[#1E325E] font-semibold shadow-sm"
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
            </div>
          </div>

          {/* Lower row: Custom Dropdown Selectors */}
          <div className="grid gap-2.5 sm:gap-3 grid-cols-1 sm:grid-cols-3 border-t border-white/10 pt-3 sm:pt-4">
            {/* Visa Type Dropdown */}
            <div className="relative text-left w-full z-30">
              <label className="text-[0.62rem] font-bold uppercase tracking-[0.06em] text-white/50 block mb-1 pl-1">
                Visa Type
              </label>
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === "type" ? null : "type")}
                className="w-full flex items-center justify-between rounded-xl sm:rounded-2xl border border-transparent bg-[#F8F0E5] px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-bold outline-none cursor-pointer text-[#1E325E] shadow-sm hover:bg-[#F8F0E5]/90 transition-all text-left"
              >
                <span>{selectedVisaType === "All" ? "All Types" : selectedVisaType}</span>
                <ChevronDown className="h-4 w-4 text-[#1E325E]/60" />
              </button>
              {activeDropdown === "type" && (
                <>
                  <div
                    className="fixed inset-0 z-40 bg-transparent"
                    onClick={() => setActiveDropdown(null)}
                  />
                  <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-2xl border border-[#082052]/15 shadow-xl p-3 z-50 max-h-72 overflow-y-auto">
                    {["All", "Schengen", "Sticker", "E-Visa"].map((type) => {
                      const isActive = selectedVisaType === type;
                      const count = VISAS.filter(
                        (v) => type === "All" || v.visaType === type,
                      ).length;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            updateVisaType(type);
                            setActiveDropdown(null);
                          }}
                          className="w-full flex items-center justify-between rounded-xl px-5 py-3.5 text-[0.95rem] font-bold hover:bg-[#082052]/5 transition-all text-left cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            {isActive && <span className="h-3 w-3 rounded-full bg-[#4F46E5]" />}
                            <span
                              className={
                                isActive ? "text-[#082052] font-extrabold" : "text-[#082052]/80"
                              }
                            >
                              {type === "All" ? "All Types" : type}
                            </span>
                          </span>
                          <span className="text-[#082052]/40 text-xs font-black">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Required Documents Dropdown */}
            <div className="relative text-left w-full z-30">
              <label className="text-[0.62rem] font-bold uppercase tracking-[0.06em] text-white/50 block mb-1 pl-1">
                Documents Required
              </label>
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === "doc" ? null : "doc")}
                className="w-full flex items-center justify-between rounded-xl sm:rounded-2xl border border-transparent bg-[#F8F0E5] px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-bold outline-none cursor-pointer text-[#1E325E] shadow-sm hover:bg-[#F8F0E5]/90 transition-all text-left"
              >
                <span className="truncate">{selectedDoc}</span>
                <ChevronDown className="h-4 w-4 text-[#1E325E]/60" />
              </button>
              {activeDropdown === "doc" && (
                <>
                  <div
                    className="fixed inset-0 z-40 bg-transparent"
                    onClick={() => setActiveDropdown(null)}
                  />
                  <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-2xl border border-[#082052]/15 shadow-xl p-3 z-50 max-h-72 overflow-y-auto">
                    {[
                      "Any Documents",
                      "Only Passport",
                      "Passport & Bank Statements",
                      "Passport, Bank Statements & Income Tax Return",
                      "With US/UK/Schengen visa",
                    ].map((docOpt) => {
                      const isActive = selectedDoc === docOpt;
                      const count = VISAS.filter(
                        (v) =>
                          docOpt === "Any Documents" ||
                          getVisaDocumentCategory(
                            v.name,
                            v.visaType,
                            getPassportEligibility(v.name, passport, v.visaType),
                          ) === docOpt,
                      ).length;
                      return (
                        <button
                          key={docOpt}
                          type="button"
                          onClick={() => {
                            updateDoc(docOpt);
                            setActiveDropdown(null);
                          }}
                          className="w-full flex items-center justify-between rounded-xl px-5 py-3.5 text-[0.95rem] font-bold hover:bg-[#082052]/5 transition-all text-left cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            {isActive && <span className="h-3 w-3 rounded-full bg-[#4F46E5]" />}
                            <span
                              className={
                                isActive ? "text-[#082052] font-extrabold" : "text-[#082052]/85"
                              }
                            >
                              {docOpt}
                            </span>
                          </span>
                          <span className="text-[#082052]/40 text-xs font-black font-mono shrink-0 ml-2">
                            • {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Delivery Time Dropdown */}
            <div className="relative text-left w-full z-30">
              <label className="text-[0.62rem] font-bold uppercase tracking-[0.06em] text-white/50 block mb-1 pl-1">
                Visa Delivery Time
              </label>
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === "time" ? null : "time")}
                className="w-full flex items-center justify-between rounded-xl sm:rounded-2xl border border-transparent bg-[#F8F0E5] px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-bold outline-none cursor-pointer text-[#1E325E] shadow-sm hover:bg-[#F8F0E5]/90 transition-all text-left"
              >
                <span>{selectedTime}</span>
                <ChevronDown className="h-4 w-4 text-[#1E325E]/60" />
              </button>
              {activeDropdown === "time" && (
                <>
                  <div
                    className="fixed inset-0 z-40 bg-transparent"
                    onClick={() => setActiveDropdown(null)}
                  />
                  <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-2xl border border-[#082052]/15 shadow-xl p-3 z-50 max-h-72 overflow-y-auto">
                    {[
                      "Any Delivery Time",
                      "Instant",
                      "Under 24 hours",
                      "5-7 days",
                      "1-2 weeks",
                      "3-4 weeks",
                    ].map((timeOpt) => {
                      const isActive = selectedTime === timeOpt;
                      const count = VISAS.filter(
                        (v) =>
                          timeOpt === "Any Delivery Time" ||
                          getVisaDeliveryTimeCategory(v.processing) === timeOpt,
                      ).length;
                      return (
                        <button
                          key={timeOpt}
                          type="button"
                          onClick={() => {
                            updateTime(timeOpt);
                            setActiveDropdown(null);
                          }}
                          className="w-full flex items-center justify-between rounded-xl px-5 py-3.5 text-[0.95rem] font-bold hover:bg-[#082052]/5 transition-all text-left cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            {isActive && <span className="h-3 w-3 rounded-full bg-[#4F46E5]" />}
                            <span
                              className={
                                isActive ? "text-[#082052] font-extrabold" : "text-[#082052]/85"
                              }
                            >
                              {timeOpt}
                            </span>
                          </span>
                          <span className="text-[#082052]/40 text-xs font-black font-mono shrink-0 ml-2">
                            • {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Grid Results */}
      {filteredVisas.length > 0 ? (
        <div className="space-y-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredVisas.slice(0, visibleLimit).map((c) => {
              const eligibility = getPassportEligibility(c.name, passport, c.visaType);
              return (
                <article
                  key={c.name}
                  className="group relative isolate overflow-hidden rounded-3xl border border-border bg-card hover-glow transition-all duration-500 flex flex-col justify-between"
                >
                  <div className="relative h-48 md:h-[19rem] overflow-hidden shrink-0">
                    <img
                      src={c.img}
                      alt={`${c.name} visa`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-all duration-[1200ms] ease-out group-hover:scale-110 group-hover:opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent hidden md:block transition-opacity duration-700" />
                    {/* Mobile category badge overlay on photo */}
                    <div className="absolute top-3 left-3 md:hidden">
                      <span className="rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[0.6rem] font-bold text-white uppercase tracking-wider">
                        {c.visaType}
                      </span>
                    </div>
                  </div>

                  {/* Mobile Always-Visible Content (phones & tablets under md) */}
                  <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 md:hidden bg-background">
                    <div>
                      <p className="text-[0.62rem] font-semibold uppercase tracking-wider text-muted-foreground">
                        {c.region}
                      </p>
                      <h3 className="display-md text-xl font-bold mt-0.5 text-foreground">
                        {c.name}
                      </h3>
                      <div className="mt-2.5 flex items-center justify-between border-t border-border/50 pt-2.5">
                        <div>
                          <span className="text-[0.55rem] font-bold uppercase tracking-wider text-foreground/45">
                            Consultation
                          </span>
                          <p className="display-md text-base text-primary font-bold">{c.price}</p>
                        </div>
                        <p className="inline-flex items-center gap-1 text-[0.65rem] text-muted-foreground font-medium">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {c.processing}
                        </p>
                      </div>
                    </div>

                    {DESTINATION_SLUG_MAP[c.name] ? (
                      <Link
                        to="/visa/$country"
                        params={{ country: DESTINATION_SLUG_MAP[c.name]! }}
                        className="mt-3.5 inline-flex w-full justify-center items-center gap-1.5 rounded-xl bg-primary text-primary-foreground px-4 py-2.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] transition-all hover:opacity-90 active:scale-[0.98] text-center"
                      >
                        Apply now
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedVisaForApply(c);
                          setShowSuccess(false);
                        }}
                        className="mt-3.5 inline-flex w-full justify-center items-center gap-1.5 rounded-xl bg-primary text-primary-foreground px-4 py-2.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] transition-all hover:opacity-90 active:scale-[0.98] cursor-pointer"
                      >
                        Apply now
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {/* Desktop Default metadata (>= md) */}
                  <div className="hidden md:block absolute inset-x-0 bottom-0 p-6 transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:opacity-0">
                    <p className="eyebrow text-white/65">
                      {c.region} •{" "}
                      <span className="text-primary-foreground/90 font-bold">{c.visaType}</span>
                    </p>
                    <h3 className="display-md mt-2 text-2xl text-white">{c.name}</h3>
                  </div>

                  {/* Desktop Reveal hover details (>= md) */}
                  <div className="hidden md:flex absolute inset-0 translate-y-4 flex-col justify-end bg-background/92 p-6 opacity-0 backdrop-blur-[4px] transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="eyebrow text-muted-foreground">
                      {c.region} • <span className="text-primary font-bold">{c.visaType}</span>
                    </p>
                    <h3 className="display-md text-2xl mt-1">{c.name}</h3>

                    <div className="mt-4 border-t border-border/60 pt-4">
                      <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-foreground/45">
                        Consultation Fee
                      </p>
                      <p className="display-md mt-1 text-[1.6rem] text-primary">{c.price}</p>
                    </div>

                    <p className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      Processing: {c.processing}
                    </p>

                    {DESTINATION_SLUG_MAP[c.name] ? (
                      <Link
                        to="/visa/$country"
                        params={{ country: DESTINATION_SLUG_MAP[c.name]! }}
                        className="mt-6 inline-flex w-full justify-center items-center gap-2 rounded-2xl bg-primary text-primary-foreground px-6 py-3.5 text-[0.68rem] font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:opacity-90 cursor-pointer text-center"
                      >
                        Apply now
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedVisaForApply(c);
                          setShowSuccess(false);
                        }}
                        className="mt-6 inline-flex w-full justify-center items-center gap-2 rounded-2xl bg-primary text-primary-foreground px-6 py-3.5 text-[0.68rem] font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:opacity-90 cursor-pointer"
                      >
                        Apply now
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {filteredVisas.length > visibleLimit && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 20)}
                className="rounded-full border border-[#082052]/20 px-8 py-3.5 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#082052] bg-[#F8F0E5] hover:bg-[#082052]/5 transition-all cursor-pointer shadow-sm shadow-[#082052]/5"
              >
                Load More Destinations
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="glassmorphic rounded-3xl py-20 px-6 text-center">
          <Compass className="mx-auto h-12 w-12 text-muted-foreground/40 animate-pulse" />
          <h3 className="display-md mt-4 text-xl">No Destinations Found</h3>
          <p className="text-sm text-muted-foreground mt-2 max-w-sm mx-auto">
            We couldn't find any visa options matching "{search}". Try searching for another country
            or clearing your filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedVisaType("All");
              setSortBy("default");
            }}
            className="mt-6 rounded-full border border-border px-6 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.15em] hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            Clear Filters
          </button>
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
                    <h3 className="display-md text-2xl mt-1 text-foreground">
                      {selectedVisaForApply.name} Visa
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedVisaForApply(null)}
                    className="rounded-full border border-border p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300 cursor-pointer"
                  >
                    <span className="sr-only">Close panel</span>
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                {!showSuccess ? (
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
                              <span className="mt-0.5 text-primary">✔</span>
                              {req}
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
                            <span className="mt-0.5 text-primary">✔</span>
                            Valid passport from {passport} (at least 6 months validity remaining)
                          </li>
                          <li className="flex gap-2.5 items-start text-xs text-muted-foreground leading-relaxed">
                            <span className="mt-0.5 text-primary">✔</span>
                            Confirmed travel tickets (onward/return flights)
                          </li>
                          <li className="flex gap-2.5 items-start text-xs text-muted-foreground leading-relaxed">
                            <span className="mt-0.5 text-primary">✔</span>
                            Proof of accommodation (hotel booking or invitation letter)
                          </li>
                          <li className="flex gap-2.5 items-start text-xs text-muted-foreground leading-relaxed">
                            <span className="mt-0.5 text-primary">✔</span>
                            Sufficient funds to support the stay
                          </li>
                        </ul>
                      </div>
                    )}

                    {/* Application Form */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setShowSuccess(true);
                      }}
                      className="space-y-4 pt-4 border-t border-border"
                    >
                      <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                        Get Started with My Own Holidays
                      </h4>
                      <div>
                        <label className="block text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary/50 text-foreground"
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                            Email
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary/50 text-foreground"
                            placeholder="name@email.com"
                          />
                        </div>
                        <div>
                          <label className="block text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary/50 text-foreground"
                            placeholder="+91 XXXXX XXXXX"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Tentative Travel Date
                        </label>
                        <input
                          type="date"
                          required
                          value={travelDate}
                          onChange={(e) => setTravelDate(e.target.value)}
                          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary/50 text-foreground"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full mt-4 rounded-xl bg-primary py-3.5 text-center text-xs font-bold uppercase tracking-[0.15em] text-primary-foreground hover:opacity-90 transition-all duration-300 cursor-pointer"
                      >
                        Submit Visa Query
                      </button>
                    </form>
                  </div>
                ) : (
                  /* Success Screen */
                  <div className="py-16 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                      <span className="text-2xl font-bold">✔</span>
                    </div>
                    <h3 className="display-md text-xl">Enquiry Submitted!</h3>
                    <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed">
                      Thank you for submitting your advisory request. A visa manager from{" "}
                      <strong>My Own Holidays</strong> will contact you via Phone & Email within 2
                      hours to coordinate your documentation review.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedVisaForApply(null);
                        setShowSuccess(false);
                        setFullName("");
                        setEmail("");
                        setPhone("");
                        setTravelDate("");
                      }}
                      className="mt-6 rounded-full border border-border px-6 py-2.5 text-[0.68rem] font-bold uppercase tracking-[0.15em] hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
