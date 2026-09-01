import { useState } from "react";
import { Navigation, Plane } from "lucide-react";
import { JourneyStage } from "@/data/visaDetails";

interface JourneySelectorProps {
  stages: JourneyStage[];
}

export function JourneySelector({ stages }: JourneySelectorProps) {
  const [activeStageId, setActiveStageId] = useState<string>("exploring");

  const activeStageIndex = stages.findIndex((s) => s.id === activeStageId);
  const activeStage = stages[activeStageIndex === -1 ? 0 : activeStageIndex];

  // Calculate percentage offset for the sliding plane icon (5 steps total)
  const planeLeftPercentage = (activeStageIndex / (stages.length - 1)) * 100;

  return (
    <section id="journey-selector" data-nav-theme="light" className="relative bg-background px-8 py-16 md:px-12 md:py-24 border-t border-[#082052]/5">
      
      {/* Background Mesh Accent Pop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_80%,rgba(86,5,145,0.035)_0%,transparent_50%)] pointer-events-none" />

      <div className="mx-auto max-w-[1350px] space-y-12 relative z-10">
        
        {/* Header Block */}
        <div className="space-y-3 max-w-3xl text-left">
          <h2 className="display-md text-[clamp(2.1rem,4.5vw,3.6rem)] text-[#082052] font-semibold leading-tight font-display tracking-tight uppercase">
            WHERE ARE YOU IN YOUR VISA JOURNEY?
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground font-sans max-w-xl">
            Select your current phase to unlock personalized next steps without complex readiness scoring.
          </p>
        </div>

        {/* Flight Track Visual Timeline (Interactive flight path!) */}
        <div className="relative pt-8 pb-4 w-full overflow-visible">
          {/* Horizontal Track line */}
          <div className="absolute top-[48px] left-[2.5%] right-[2.5%] h-0.5 border-t-2 border-dashed border-[#560591]/20 z-0" />
          
          {/* Sliding Plane Icon (Royal Purple color!) */}
          <div
            className="absolute top-[37px] h-6 w-6 flex items-center justify-center transition-all duration-700 ease-cinema z-10 text-[#560591]"
            style={{ left: `calc(${planeLeftPercentage}% - 12px)` }}
          >
            <Plane className="h-5 w-5 rotate-90" />
          </div>

          {/* Steps Horizontal Grid */}
          <div className="grid grid-cols-5 text-center font-sans text-xs select-none">
            {stages.map((stage, idx) => {
              const isActive = activeStageId === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className="flex flex-col items-center gap-6 cursor-pointer focus:outline-none z-20 group"
                >
                  {/* Node point marker */}
                  <div className={`h-3 w-3 rounded-full border-2 transition-all duration-500 ${
                    isActive 
                      ? "bg-[#560591] border-[#560591] scale-125" 
                      : "bg-[#F8F0E5] border-[#560591]/30 group-hover:border-[#560591]/60"
                  }`} />
                  
                  {/* Label */}
                  <span className={`text-[0.68rem] sm:text-xs font-bold tracking-[0.15em] uppercase transition-colors whitespace-nowrap block ${
                    isActive ? "text-[#560591]" : "text-[#082052]/40 group-hover:text-[#082052]"
                  }`}>
                    {stage.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Contextual Panel below */}
        <div className="bg-[#F8F0E5]/60 border border-[#560591]/15 rounded-3xl p-6 sm:p-8 space-y-6 animate-fade-in text-left">
          <h3 className="text-lg sm:text-xl font-bold text-[#082052] font-display tracking-tight uppercase">
            {activeStage.focusTitle}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 font-sans text-sm text-[#082052]/85">
            {activeStage.points.map((point, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-5 bg-white/40 border border-[#560591]/10 rounded-2xl transition-all duration-300 hover:bg-white hover:border-[#560591]/25 hover:shadow-xs"
              >
                <span className="font-mono text-xs font-black text-[#560591]/40 mt-0.5">
                  0{idx + 1}
                </span>
                <span className="leading-relaxed font-bold text-sm sm:text-base text-[#082052]">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Global Action CTA Button */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-consultation"))}
            className="inline-flex justify-center items-center gap-2 rounded-full bg-[#560591] text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-opacity duration-300 hover:opacity-90 cursor-pointer"
          >
            Review Profile with Advisor
            <Navigation className="h-4.5 w-4.5 rotate-45" />
          </button>
        </div>

      </div>
    </section>
  );
}
