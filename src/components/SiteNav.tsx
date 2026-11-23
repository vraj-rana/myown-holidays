import { useEffect, useState, useMemo } from "react";
import { useLocation, Link } from "@tanstack/react-router";
import { Search, ChevronDown, BadgeCheck, Menu, X, Phone, Globe2, MapPin } from "lucide-react";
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
  const [hideWhenClients, setHideWhenClients] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filters state synchronized with the main page
  const [search, setSearch] = useState("");
  const [selectedVisaType, setSelectedVisaType] = useState("All");
  const [selectedDoc, setSelectedDoc] = useState("Any Documents");
  const [selectedTime, setSelectedTime] = useState("Any Delivery Time");
  const [activeDropdown, setActiveDropdown] = useState<"type" | "doc" | "time" | null>(null);
  const [passport, setPassport] = useState("India");
  const [sortBy, setSortBy] = useState("default");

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
        sortBy?: string;
        passport?: string;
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

  const location = useLocation();
  const isHome = location.pathname === "/";

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Keyboard accessibility: Close mobile drawer and dropdowns on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Scroll and IntersectionObserver listeners to detect navbar theme
  useEffect(() => {
    if (isHome) {
      let ticking = false;
      const onScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            if (scrollY < 100) {
              setHideNav((prev) => (prev ? false : prev));
            }
            const newOverHero = scrollY < window.innerHeight * 1.5;
            setOverHero((prev) => (prev !== newOverHero ? newOverHero : prev));

            // Disappear when reaching "what our clients say" section (#testimonials)
            const clientsEl = document.getElementById("testimonials");
            if (clientsEl) {
              const rect = clientsEl.getBoundingClientRect();
              setHideWhenClients(rect.top <= 80);
            } else {
              setHideWhenClients(false);
            }

            ticking = false;
          });
          ticking = true;
        }
      };

      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    } else {
      // Subpages: Use IntersectionObserver on [data-nav-theme] elements
      // Completely eliminates getBoundingClientRect scroll loop reflows
      const themedElements = document.querySelectorAll("[data-nav-theme]");
      if (themedElements.length === 0) {
        setOverHero(false);
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const theme = entry.target.getAttribute("data-nav-theme");
              if (theme) {
                setOverHero(theme === "dark");
              }
            }
          });
        },
        {
          rootMargin: "-60px 0px -75% 0px",
          threshold: 0,
        },
      );

      themedElements.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }
  }, [isHome, location.pathname]);

  const darkScope = isHome ? overHero : false;

  return (
    <>
      {/* Mobile Slide-Out Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[100] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity cursor-pointer"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Menu */}
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#082052] text-white p-6 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <img
                  src={logoAsset}
                  alt="My Own Holidays"
                  width={416}
                  height={174}
                  className="h-auto w-[115px] brightness-0 invert"
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-11 w-11 flex items-center justify-center rounded-full border border-white/15 text-white/80 hover:text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none transition-colors cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-6 flex flex-col space-y-2" aria-label="Mobile Navigation Links">
                <a
                  href="/#countries"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 min-h-[44px] text-sm font-bold uppercase tracking-wider text-white/90 hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none transition-all"
                >
                  <Globe2 className="h-4 w-4 text-purple-300" />
                  Explore Destinations
                </a>
                <a
                  href="/#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 min-h-[44px] text-sm font-bold uppercase tracking-wider text-white/90 hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none transition-all"
                >
                  <MapPin className="h-4 w-4 text-purple-300" />
                  Branch Offices
                </a>
              </nav>

              {/* Quick Contact Numbers */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <span className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-white/50 block mb-3">
                  Direct Helpline
                </span>
                <div className="space-y-3">
                  <a
                    href="tel:9924918000"
                    className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-xs font-semibold text-white/90 hover:bg-white/10 transition-all"
                  >
                    <span>Navsari (Head Office)</span>
                    <span className="font-bold text-purple-300">+91 99249 18000</span>
                  </a>
                  <a
                    href="tel:9924972000"
                    className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-xs font-semibold text-white/90 hover:bg-white/10 transition-all"
                  >
                    <span>Surat Branch</span>
                    <span className="font-bold text-purple-300">+91 99249 72000</span>
                  </a>
                  <a
                    href="tel:9924918000"
                    className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-xs font-semibold text-white/90 hover:bg-white/10 transition-all"
                  >
                    <span>Bardoli Branch</span>
                    <span className="font-bold text-purple-300">+91 99249 18000</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Guarantee badge in drawer footer */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <div className="badge-shine flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 p-3.5">
                <BadgeCheck className="h-6 w-6 text-emerald-400 shrink-0" strokeWidth={2.2} />
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-wider text-white">
                    Visa On Time Guaranteed
                  </p>
                  <p className="text-[0.58rem] text-white/60">Trusted visa advisory since 2006</p>
                </div>
              </div>

              {/* Legal links in mobile drawer */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[0.65rem] font-medium text-white/50 pt-1">
                <Link
                  to="/privacy-policy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
                <span>•</span>
                <Link
                  to="/terms"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors"
                >
                  Terms
                </Link>
                <span>•</span>
                <Link
                  to="/refund-policy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors"
                >
                  Refund Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subpage Header */}
      {!isHome ? (
        <header
          className={`fixed inset-x-0 top-0 z-50 px-4 sm:px-8 md:px-16 transition-all duration-500 ease-in-out ${
            hideWhenClients
              ? "-translate-y-full opacity-0 pointer-events-none"
              : "translate-y-0 opacity-100"
          } ${
            !overHero
              ? "bg-[#F8F0E5]/95 backdrop-blur-md border-b border-[#082052]/10 shadow-sm"
              : "bg-transparent"
          }`}
        >
          <nav className="relative mx-auto flex max-w-[1350px] items-center justify-between py-3 sm:py-3.5 md:py-6">
            {/* Brand Logo in White / Navy */}
            <Link to="/" className="inline-flex items-center cursor-pointer shrink-0">
              <img
                src={logoAsset}
                alt="My Own Holidays"
                width={416}
                height={174}
                className="h-[32px] sm:h-[36px] md:h-[54px] w-auto transition-all duration-500"
                style={{
                  filter: overHero ? "brightness(0) invert(1)" : "none",
                }}
              />
            </Link>

            {/* Right side options: Contact, Destinations, Badge, Hamburger */}
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 shrink-0">
              <a
                href="/#contact"
                className={`h-9 sm:h-9.5 inline-flex items-center justify-center px-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 hidden md:inline-flex ${
                  overHero
                    ? "text-white/70 hover:text-white"
                    : "text-[#082052]/70 hover:text-[#082052]"
                }`}
              >
                CONTACT
              </a>
              <a
                href="/#countries"
                className={`h-9 sm:h-9.5 px-4 sm:px-5 rounded-full text-[0.62rem] sm:text-[0.68rem] font-bold uppercase tracking-[0.18em] transition-all duration-300 inline-flex items-center justify-center ${
                  overHero
                    ? "bg-white text-[#082052] hover:bg-white/90"
                    : "bg-[#082052] text-white hover:bg-[#0c2a66]"
                }`}
              >
                DESTINATIONS
              </a>
              <div
                className={`badge-shine hidden sm:inline-flex h-9 sm:h-9.5 items-center gap-2 rounded-xl px-3 border transition-all duration-500 ${
                  overHero
                    ? "bg-white/5 border-white/10 text-white font-sans"
                    : "bg-[#082052]/5 border-[#082052]/10 text-[#082052] font-sans"
                }`}
              >
                <BadgeCheck className="h-4 w-4 sm:h-4.5 sm:w-4.5 shrink-0" strokeWidth={2.2} />
                <span className="text-[0.58rem] sm:text-[0.65rem] font-bold uppercase leading-[1.15] tracking-[0.1em]">
                  VISA ON TIME
                  <br />
                  GUARANTEED
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className={`min-h-[44px] min-w-[44px] h-11 w-11 rounded-xl border md:hidden flex items-center justify-center cursor-pointer transition-colors p-0 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none ${
                  overHero
                    ? "border-white/20 text-white hover:bg-white/10 focus-visible:ring-white"
                    : "border-[#082052]/20 text-[#082052] hover:bg-[#082052]/5 focus-visible:ring-[#082052]"
                }`}
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </nav>
        </header>
      ) : (
        /* Home Header */
        <>
          {/* logo: starts centered on hero, rides up into navbar on scroll (home only) */}
          <div
            id="brand-logo"
            className={`pointer-events-none fixed left-1/2 top-1/2 md:left-[50.5%] md:top-[49.1%] w-[min(30vw,10.5rem)] md:w-[min(34vw,12rem)] aspect-[416/174] -translate-x-1/2 -translate-y-1/2 will-change-transform z-[55] transition-opacity duration-300 ${
              hideWhenClients ? "opacity-0" : "opacity-100"
            }`}
          >
            <img
              src={logoAsset}
              alt="My Own Holidays"
              width={416}
              height={174}
              className="h-auto w-full select-none"
              style={{
                filter: darkScope
                  ? "brightness(0) invert(1)"
                  : "brightness(0) saturate(100%) invert(10%) sepia(50%) saturate(2750%) hue-rotate(218deg) brightness(92%) contrast(103%)",
              }}
            />
          </div>

          <header
            className={`fixed inset-x-0 z-50 px-4 sm:px-8 md:px-16 transition-[top,opacity] duration-500 ease-in-out ${
              hideWhenClients ? "-top-32 opacity-0 pointer-events-none" : "top-0 opacity-100"
            } ${darkScope ? "theme-dark" : ""}`}
            style={{ backgroundColor: "transparent" }}
          >
            {/* Click outside overlay to close dropdowns */}
            {activeDropdown && (
              <div
                className="fixed inset-0 z-10 bg-transparent cursor-default"
                onClick={() => setActiveDropdown(null)}
              />
            )}

            {/* Background layer: matches light cream page background when search attaches */}
            <div
              className={`absolute inset-0 transition-all duration-300 -z-10 ${
                hideNav
                  ? "bg-[#F8F0E5]/95 backdrop-blur-md border-b border-[#082052]/10 shadow-md opacity-100"
                  : "bg-transparent border-b border-transparent shadow-none opacity-0"
              }`}
            />
            <nav className="pointer-events-auto relative z-20 mx-auto flex max-w-[1350px] items-center gap-3 sm:gap-4 md:gap-8 px-0 py-3 sm:py-3.5 md:py-4 transition-all duration-300">
              {/* Brand slot — hero logo animates into this exact size on index */}
              <div
                id="navbar-brand-slot"
                className="h-[28px] w-[60px] sm:h-[36px] sm:w-[86px] md:h-[54px] md:w-[130px] shrink-0 flex items-center justify-start pointer-events-none"
              />

              {/* Attached Search Console: Symmetrically centered with identical distance to logo and contact */}
              <div
                className={`flex-1 flex items-center gap-1.5 transition-all duration-500 ease-out max-w-[200px] sm:max-w-[420px] md:max-w-[680px] lg:max-w-[720px] mx-auto rounded-2xl bg-[#1E325E] text-white p-1 md:p-1.5 border border-[#1E325E] shadow-lg min-w-0 ${
                  hideNav
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto w-full"
                    : "opacity-0 -translate-y-2 scale-95 pointer-events-none w-0 overflow-hidden"
                }`}
              >
                {/* Search Input */}
                <div className="relative flex-1 min-w-[80px] sm:min-w-[120px] md:w-[170px] md:flex-initial md:shrink-0 flex items-center pl-1.5 sm:pl-2 md:pl-2.5">
                  <Search
                    className="absolute left-2.5 sm:left-3.5 h-3.5 w-3.5 sm:h-4 sm:w-4 text-white/60"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    placeholder="Search..."
                    aria-label="Search destinations"
                    value={search}
                    onChange={(e) => updateSearch(e.target.value)}
                    className="w-full bg-transparent py-1.5 sm:py-2.5 pl-6 sm:pl-8 pr-1 sm:pr-2 text-xs font-semibold outline-none text-white placeholder:text-white/50 focus-visible:ring-1 focus-visible:ring-white/40 rounded-lg"
                  />
                </div>

                <div className="h-7 w-px bg-white/15 hidden md:block shrink-0" aria-hidden="true" />

                {/* Visa Type Dropdown */}
                <div className="relative hidden md:block text-left flex-1 min-w-[110px] z-50">
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={activeDropdown === "type"}
                    aria-label="Filter by visa type"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveDropdown(activeDropdown === "type" ? null : "type");
                    }}
                    className="w-full px-4 py-1.5 cursor-pointer select-none text-left rounded-xl focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none transition-all"
                  >
                    <p className="text-[0.62rem] font-bold uppercase tracking-wider opacity-60">
                      Visa Type
                    </p>
                    <p className="text-[0.8rem] font-bold text-white flex items-center justify-between gap-1.5 mt-0.5 whitespace-nowrap">
                      <span>{selectedVisaType === "All" ? "All Types" : selectedVisaType}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-white/60 transition-transform duration-200 ${activeDropdown === "type" ? "rotate-180" : ""}`}
                      />
                    </p>
                  </button>
                  {activeDropdown === "type" && (
                    <div
                      role="listbox"
                      aria-label="Visa types"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-full mt-2 left-0 w-64 max-w-[calc(100vw-32px)] bg-white rounded-2xl border border-[#082052]/15 shadow-xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150"
                    >
                      {["All", "Schengen", "Sticker", "E-Visa"].map((type) => {
                        const isActive = selectedVisaType === type;
                        const count = visaTypeCounts[type] ?? 0;
                        return (
                          <button
                            key={type}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onClick={(e) => {
                              e.stopPropagation();
                              updateVisaType(type);
                              setActiveDropdown(null);
                            }}
                            className="w-full flex items-center justify-between rounded-xl px-4 py-3 text-[0.92rem] font-bold hover:bg-[#082052]/5 focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none transition-all text-left cursor-pointer"
                          >
                            <span className="flex items-center gap-2.5">
                              {isActive && (
                                <span className="h-2.5 w-2.5 rounded-full bg-[#082052]" />
                              )}
                              <span
                                className={
                                  isActive ? "text-[#082052] font-bold" : "text-[#082052]/80"
                                }
                              >
                                {type === "All" ? "All Types" : type}
                              </span>
                            </span>
                            <span className="text-[#082052]/40 text-xs font-bold">{count}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="h-7 w-px bg-white/15 hidden md:block shrink-0" aria-hidden="true" />

                {/* Required Documents Dropdown */}
                <div className="relative hidden md:block text-left flex-[1.4] min-w-[190px] z-50">
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={activeDropdown === "doc"}
                    aria-label="Filter by documents required"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveDropdown(activeDropdown === "doc" ? null : "doc");
                    }}
                    className="w-full px-4 py-1.5 cursor-pointer select-none text-left rounded-xl focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none transition-all"
                  >
                    <p className="text-[0.62rem] font-bold uppercase tracking-wider opacity-60">
                      Documents
                    </p>
                    <p className="text-[0.8rem] font-bold text-white flex items-center justify-between gap-1.5 mt-0.5">
                      <span className="truncate">{selectedDoc}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-white/60 shrink-0 transition-transform duration-200 ${activeDropdown === "doc" ? "rotate-180" : ""}`}
                      />
                    </p>
                  </button>
                  {activeDropdown === "doc" && (
                    <div
                      role="listbox"
                      aria-label="Required Documents"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-full mt-2 left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 w-[380px] max-w-[calc(100vw-32px)] bg-white rounded-2xl border border-[#082052]/15 shadow-xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150"
                    >
                      {[
                        "Any Documents",
                        "Only Passport",
                        "Passport & Bank Statements",
                        "Passport, Bank Statements & Income Tax Return",
                        "With US/UK/Schengen visa",
                      ].map((docOpt) => {
                        const isActive = selectedDoc === docOpt;
                        const count = docCounts[docOpt] ?? 0;
                        return (
                          <button
                            key={docOpt}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onClick={(e) => {
                              e.stopPropagation();
                              updateDoc(docOpt);
                              setActiveDropdown(null);
                            }}
                            className="w-full flex items-center justify-between rounded-xl px-4 py-3 text-[0.92rem] font-bold hover:bg-[#082052]/5 focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none transition-all text-left cursor-pointer"
                          >
                            <span className="flex items-center gap-2.5">
                              {isActive && (
                                <span className="h-2.5 w-2.5 rounded-full bg-[#082052]" />
                              )}
                              <span
                                className={
                                  isActive ? "text-[#082052] font-bold" : "text-[#082052]/85"
                                }
                              >
                                {docOpt}
                              </span>
                            </span>
                            <span className="text-[#082052]/40 text-xs font-bold font-sans shrink-0 ml-2">
                              • {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="h-7 w-px bg-white/15 hidden md:block shrink-0" aria-hidden="true" />

                {/* Delivery Time Dropdown */}
                <div className="relative hidden md:block text-left flex-1 min-w-[130px] z-50">
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={activeDropdown === "time"}
                    aria-label="Filter by delivery time"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveDropdown(activeDropdown === "time" ? null : "time");
                    }}
                    className="w-full px-4 py-1.5 cursor-pointer select-none text-left rounded-xl focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none transition-all"
                  >
                    <p className="text-[0.62rem] font-bold uppercase tracking-wider opacity-60">
                      Delivery Time
                    </p>
                    <p className="text-[0.8rem] font-bold text-white flex items-center justify-between gap-1.5 mt-0.5 whitespace-nowrap">
                      <span>
                        {selectedTime === "Any Delivery Time" ? "Any Time" : selectedTime}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-white/60 transition-transform duration-200 ${activeDropdown === "time" ? "rotate-180" : ""}`}
                      />
                    </p>
                  </button>
                  {activeDropdown === "time" && (
                    <div
                      role="listbox"
                      aria-label="Delivery times"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-full mt-2 right-0 w-72 max-w-[calc(100vw-32px)] bg-white rounded-2xl border border-[#082052]/15 shadow-xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150"
                    >
                      {[
                        "Any Delivery Time",
                        "Instant",
                        "Under 24 hours",
                        "5-7 days",
                        "1-2 weeks",
                        "3-4 weeks",
                      ].map((timeOpt) => {
                        const isActive = selectedTime === timeOpt;
                        const count = timeCounts[timeOpt] ?? 0;
                        return (
                          <button
                            key={timeOpt}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onClick={(e) => {
                              e.stopPropagation();
                              updateTime(timeOpt);
                              setActiveDropdown(null);
                            }}
                            className="w-full flex items-center justify-between rounded-xl px-4 py-3 text-[0.92rem] font-bold hover:bg-[#082052]/5 focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none transition-all text-left cursor-pointer"
                          >
                            <span className="flex items-center gap-2.5">
                              {isActive && (
                                <span className="h-2.5 w-2.5 rounded-full bg-[#082052]" />
                              )}
                              <span
                                className={
                                  isActive ? "text-[#082052] font-bold" : "text-[#082052]/85"
                                }
                              >
                                {timeOpt === "Any Delivery Time" ? "Any Delivery Time" : timeOpt}
                              </span>
                            </span>
                            <span className="text-[#082052]/40 text-xs font-bold font-sans shrink-0 ml-2">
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
              <div
                className={`${hideNav ? "" : "ml-auto"} flex items-center gap-2 sm:gap-3 shrink-0`}
              >
                <a
                  href="/#contact"
                  className="h-9 sm:h-9.5 inline-flex items-center justify-center px-1.5 sm:px-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-foreground/60 transition-colors duration-500 hover:text-foreground hidden sm:inline-flex"
                >
                  CONTACT
                </a>
                {!hideNav && (
                  <a
                    href="#countries"
                    className="h-9 sm:h-9.5 px-4 sm:px-5 rounded-full bg-primary text-[0.62rem] sm:text-[0.68rem] font-bold uppercase tracking-[0.18em] text-primary-foreground transition-all duration-300 hover:opacity-85 inline-flex items-center justify-center"
                  >
                    DESTINATIONS
                  </a>
                )}
                <div className="glass-panel badge-shine hidden lg:inline-flex h-9 sm:h-9.5 items-center gap-2 rounded-xl px-3">
                  <BadgeCheck
                    className="h-4 w-4 sm:h-4.5 sm:w-4.5 shrink-0 text-primary"
                    strokeWidth={2.2}
                  />
                  <span className="text-[0.58rem] sm:text-[0.65rem] font-bold uppercase leading-[1.15] tracking-[0.1em] text-foreground">
                    VISA ON TIME
                    <br />
                    GUARANTEED
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="min-h-[44px] min-w-[44px] h-11 w-11 rounded-xl border border-foreground/15 text-foreground hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-foreground/40 focus-visible:outline-none md:hidden flex items-center justify-center cursor-pointer transition-colors p-0"
                  aria-label="Open navigation menu"
                  aria-expanded={mobileMenuOpen}
                >
                  <Menu className="h-5 w-5" />
                </button>
              </div>
            </nav>
          </header>
        </>
      )}
    </>
  );
}
