import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQItem } from "@/data/destinations/types";

interface DestinationFAQProps {
  faq: FAQItem[];
  country: string;
}

export function DestinationFAQ({ faq, country }: DestinationFAQProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggleIdx = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      data-nav-theme="dark"
      className="relative bg-[#082052] text-white px-4 sm:px-8 md:px-12 py-16 md:py-28 border-t border-white/5"
    >
      {/* Background glow accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(255,255,255,0.015)_0%,transparent_50%)] pointer-events-none" />

      <div className="mx-auto max-w-[850px] space-y-8 sm:space-y-12 text-left relative z-10">
        {/* Title */}
        <div className="space-y-3">
          <h2 className="display-md text-[clamp(1.6rem,4vw,2.8rem)] text-white font-bold leading-tight font-display uppercase tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-white/70 font-sans">
            Quick verified answers about the {country} visitor visa application process.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3 font-sans">
          {faq.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="border rounded-2xl overflow-hidden bg-white text-[#082052] border-transparent shadow-md hover:shadow-lg transition-all duration-300"
              >
                <button
                  type="button"
                  id={`faq-btn-${idx}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => toggleIdx(idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-bold text-sm sm:text-base cursor-pointer text-[#082052] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none min-h-[48px]"
                >
                  <span className="pr-4">{item.q}</span>
                  <ChevronDown
                    className={`h-4.5 w-4.5 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary" : "rotate-0 text-[#082052]/50"
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={`faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-btn-${idx}`}
                  className={`transition-all duration-500 overflow-hidden ${
                    isOpen ? "max-h-[800px] border-t border-[#082052]/10" : "max-h-0"
                  }`}
                >
                  <p className="p-4 sm:p-5 text-xs sm:text-base text-[#082052]/80 leading-relaxed font-sans">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
