import { useState, useEffect } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { openWhatsAppChat } from "@/utils/whatsapp";

interface WhatsAppFloatingWidgetProps {
  country: string;
  visaType?: string;
}

export function WhatsAppFloatingWidget({ country, visaType }: WhatsAppFloatingWidgetProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show widget only after scrolling past the Hero section (75% of viewport height)
      const heroThreshold = window.innerHeight * 0.7;
      if (window.scrollY > heroThreshold) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Check initial position
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    openWhatsAppChat(country, visaType);
  };

  return (
    <aside
      aria-label="WhatsApp Application Assistant"
      className={`fixed bottom-[max(env(safe-area-inset-bottom),1rem)] right-4 sm:bottom-6 sm:right-6 z-40 transition-all duration-500 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-6 scale-90 pointer-events-none"
      }`}
    >
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Start ${country} Visa Application on WhatsApp`}
        className="group relative flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-slate-950 px-3.5 py-3.5 sm:px-4.5 sm:py-3.5 min-h-[48px] min-w-[48px] rounded-full shadow-2xl shadow-[#25D366]/35 hover:shadow-[#25D366]/55 transition-all duration-300 hover:scale-105 active:scale-95 border border-white/20 select-none cursor-pointer focus-visible:ring-4 focus-visible:ring-emerald-400 focus-visible:outline-none"
      >
        <div className="relative flex items-center justify-center">
          <WhatsAppIcon className="w-5 h-5 sm:w-5 sm:h-5 text-slate-950 shrink-0" />
          {/* Subtle presence pulse indicator */}
          <span className="absolute -top-1 -right-1 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
        </div>
        <span className="text-xs sm:text-[13px] font-bold tracking-tight text-slate-950 hidden sm:inline-block pr-1 font-sans">
          Apply on WhatsApp
        </span>
      </button>
    </aside>
  );
}
