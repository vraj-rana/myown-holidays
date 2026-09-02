import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  FileText,
  Calendar,
  Clock,
  MapPin,
  Check,
  Shield,
  Fingerprint,
} from "lucide-react";
import { DestinationData } from "@/data/destinations/types";
import { VisaOnArrivalStamp } from "./VisaOnArrivalStamp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { openWhatsAppChat } from "@/utils/whatsapp";

interface DestinationHeroProps {
  data: DestinationData;
  onStartClick: () => void;
}

const iconMap = {
  file: FileText,
  calendar: Calendar,
  clock: Clock,
  mapPin: MapPin,
  shield: Shield,
  fingerprint: Fingerprint,
};

export function DestinationHero({ data, onStartClick }: DestinationHeroProps) {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const images = data.hero.carouselImages;

  // Automatic slide transition for the destination card carousel
  useEffect(() => {
    if (!images || images.length === 0) return;
    const timer = setInterval(() => {
      setCarouselIdx((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [images]);

  const handleRequirementsClick = () => {
    const el = document.getElementById("destination-snapshot");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const activeLocation = images && images.length > 0 ? images[carouselIdx]?.location : data.country;

  return (
    <section
      data-nav-theme="dark"
      className="relative min-h-screen lg:h-screen lg:max-h-screen text-white overflow-hidden flex items-center pt-24 lg:pt-20 pb-6 px-6 md:px-12 lg:px-16"
    >
      {/* Background image: Destination landmark skyline */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-[1.02] select-none pointer-events-none z-0"
        style={{
          backgroundImage: `url(${data.hero.bgImage})`,
        }}
      />

      {/* Cinematic gradient overlay, slightly stronger behind left text for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/20 z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10" />

      {/* Grid container with items-stretch to align left and right column baselines */}
      <div className="relative mx-auto max-w-[1350px] w-full grid gap-8 lg:gap-12 lg:grid-cols-[1.25fr_0.75fr] items-center h-full max-h-[calc(100vh-5.5rem)] z-20">
        {/* Left Column: flex column layout to space out the headline and bottom info-box */}
        <div className="flex flex-col justify-between h-full max-h-[600px] py-2 max-w-[880px] w-full text-left">
          {/* Center: Title block vertically centered */}
          <div className="flex-1 flex flex-col justify-center select-none py-6 lg:py-8">
            {/* Main Heading in Raptor Mono font */}
            <h1
              style={{ fontFamily: "'Raptor Mono', 'Space Mono', monospace" }}
              className="text-[clamp(2.9rem,6.8vw,4.8rem)] font-bold tracking-tight uppercase drop-shadow-xl leading-[1.18] text-white"
            >
              {data.hero.titleLines.map((line, idx) => (
                <span key={idx} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </div>

          {/* Bottom: Info Box aligned with strict grid columns and matched baselines */}
          <div className="border border-white/10 rounded-[20px] bg-black/8 backdrop-blur-md px-5 py-4.5 sm:px-6 sm:py-5 shadow-2xl relative z-10 w-full overflow-x-auto scrollbar-none">
            <div className="grid grid-cols-4 w-full min-w-[720px] lg:min-w-0 items-start">
              {data.hero.quickInfo.map((info, idx) => {
                const IconComponent = iconMap[info.icon] || FileText;
                const isFirst = idx === 0;
                const isLast = idx === data.hero.quickInfo.length - 1;

                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-3 text-left ${
                      isFirst
                        ? "pr-3.5 border-r border-white/10"
                        : isLast
                          ? "pl-3.5"
                          : "px-3.5 border-r border-white/10"
                    }`}
                  >
                    <div className="w-10 h-10 flex items-center justify-center border border-white/15 rounded-full shrink-0 mt-0.5">
                      <IconComponent className="h-4.5 w-4.5 text-white/75" strokeWidth={1.25} />
                    </div>
                    <div className="flex flex-col justify-start w-full">
                      <span className="text-[12px] text-white/45 block font-sans font-normal tracking-normal leading-none h-[18px] flex items-center">
                        {info.label}
                      </span>
                      <span className="text-[14px] sm:text-[15px] font-bold text-white leading-snug block font-sans break-words line-clamp-2 mt-1">
                        {info.value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Floating Embassy Card */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[400px] border border-white/15 bg-black/8 backdrop-blur-lg rounded-3xl p-5 sm:p-6 space-y-4 sm:space-y-4.5 shadow-2xl relative text-left animate-fade-in flex flex-col justify-between">
            {/* Visa on Arrival Stamp Badge attached to the left edge of the card (as circled by user) */}
            {data.visaOnArrival && (
              <div className="absolute top-10 sm:top-12 -left-12 sm:-left-16 z-30 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 pointer-events-none drop-shadow-2xl animate-fade-in">
                <VisaOnArrivalStamp />
              </div>
            )}

            {/* Carousel Image container */}
            <div className="relative h-[190px] sm:h-[205px] rounded-2xl overflow-hidden shadow-sm select-none bg-gradient-to-tr from-slate-950 via-[#082052]/50 to-slate-900 border border-white/10">
              {images.map((imageObj, index) => {
                const isActive = index === carouselIdx;
                return (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  >
                    <img
                      src={imageObj.src}
                      alt={imageObj.location}
                      className="w-full h-full object-cover"
                      decoding="async"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (data.hero.bgImage && target.src !== data.hero.bgImage) {
                          target.src = data.hero.bgImage;
                        }
                      }}
                    />
                  </div>
                );
              })}
              <div className="absolute inset-0 bg-black/10" />

              {/* Location Badge */}
              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-[0.7rem] font-bold tracking-wider uppercase text-white flex items-center gap-1.5 transition-all duration-300">
                <MapPin className="h-3.5 w-3.5 text-blue-300" />
                <span>{activeLocation}</span>
              </div>
            </div>

            {/* Title / Checklist */}
            <div className="space-y-3 sm:space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg sm:text-[19px] font-black text-white uppercase tracking-wider font-display">
                  {data.hero.cardTitle}
                </h3>
              </div>

              <ul className="space-y-2.5 font-sans">
                {data.hero.checklist.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 text-[13.5px] sm:text-[14.5px] text-white/95 font-semibold leading-tight"
                  >
                    <div className="h-5 w-5 rounded-full border border-blue-500/25 bg-blue-500/10 flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3 text-blue-300" strokeWidth={2.75} />
                    </div>
                    <span className="truncate block" title={item}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Split Action Buttons Row */}
            <div className="flex gap-3 w-full pt-1">
              {/* VIEW DETAILS */}
              <button
                onClick={handleRequirementsClick}
                className="flex-1 inline-flex justify-center items-center gap-1.5 rounded-xl border border-white/20 hover:bg-white/10 text-white py-3.5 px-3 text-[0.72rem] sm:text-[0.75rem] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer shadow-md"
              >
                VIEW DETAILS
                <ArrowDown className="h-3.5 w-3.5 text-white" strokeWidth={2.5} />
              </button>

              {/* START APPLICATION (WHATSAPP) */}
              <button
                onClick={() => {
                  if (onStartClick) {
                    onStartClick();
                  } else {
                    openWhatsAppChat(data.country, data.visaType);
                  }
                }}
                className="flex-1 inline-flex justify-center items-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-slate-950 py-3.5 px-3 text-[0.72rem] sm:text-[0.75rem] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer shadow-lg shadow-[#25D366]/20 hover:shadow-[#25D366]/40 active:scale-[0.98]"
              >
                <span>START NOW</span>
                <WhatsAppIcon className="h-4 w-4 text-slate-950 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default DestinationHero;
