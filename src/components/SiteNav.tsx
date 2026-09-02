import { useEffect, useState } from "react";
import { useLocation, Link } from "@tanstack/react-router";
import { Search, ChevronDown, BadgeCheck } from "lucide-react";
import logoAsset from "@/assets/myown-logo.png";
import {
  VISAS,
  getVisaDocumentCategory,
  getVisaDeliveryTimeCategory,
  getPassportEligibility,
} from "@/data/visas";

export function SiteNav() {
  const [overHero, setOverHero] = useState(true);
  const [hideNav, setHideNav] = useState(false); // representing isSearchActive

  // Filters state synchronized with the main page
  const [search, setSearch] = useState("");
  const [selectedVisaType, setSelectedVisaType] = useState("All");
  const [selectedDoc, setSelectedDoc] = useState("Any Documents");
  const [selectedTime, setSelectedTime] = useState("Any Delivery Time");
  const [activeDropdown, setActiveDropdown] = useState<"type" | "doc" | "time" | null>(null);
  const [passport, setPassport] = useState("India");

  useEffect(() => {
    const handleSync = (e: Event) => {
      const customEvent = e as CustomEvent<boolean>;
      if (window.scrollY < 100) {
        setHideNav(false);
      } else {
        setHideNav(customEvent.detail);
      }
    };
    window.addEventListener("search-sticky-change", handleSync);
    return () => window.removeEventListener("search-sticky-change", handleSync);
  }, []);

  // Sync visa filters from/to the main explorer panel
  useEffect(() => {
    const handleSync = (e: Event) => {
      const customEvent = e as CustomEvent<{
        search: string;
        visaType: string;
        document: string;
        deliveryTime: string;
        passport: string;
      }>;
      const {
        search: s,
        visaType: v,
        document: d,
        deliveryTime: t,
        passport: p,
      } = customEvent.detail;
      if (s !== undefined) setSearch(s);
      if (v !== undefined) setSelectedVisaType(v);
      if (d !== undefined) setSelectedDoc(d || "Any Documents");
      if (t !== undefined) setSelectedTime(t || "Any Delivery Time");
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
          sortBy: "default",
        },
      }),
    );
  };

  const updateVisaType = (v: string) => {
    setSelectedVisaType(v);
    console.log("SiteNav updateVisaType dispatching:", v);
    window.dispatchEvent(
      new CustomEvent("visa-explorer-sync", {
        detail: {
          search,
          visaType: v,
          document: selectedDoc,
          deliveryTime: selectedTime,
          passport,
          sortBy: "default",
        },
      }),
    );
  };

  const updateDoc = (d: string) => {
    setSelectedDoc(d);
    console.log("SiteNav updateDoc dispatching:", d);
    window.dispatchEvent(
      new CustomEvent("visa-explorer-sync", {
        detail: {
          search,
          visaType: selectedVisaType,
          document: d,
          deliveryTime: selectedTime,
          passport,
          sortBy: "default",
        },
      }),
    );
  };

  const updateTime = (t: string) => {
    setSelectedTime(t);
    console.log("SiteNav updateTime dispatching:", t);
    window.dispatchEvent(
      new CustomEvent("visa-explorer-sync", {
        detail: {
          search,
          visaType: selectedVisaType,
          document: selectedDoc,
          deliveryTime: t,
          passport,
          sortBy: "default",
        },
      }),
    );
  };

  const location = useLocation();
  const isHome = location.pathname === "/";
  const [inHero, setInHero] = useState(true);
  const [inTestimonials, setInTestimonials] = useState(false);

  // Scroll listener to detect if navbar is floating above dark or light sections
  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const newInHero = scrollY < 400;
          setInHero((prev) => (prev !== newInHero ? newInHero : prev));

          // Check if testimonials section is reached to hide navbar
          const testimonialsEl = document.getElementById("testimonials");
          if (testimonialsEl) {
            const rect = testimonialsEl.getBoundingClientRect();
            const isActive = rect.top <= 80;
            setInTestimonials((prev) => (prev !== isActive ? isActive : prev));
          }

          if (scrollY < 100) {
            setHideNav((prev) => (prev ? false : prev));
          }

          if (isHome) {
            const newOverHero = scrollY < window.innerHeight * 1.5;
            setOverHero((prev) => (prev !== newOverHero ? newOverHero : prev));
          } else {
            const yThreshold = 50;
            const sections = document.querySelectorAll("section, div[id]");
            let currentTheme = "dark";

            sections.forEach((el) => {
              const rect = el.getBoundingClientRect();
              if (rect.top <= yThreshold && rect.bottom >= yThreshold) {
                const theme = el.getAttribute("data-nav-theme");
                if (theme) {
                  currentTheme = theme;
                }
              }
            });

            const newOverHero = currentTheme === "dark";
            setOverHero((prev) => (prev !== newOverHero ? newOverHero : prev));
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const darkScope = isHome ? overHero : false;

  if (!isHome) {
    return (
      <header
        className={`fixed inset-x-0 top-0 z-50 px-8 md:px-16 bg-transparent transition-all duration-500 transform ${
          inHero ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <nav className="relative mx-auto flex max-w-[1350px] items-center justify-between py-6">
          {/* Brand Logo in White / Navy */}
          <Link to="/" className="cursor-pointer block">
            <img
              src={logoAsset}
              alt="MY OWN Holidays"
              className="h-auto w-[135px] transition-all duration-500"
              style={{
                filter: overHero ? "brightness(0) invert(1)" : "none",
              }}
            />
          </Link>

          {/* Right side options: Contact, Destinations, and Badge */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="/#contact"
              className={`text-[0.68rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 hidden sm:inline ${
                overHero
                  ? "text-white/80 hover:text-white"
                  : "text-[#082052]/80 hover:text-[#082052]"
              }`}
            >
              CONTACT
            </a>
            <a
              href="/#countries"
              className={`rounded-full px-5 py-2 text-[0.68rem] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                overHero
                  ? "bg-white text-[#082052] hover:bg-white/90"
                  : "bg-[#082052] text-white hover:bg-[#0c2a66]"
              }`}
            >
              DESTINATIONS
            </a>
            <div
              className={`badge-shine inline-flex items-center gap-2 rounded-xl px-3 py-1.5 border transition-all duration-500 ${
                overHero
                  ? "bg-white/5 border-white/10 text-white font-sans"
                  : "bg-[#082052]/5 border-[#082052]/10 text-[#082052] font-sans"
              }`}
            >
              <BadgeCheck className="h-4.5 w-4.5 shrink-0" strokeWidth={2.2} />
              <span className="text-[0.65rem] font-bold uppercase leading-[1.15] tracking-[0.1em]">
                VISA ON TIME
                <br />
                GUARANTEED
              </span>
            </div>
          </div>
        </nav>
      </header>
    );
  }

  return (
    <header
      className={`fixed inset-x-0 z-50 px-8 md:px-16 transition-[top,opacity] duration-500 ${
        inTestimonials ? "-top-32 opacity-0 pointer-events-none" : "top-0 opacity-100"
      } ${darkScope ? "theme-dark" : ""}`}
      style={{ backgroundColor: "transparent" }}
    >
      {/* Click outside overlay to close dropdowns */}
      {activeDropdown && (
        <div
          className="fixed inset-0 z-40 bg-transparent cursor-default"
          onClick={() => setActiveDropdown(null)}
        />
      )}

      {/* Background layer: matches light cream page background when search attaches, or permanently on sub-pages */}
      <div
        className={`absolute inset-0 transition-all duration-300 -z-10 ${
          hideNav
            ? "bg-[#F8F0E5]/95 backdrop-blur-md border-b border-[#082052]/10 shadow-md opacity-100"
            : "bg-transparent border-b border-transparent shadow-none opacity-0"
        }`}
      />
      <nav className="pointer-events-auto relative mx-auto flex max-w-[1350px] items-center gap-4 px-0 py-4 md:gap-8 transition-all duration-300">
        {/* brand slot — the hero logo sits here statically on subpages or animates into this position on index */}
        <div className="h-14 w-[145px] shrink-0 flex items-center justify-start"></div>

        {/* logo: starts centred on the hero, rides up into this bar on scroll (home only) */}
        {isHome && (
          <div
            id="brand-logo"
            className="pointer-events-none fixed left-[50.5%] top-[49.1%] w-[min(34vw,12rem)] -translate-x-1/2 -translate-y-1/2 will-change-transform z-20"
          >
            <img
              src={logoAsset}
              alt="MY OWN Holidays"
              className="h-auto w-full select-none"
              style={{
                filter: darkScope
                  ? "brightness(0) invert(1)"
                  : "brightness(0) saturate(100%) invert(10%) sepia(50%) saturate(2750%) hue-rotate(218deg) brightness(92%) contrast(103%)",
              }}
            />
          </div>
        )}

        {/* Attached Search Console: Solid #1E325E background with white text */}
        <div
          className={`flex-1 flex items-center gap-1.5 transition-all duration-500 ease-out max-w-[940px] mx-auto rounded-2xl bg-[#1E325E] text-white p-1.5 border border-[#1E325E] shadow-lg ${
            hideNav
              ? "opacity-100 translate-y-0 scale-100 pointer-events-auto w-full"
              : "opacity-0 -translate-y-2 scale-95 pointer-events-none w-0 overflow-hidden"
          }`}
        >
          {/* Search Input - shorter */}
          <div className="relative w-[170px] shrink-0 flex items-center pl-2.5">
            <Search className="absolute left-3.5 h-4 w-4 text-white/60" />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => updateSearch(e.target.value)}
              className="w-full bg-transparent py-2.5 pl-8 pr-2 text-xs font-semibold outline-none text-white placeholder:text-white/50"
            />
          </div>

          <div className="h-7 w-px bg-white/15 hidden md:block shrink-0" />

          {/* Visa Type Dropdown */}
          <div className="relative hidden md:block text-left flex-1 min-w-[110px] z-50">
            <button
              type="button"
              onClick={() => setActiveDropdown(activeDropdown === "type" ? null : "type")}
              className="w-full px-4 py-1.5 cursor-pointer select-none text-left"
            >
              <p className="text-[0.62rem] font-bold uppercase tracking-wider opacity-60">
                Visa Type
              </p>
              <p className="text-[0.8rem] font-bold text-white flex items-center justify-between gap-1.5 mt-0.5 whitespace-nowrap">
                <span>{selectedVisaType === "All" ? "All Types" : selectedVisaType}</span>
                <ChevronDown className="h-3.5 w-3.5 text-white/60" />
              </p>
            </button>
            {activeDropdown === "type" && (
              <div className="absolute top-full mt-2 left-0 w-64 bg-white rounded-2xl border border-[#082052]/15 shadow-xl p-3 z-50">
                {["All", "Schengen", "Sticker", "E-Visa"].map((type) => {
                  const isActive = selectedVisaType === type;
                  const count = VISAS.filter((v) => type === "All" || v.visaType === type).length;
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
            )}
          </div>

          <div className="h-7 w-px bg-white/15 hidden md:block shrink-0" />

          {/* Required Documents Dropdown */}
          <div className="relative hidden md:block text-left flex-[1.4] min-w-[190px] z-50">
            <button
              type="button"
              onClick={() => setActiveDropdown(activeDropdown === "doc" ? null : "doc")}
              className="w-full px-4 py-1.5 cursor-pointer select-none text-left"
            >
              <p className="text-[0.62rem] font-bold uppercase tracking-wider opacity-60">
                Documents
              </p>
              <p className="text-[0.8rem] font-bold text-white flex items-center justify-between gap-1.5 mt-0.5">
                <span className="truncate">{selectedDoc}</span>
                <ChevronDown className="h-3.5 w-3.5 text-white/60 shrink-0" />
              </p>
            </button>
            {activeDropdown === "doc" && (
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 w-[380px] bg-white rounded-2xl border border-[#082052]/15 shadow-xl p-3 z-50">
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
            )}
          </div>

          <div className="h-7 w-px bg-white/15 hidden md:block shrink-0" />

          {/* Delivery Time Dropdown */}
          <div className="relative hidden md:block text-left flex-1 min-w-[130px] z-50">
            <button
              type="button"
              onClick={() => setActiveDropdown(activeDropdown === "time" ? null : "time")}
              className="w-full px-4 py-1.5 cursor-pointer select-none text-left"
            >
              <p className="text-[0.62rem] font-bold uppercase tracking-wider opacity-60">
                Delivery Time
              </p>
              <p className="text-[0.8rem] font-bold text-white flex items-center justify-between gap-1.5 mt-0.5 whitespace-nowrap">
                <span>{selectedTime === "Any Delivery Time" ? "Any Time" : selectedTime}</span>
                <ChevronDown className="h-3.5 w-3.5 text-white/60" />
              </p>
            </button>
            {activeDropdown === "time" && (
              <div className="absolute top-full mt-2 right-0 w-72 bg-white rounded-2xl border border-[#082052]/15 shadow-xl p-3 z-50">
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
                          {timeOpt === "Any Delivery Time" ? "Any Delivery Time" : timeOpt}
                        </span>
                      </span>
                      <span className="text-[#082052]/40 text-xs font-black font-mono shrink-0 ml-2">
                        • {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Navigation links on the right */}
        <div className="ml-auto flex items-center gap-3 shrink-0">
          <a
            href="/#contact"
            className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-foreground/60 transition-colors duration-500 hover:text-foreground hidden sm:inline"
          >
            CONTACT
          </a>
          {!hideNav && (
            <a
              href="#countries"
              className="rounded-full bg-primary px-5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-all duration-300 hover:opacity-85"
            >
              DESTINATIONS
            </a>
          )}
          <div className="glass-panel badge-shine inline-flex items-center gap-2 rounded-xl px-3 py-1.5">
            <BadgeCheck className="h-4.5 w-4.5 shrink-0 text-primary" strokeWidth={2.2} />
            <span className="text-[0.65rem] font-bold uppercase leading-[1.15] tracking-[0.1em] text-foreground">
              VISA ON TIME
              <br />
              GUARANTEED
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
}
