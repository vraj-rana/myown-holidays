import { lazy, Suspense, useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import logoAsset from "@/assets/myown-logo.webp";

const LazyVisaExplorer = lazy(() =>
  import("./VisaExplorer").then((m) => ({ default: m.VisaExplorer })),
);

export function Countries() {
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="countries"
      ref={containerRef}
      className="relative bg-background px-4 sm:px-8 md:px-16 pb-16 pt-16 md:pb-20 md:pt-20 min-h-[500px]"
    >
      <div className="mx-auto max-w-[1350px]">
        {inView ? (
          <Suspense
            fallback={
              <div className="min-h-[400px] flex items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#082052] border-t-transparent" />
              </div>
            }
          >
            <LazyVisaExplorer />
          </Suspense>
        ) : (
          <div className="min-h-[400px]" />
        )}
      </div>
    </section>
  );
}

const BRANCHES = [
  {
    id: "navsari",
    name: "Navsari",
    address:
      "109, Landmark The Mall, Near Sayaji Library Rd, Opp. Harbhole Farsan, Madhumati Colony, Navsari - 396445",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Landmark+the+mall+109+Madhumati+Colony+Navsari+Gujarat+396445",
  },
  {
    id: "surat",
    name: "Surat",
    address: "SF 10, Aagam Emporia, University Rd, Near S D Jain School, Vesu, Surat - 395007",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=SF+10+Aagam+Emporia+University+Rd+Vesu+Surat+Gujarat+395007",
  },
  {
    id: "bardoli",
    name: "Bardoli",
    address: "Central Plaza, 2nd Floor, Opp. Krishna Mall, Station Road, Bardoli - 394601",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Central+Plaza+Opp+Krishna+Mall+Station+road+Bardoli+Gujarat+394601",
  },
];

