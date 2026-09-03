import { Clock, MapPin, Phone } from "lucide-react";
import { VisaExplorer } from "./VisaExplorer";

export function Countries() {
  return (
    <section
      id="countries"
      className="relative bg-background px-4 sm:px-8 md:px-16 pb-16 pt-16 md:pb-20 md:pt-20"
    >
      <div className="mx-auto max-w-[1350px]">
        <VisaExplorer />
      </div>
    </section>
  );
}

const BRANCHES = [
  {
    id: "navsari",
    name: "Navsari Branch (Head-Office)",
    address:
      "Landmark the mall, 109, near Sayaji Library Road, opp. Harbhole farsan, Madhumati Colony, Navsari, Gujarat 396445",
    number: "99249 18000",
    timings: "10 AM to 7 PM",
    coords: { top: "72%", left: "45%" },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Landmark+the+mall+109+Madhumati+Colony+Navsari+Gujarat+396445",
  },
  {
    id: "surat",
    name: "Surat Branch",
    address:
      "SF 10, Aagam Emporia, University Rd, near S D Jain School, Vesu, Surat, Gujarat 395007",
    number: "99249 72000",
    timings: "10 AM to 7 PM",
    coords: { top: "35%", left: "30%" },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=SF+10+Aagam+Emporia+University+Rd+Vesu+Surat+Gujarat+395007",
  },
  {
    id: "bardoli",
    name: "Bardoli Branch",
    address: "Central Plaza, 2nd floor, Opp. Krishna Mall, Station road, Bardoli, Gujarat - 394601",
    number: "99249 18000",
    timings: "10 AM to 7 PM",
    coords: { top: "42%", left: "70%" },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Central+Plaza+Opp+Krishna+Mall+Station+road+Bardoli+Gujarat+394601",
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-background px-4 sm:px-8 md:px-16 py-16 md:py-32 border-t border-[#082052]/5"
    >
      <div className="mx-auto max-w-[1350px]">
        {/* Header */}
        <div className="text-left mb-10 sm:mb-16">
          <h2 className="display-md text-[clamp(2.1rem,4.5vw,3.6rem)] text-[#082052] font-bold leading-tight font-display tracking-tight uppercase">
            contact us
          </h2>
        </div>

        {/* 3-Column Side-by-Side Grid */}
        <div className="grid gap-4 sm:gap-6 lg:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {BRANCHES.map((b) => (
            <div
              key={b.id}
              className="group p-5 sm:p-6 bg-white border border-[#082052]/10 rounded-2xl shadow-sm hover:shadow-md hover:border-[#082052]/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-bold text-[#082052] flex items-center gap-2 font-display">
                  <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse shrink-0" />
                  {b.name}
                </h3>

                <div className="mt-4 grid gap-3 text-xs sm:text-[0.82rem] text-[#082052]/80 leading-relaxed font-sans">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-purple-700/80 shrink-0 mt-0.5" />
                    <a
                      href={b.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-purple-700 hover:underline transition-all"
                    >
                      {b.address}
                    </a>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-purple-700/80 shrink-0" />
                    <a
                      href={`tel:${b.number.replace(/\s+/g, "")}`}
                      className="font-bold text-[#082052] hover:text-purple-700 transition-colors"
                    >
                      +91 {b.number}
                    </a>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-purple-700/80 shrink-0" />
                    <span>Office Timings: {b.timings}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle branding footer divider */}
        <div className="hairline mt-16 sm:mt-24 flex flex-col sm:flex-row items-center justify-between gap-4 py-8 text-center sm:text-left">
          <span className="display-md text-lg text-[#082052]">MyOwn Holidays®</span>
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#082052]/40">
            Visa &amp; immigration worldwide
          </span>
        </div>
      </div>
    </section>
  );
}
