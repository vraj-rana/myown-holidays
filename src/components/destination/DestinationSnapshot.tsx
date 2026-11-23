import { Globe, FileText, Fingerprint, Award, FileCheck } from "lucide-react";
import { DestinationData } from "@/data/destinations/types";

interface DestinationSnapshotProps {
  data: DestinationData;
}

function renderSnapshotIllustration(iconType: string, country: string) {
  if (iconType === "globe") {
    return (
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 200 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="sky-grid-snap" width="10" height="10" patternUnits="userSpaceOnUse">
            <path
              d="M 10 0 L 0 0 0 10"
              fill="none"
              stroke="rgba(8, 32, 82, 0.04)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="200" height="120" fill="url(#sky-grid-snap)" />

        {/* Globe projection lines */}
        <circle
          cx="100"
          cy="65"
          r="38"
          fill="none"
          stroke="rgba(8, 32, 82, 0.12)"
          strokeWidth="1.5"
        />
        <path
          d="M62 65 Q100 80 138 65 M62 65 Q100 50 138 65"
          fill="none"
          stroke="rgba(8, 32, 82, 0.1)"
          strokeWidth="1"
        />
        <path
          d="M100 27 Q85 65 100 103"
          fill="none"
          stroke="rgba(8, 32, 82, 0.1)"
          strokeWidth="1"
        />

        {/* Flight path arc */}
        <path
          d="M45 80 Q90 35 145 50"
          fill="none"
          stroke="#560591"
          strokeWidth="1.5"
          strokeDasharray="3,3"
        />

        {/* Pin marker */}
        <circle cx="145" cy="50" r="3.5" fill="#560591" />
        <circle cx="145" cy="50" r="7" fill="none" stroke="#560591" strokeWidth="1" />

        {/* Airplane */}
        <g transform="translate(95, 38) rotate(-12) scale(0.75)">
          <path d="M10 20 Q30 15 70 20 Q80 21 85 24 Q80 27 70 28 L10 23 Z" fill="#082052" />
          <path d="M38 22 L22 45 L28 47 L48 24 Z" fill="#082052" />
          <path d="M42 18 L52 -2 L56 -2 L46 18 Z" fill="#082052" />
        </g>
      </svg>
    );
  }

  if (iconType === "form") {
    return (
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 200 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="sky-grid-snap2" width="10" height="10" patternUnits="userSpaceOnUse">
            <path
              d="M 10 0 L 0 0 0 10"
              fill="none"
              stroke="rgba(8, 32, 82, 0.04)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="200" height="120" fill="url(#sky-grid-snap2)" />

        {/* Digital Document Screen */}
        <rect
          x="55"
          y="16"
          width="90"
          height="88"
          rx="8"
          fill="white"
          stroke="#082052"
          strokeWidth="2"
        />
        <rect x="55" y="16" width="90" height="18" rx="8" fill="#082052" fillOpacity="0.08" />
        <circle cx="68" cy="25" r="2.5" fill="#560591" />
        <circle cx="76" cy="25" r="2.5" fill="#082052" fillOpacity="0.3" />

        {/* Lines */}
        <line
          x1="68"
          y1="44"
          x2="115"
          y2="44"
          stroke="#082052"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="68"
          y1="54"
          x2="132"
          y2="54"
          stroke="#082052"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="68"
          y1="64"
          x2="125"
          y2="64"
          stroke="#082052"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="68"
          y1="74"
          x2="105"
          y2="74"
          stroke="#082052"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Online Verified Seal */}
        <g transform="translate(118, 70)">
          <circle
            cx="12"
            cy="12"
            r="10"
            fill="#10B981"
            fillOpacity="0.15"
            stroke="#10B981"
            strokeWidth="1.5"
          />
          <path
            d="M8 12L11 15L16 9"
            stroke="#10B981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    );
  }

  if (iconType === "fingerprint") {
    return (
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 200 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="sky-grid-snap3" width="10" height="10" patternUnits="userSpaceOnUse">
            <path
              d="M 10 0 L 0 0 0 10"
              fill="none"
              stroke="rgba(8, 32, 82, 0.04)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="200" height="120" fill="url(#sky-grid-snap3)" />

        {/* Biometrics Scanner Base */}
        <rect
          x="65"
          y="20"
          width="70"
          height="80"
          rx="10"
          fill="white"
          stroke="#082052"
          strokeWidth="2"
        />

        {/* Fingerprint Arcs */}
        <path
          d="M100 42 A14 14 0 0 1 100 70"
          fill="none"
          stroke="#560591"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M96 46 A9 9 0 0 1 96 66"
          fill="none"
          stroke="#082052"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M92 50 A5 5 0 0 1 92 62"
          fill="none"
          stroke="#560591"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M104 38 A19 19 0 0 1 104 74"
          fill="none"
          stroke="#082052"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Scanner Laser Bar */}
        <line
          x1="72"
          y1="56"
          x2="128"
          y2="56"
          stroke="#560591"
          strokeWidth="1.5"
          strokeDasharray="2,2"
        />
      </svg>
    );
  }

  // default / approval iconType
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 200 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="sky-grid-snap4" width="10" height="10" patternUnits="userSpaceOnUse">
          <path
            d="M 10 0 L 0 0 0 10"
            fill="none"
            stroke="rgba(8, 32, 82, 0.04)"
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
      <rect width="200" height="120" fill="url(#sky-grid-snap4)" />

      {/* Passport Book Outline */}
      <rect
        x="70"
        y="20"
        width="60"
        height="80"
        rx="6"
        fill="#082052"
        stroke="#082052"
        strokeWidth="2"
      />
      <circle
        cx="100"
        cy="50"
        r="12"
        fill="none"
        stroke="#F8F0E5"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <path d="M100 43V57M93 50H107" stroke="#F8F0E5" strokeWidth="1.5" />
      <text
        x="100"
        y="78"
        fill="#F8F0E5"
        fontSize="5.5"
        fontWeight="bold"
        fontFamily="monospace"
        textAnchor="middle"
        letterSpacing="1"
      >
        {country.toUpperCase().slice(0, 8)}
      </text>

      {/* Approved Stamp Ribbon */}
      <g transform="translate(68, 62) rotate(-8)">
        <rect
          x="0"
          y="0"
          width="64"
          height="20"
          rx="4"
          fill="white"
          stroke="#10B981"
          strokeWidth="2"
        />
        <text
          x="32"
          y="14"
          fill="#10B981"
          fontSize="6.5"
          fontWeight="bold"
          fontFamily="monospace"
          textAnchor="middle"
          letterSpacing="0.8"
        >
          GRANTED
        </text>
      </g>
    </svg>
  );
}

export function DestinationSnapshot({ data }: DestinationSnapshotProps) {
  return (
    <section
      id="destination-snapshot"
      data-nav-theme="dark"
      className="relative bg-[#082052] text-white px-4 sm:px-8 md:px-12 py-16 md:py-28 border-t border-white/5 overflow-hidden"
    >
      {/* Background visual detail */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.015)_0%,transparent_60%)] pointer-events-none" />

      <div className="mx-auto max-w-[1350px] space-y-8 sm:space-y-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left border-b border-white/10 pb-6">
          <div>
            <h2 className="display-md text-[clamp(1.9rem,5vw,3.6rem)] text-white font-bold leading-tight sm:leading-none font-display tracking-tight uppercase">
              {data.snapshot.title}
            </h2>
          </div>
          <p className="text-sm md:text-base text-white/70 font-sans leading-relaxed max-w-md font-medium">
            {data.snapshot.subtitle}
          </p>
        </div>

        {/* 4-Column Journey Grid (Cream Cards) */}
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 text-left">
          {data.snapshot.cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-[#F8F0E5] text-[#082052] rounded-2xl sm:rounded-[32px] p-5 sm:p-6 flex flex-col justify-between min-h-[420px] sm:min-h-[470px] border border-[#082052]/10 hover:shadow-2xl hover:-translate-y-1 hover:border-[#082052]/25 transition-all duration-300 relative group"
            >
              <div className="space-y-4">
                {/* Header Info */}
                <div className="flex items-center justify-between pb-1 border-b border-[#082052]/10">
                  <span className="font-mono text-xs font-bold opacity-60">{card.number}</span>
                  <span className="text-xs font-bold text-[#082052]" aria-hidden="true">
                    •
                  </span>
                </div>

                {/* Headings */}
                <div className="space-y-0.5">
                  <h3 className="text-lg font-bold font-display uppercase tracking-wide leading-none">
                    {card.category}
                  </h3>
                  <span className="text-xs font-bold text-primary block uppercase tracking-wider">
                    {card.badge}
                  </span>
                </div>

                {/* Illustration Area */}
                <div
                  className="h-36 w-full bg-[#E5DDCF] rounded-2xl overflow-hidden relative flex items-center justify-center border border-[#082052]/10 select-none"
                  aria-hidden="true"
                >
                  {renderSnapshotIllustration(card.iconType, data.country)}
                </div>

                {/* Paragraph content */}
                <p className="text-xs sm:text-[13px] font-bold text-[#082052]/85 leading-relaxed font-sans pt-1">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