export function Contact() {
  return (
    <footer
      id="contact"
      className="relative bg-background pt-16 sm:pt-20 pb-0 border-t border-[#082052]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1350px] px-4 sm:px-8 md:px-16">
        {/* Top Header Row: GET IN TOUCH on left, Logo on right (border removed) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-2 sm:pb-4">
          {/* Left: GET IN TOUCH Heading */}
          <div className="text-left">
            <h2 className="display-md text-[clamp(2.1rem,4.5vw,3.6rem)] text-[#082052] font-bold leading-tight font-display tracking-tight uppercase">
              GET IN TOUCH
            </h2>
          </div>

          {/* Right: MyOwn Logo */}
          <div className="flex flex-col sm:items-end text-left sm:text-right">
            <Link to="/" className="inline-block" aria-label="My Own Holidays Home">
              <img
                src={logoAsset}
                alt="My Own Holidays"
                width={416}
                height={174}
                className="h-12 sm:h-14 md:h-16 w-auto object-contain"
              />
            </Link>
          </div>
        </div>

        {/* Helpline Number on Left above Location Section */}
        <div className="pt-8 sm:pt-10 pb-3">
          <a
            href="tel:9924918000"
            className="inline-flex items-center gap-2 text-base sm:text-lg md:text-[1.12rem] font-bold text-[#082052] hover:text-blue-700 transition-colors font-sans -translate-y-4"
            style={{ transform: "translateY(-16px)" }}
            aria-label="Call My Own Holidays at 99249 18000"
          >
            <Phone className="h-4.5 w-4.5 text-[#082052]/80 shrink-0" />
            <span className="tracking-[0.08em] font-bold">99249 18000</span>
          </a>
        </div>

        {/* Content Row: Locations on left, Links on right (matching top alignment) */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-16 xl:gap-24 pt-2 sm:pt-4">
          {/* Left Side: 3 Addresses Side by Side in 3 equal boxes */}
          <div className="w-full lg:w-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-6 lg:gap-8 text-left">
              {BRANCHES.map((b) => (
                <div
                  key={b.id}
                  className="w-full sm:w-[170px] md:w-[190px] lg:w-[205px] flex flex-col justify-start space-y-2.5"
                >
                  <h4 className="text-base sm:text-lg md:text-[1.12rem] font-bold text-[#082052] font-display tracking-tight">
                    {b.name}
                  </h4>
                  <a
                    href={b.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-[0.92rem] text-[#082052]/85 leading-relaxed font-sans block hover:text-blue-700 hover:underline transition-colors"
                    aria-label={`Open Google Maps for ${b.name}`}
                  >
                    {b.address}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Socials, Services, Others (compact & smaller) */}
          <div className="w-full lg:w-auto lg:max-w-[340px] shrink-0">
            <div className="grid grid-cols-3 gap-5 sm:gap-6 text-left">
              {/* 1. Socials */}
              <div className="space-y-2.5">
                <h4 className="text-[0.68rem] sm:text-xs font-bold uppercase tracking-wider text-[#082052]/50 font-sans">
                  Socials
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-[0.8rem] text-[#082052]/70 font-medium font-sans">
                  <li>
                    <a
                      href="https://www.instagram.com/myownholidays/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-blue-700 hover:underline transition-colors block"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.facebook.com/myownholidays/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-blue-700 hover:underline transition-colors block"
                    >
                      Facebook
                    </a>
                  </li>
                </ul>
              </div>

              {/* 2. Services */}
              <div className="space-y-2.5">
                <h4 className="text-[0.68rem] sm:text-xs font-bold uppercase tracking-wider text-[#082052]/50 font-sans">
                  Services
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-[0.8rem] text-[#082052]/70 font-medium font-sans">
                  <li>
                    <a
                      href="/#countries"
                      className="hover:text-blue-700 hover:underline transition-colors block"
                    >
                      Visa
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:9924918000"
                      className="hover:text-blue-700 hover:underline transition-colors block"
                    >
                      Air-Ticket
                    </a>
                  </li>
                  <li>
                    <a
                      href="/#countries"
                      className="hover:text-blue-700 hover:underline transition-colors block"
                    >
                      Packages
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:9924918000"
                      className="hover:text-blue-700 hover:underline transition-colors block"
                    >
                      Hotel Booking
                    </a>
                  </li>
                </ul>
              </div>

              {/* 3. Others */}
              <div className="space-y-2.5">
                <h4 className="text-[0.68rem] sm:text-xs font-bold uppercase tracking-wider text-[#082052]/50 font-sans">
                  Others
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-[0.8rem] text-[#082052]/70 font-medium font-sans">
                  <li>
                    <Link
                      to="/privacy-policy"
                      className="hover:text-blue-700 hover:underline transition-colors block"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/terms"
                      className="hover:text-blue-700 hover:underline transition-colors block"
                    >
                      Terms and Condition
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/refund-policy"
                      className="hover:text-blue-700 hover:underline transition-colors block"
                    >
                      Refund
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Meta row matching reference image THEFIRSTTHELAST */}
      <div className="mx-auto max-w-[1350px] px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-4 sm:pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-[0.8rem] text-[#082052]/60 font-sans">
        <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6">
          <Link to="/terms" className="hover:text-blue-700 transition-colors">
            Terms & Conditions
          </Link>
          <Link to="/privacy-policy" className="hover:text-blue-700 transition-colors">
            Privacy Policy
          </Link>
          <Link to="/refund-policy" className="hover:text-blue-700 transition-colors">
            Refund Policy
          </Link>
        </div>
        <div>© 2026 My Own Holidays. All rights reserved.</div>
      </div>

      {/* Giant Clash Display Wordmark touching screen end to end (Reference: THEFIRSTTHELAST) */}
      <div className="w-full overflow-hidden select-none pointer-events-none -mb-1 sm:-mb-2 md:-mb-3.5 m-0 p-0 leading-none">
        <svg
          viewBox="0 0 1000 118"
          className="w-full h-auto block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <text
            x="500"
            y="112"
            textAnchor="middle"
            fill="#082052"
            className="font-clash-bold"
            style={{
              fontFamily: "'Clash Display', 'ClashDisplay-Bold', sans-serif",
              fontWeight: 700,
              fontSize: "116px",
            }}
            textLength="992"
            lengthAdjust="spacing"
          >
            MYOWNHOLIDAYS
          </text>
        </svg>
      </div>
    </footer>
  );
}
