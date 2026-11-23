import { useState } from "react";
import { MessageSquare, Volume2 } from "lucide-react";
import { DestinationData } from "@/data/destinations/types";

interface DestinationVerificationGuideProps {
  data: DestinationData;
}

export function DestinationVerificationGuide({ data }: DestinationVerificationGuideProps) {
  const qa = data.verification.qa;
  const [activeQAId, setActiveQAId] = useState<number>(qa[0]?.id || 1);

  const activeQA = qa.find((item) => item.id === activeQAId) || qa[0];

  return (
    <section
      id="interview-guide"
      data-nav-theme="light"
      className="relative bg-[#F8F0E5] text-[#082052] px-4 sm:px-8 md:px-12 py-16 md:py-24 border-t border-[#082052]/5"
    >
      {/* Background Mesh Accent Pop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(8,32,82,0.02)_0%,transparent_50%)] pointer-events-none" />

      <div className="mx-auto max-w-[1350px] space-y-10 sm:space-y-16 relative z-10">
        {/* Header Block: KNOW YOUR VERIFICATION */}
        <div className="text-left space-y-3 max-w-2xl">
          <h2 className="display-md text-[clamp(1.9rem,4.5vw,3.6rem)] text-[#082052] font-bold leading-tight font-display tracking-tight uppercase">
            {data.verification.title}
          </h2>
          <p className="text-sm sm:text-lg text-[#082052]/75 font-sans leading-relaxed">
            {data.verification.subtitle}
          </p>
        </div>

        {/* Two-Column Dialog Layout */}
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.2fr_0.8fr] items-start text-left">
          {/* Left Side: Consular Counter Interview Station (Dark counter window) */}
          <div
            id="active-qa-panel"
            role="tabpanel"
            aria-label="Interview question detail and approach"
            className="relative border border-[#082052]/10 bg-[#082052] text-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-2xl min-h-[320px] sm:min-h-[340px] flex flex-col justify-between overflow-hidden"
          >
            {/* Visual Speaker Grill Illustration */}
            <div
              className="absolute top-6 right-6 flex flex-col items-center gap-1 opacity-25 select-none"
              aria-hidden="true"
            >
              <Volume2 className="h-4.5 w-4.5 text-white" />
              <div className="grid grid-cols-3 gap-0.5 w-max">
                <div className="w-1 h-1 rounded-full bg-white/60" />
                <div className="w-1 h-1 rounded-full bg-white/60" />
                <div className="w-1 h-1 rounded-full bg-white/60" />
                <div className="w-1 h-1 rounded-full bg-white/60" />
                <div className="w-1 h-1 rounded-full bg-white/60" />
                <div className="w-1 h-1 rounded-full bg-white/60" />
                <div className="w-1 h-1 rounded-full bg-white/60" />
                <div className="w-1 h-1 rounded-full bg-white/60" />
                <div className="w-1 h-1 rounded-full bg-white/60" />
              </div>
            </div>

            <div className="space-y-6">
              {/* Station Label Header */}
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="h-10 w-10 rounded-full bg-[#F8F0E5] flex items-center justify-center text-[#082052] text-xs font-bold font-mono">
                  {data.verification.officerLabel}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-300 block font-mono">
                    {data.verification.topicLabel}
                  </span>
                </div>
              </div>

              {/* Question bubble */}
              {activeQA && (
                <div className="bg-white/10 border border-white/15 rounded-2xl p-5 flex items-start gap-3">
                  <MessageSquare
                    className="h-5 w-5 text-purple-300 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-base sm:text-lg font-bold text-white leading-snug">
                    "{activeQA.question}"
                  </p>
                </div>
              )}
            </div>

            {/* Approach Advice bubble */}
            {activeQA && (
              <div className="p-5 rounded-2xl bg-[#082052]/40 border border-white/10 font-sans text-sm sm:text-base text-white leading-relaxed font-bold">
                <span className="font-bold uppercase tracking-wider text-purple-300 block text-xs mb-1.5 font-mono">
                  YOUR OPTIMAL APPROACH:
                </span>
                <p className="font-semibold text-white/95">{activeQA.approach}</p>
              </div>
            )}
          </div>

          {/* Right Side: Menu List of Questions */}
          <div className="border border-[#082052]/10 rounded-3xl p-6 bg-[#082052]/5 space-y-4 font-sans text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#082052]/60 block font-mono mb-2">
              Common Questions
            </span>
            <div className="grid gap-2" role="tablist" aria-label="Consular interview questions">
              {qa.map((item) => {
                const isActive = item.id === activeQAId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="active-qa-panel"
                    onClick={() => setActiveQAId(item.id)}
                    className={`w-full text-left rounded-xl p-4 border transition-all text-xs sm:text-sm font-bold cursor-pointer focus-visible:ring-2 focus-visible:ring-[#082052] focus-visible:outline-none min-h-[44px] ${
                      isActive
                        ? "bg-[#082052] border-[#082052] text-white shadow-md"
                        : "bg-white/80 border-[#082052]/15 hover:border-[#082052]/40 text-[#082052]/90 hover:bg-[#082052]/5"
                    }`}
                  >
                    {item.question}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
