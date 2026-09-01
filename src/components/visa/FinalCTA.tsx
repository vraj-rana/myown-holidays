import { ArrowRight, MessageSquare } from "lucide-react";

interface FinalCTAProps {
  onStartClick: () => void;
}

export function FinalCTA({ onStartClick }: FinalCTAProps) {
  const handleTalkToExpert = () => {
    window.dispatchEvent(new CustomEvent("open-consultation"));
  };

  return (
    <section className="relative bg-[#0c0c0c] text-white overflow-hidden py-32 px-8 text-center border-t border-white/5">
      {/* Cinematic Golden Gate / Skyline travel graphic */}
      <div
        className="absolute inset-0 opacity-15 bg-cover bg-center bg-no-repeat select-none pointer-events-none"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1600&auto=format&fit=crop')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c] via-[#0c0c0c]/85 to-[#0c0c0c]" />

      <div className="relative mx-auto max-w-[850px] z-10 space-y-8 text-center">
        <div className="space-y-4">
          <span className="eyebrow block text-[#818cf8] font-mono tracking-[0.25em] text-xs">
            READY FOR YOUR AMERICAN JOURNEY?
          </span>
          <h2 className="display-md text-[clamp(2.2rem,5.5vw,4.2rem)] text-white font-bold leading-tight font-display tracking-tight uppercase">
            Let My Own Holidays help you prepare.
          </h2>
          <p className="text-white/60 font-sans text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Organize your application profile and walk in prepared for your interview. Speak with our travel professionals to map your route.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4 max-w-md mx-auto">
          <button
            onClick={onStartClick}
            className="flex-1 inline-flex justify-center items-center gap-2 rounded-full bg-[#560591] text-white px-8 py-4.5 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-opacity duration-300 hover:opacity-90 cursor-pointer text-center shadow-lg shadow-[#560591]/25"
          >
            Start Your Visa Journey
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={handleTalkToExpert}
            className="inline-flex justify-center items-center gap-2 rounded-full border border-white/20 bg-transparent text-white px-8 py-4.5 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-white/5 cursor-pointer"
          >
            Talk to an Expert
            <MessageSquare className="h-4 w-4" />
          </button>
        </div>

        {/* Small destinations list indicator */}
        <div className="border-t border-white/10 pt-10 max-w-md mx-auto">
          <p className="text-[0.52rem] font-bold tracking-[0.3em] uppercase text-white/40 leading-none font-mono">
            USA • UK • CANADA • EUROPE • JAPAN • AUSTRALIA • MORE
          </p>
        </div>
      </div>
    </section>
  );
}
export default FinalCTA;
