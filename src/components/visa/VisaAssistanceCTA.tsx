import { ArrowRight, MessageSquare } from "lucide-react";

interface VisaAssistanceCTAProps {
  onStartClick: () => void;
}

export function VisaAssistanceCTA({ onStartClick }: VisaAssistanceCTAProps) {
  const handleTalkToExpert = () => {
    window.dispatchEvent(new CustomEvent("open-consultation"));
  };

  return (
    <section className="relative bg-[#0c0c0c] text-white overflow-hidden py-24 px-8 md:px-12">
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1600&auto=format&fit=crop')" // Golden Gate Bridge travel photo
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />

      <div className="relative mx-auto max-w-[1350px] z-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center text-left">
        <div className="space-y-4 max-w-2xl">
          <span className="eyebrow block text-amber-500">Advisory Services</span>
          <h2 className="display-md text-[clamp(2rem,4.5vw,3.5rem)] text-white font-bold leading-tight">
            Let Us Help You Get Ready.
          </h2>
          <p className="text-white/60 font-sans text-sm sm:text-base leading-relaxed">
            From understanding your visa requirements to preparing for the next step, our team is here to guide you. Speak with a consultant today to review your details.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
          <button
            onClick={onStartClick}
            className="inline-flex justify-center items-center gap-2 rounded-full bg-white text-black px-8 py-4 text-[0.68rem] font-bold uppercase tracking-[0.2em] transition-opacity duration-300 hover:opacity-90 cursor-pointer"
          >
            Start My Visa Journey
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={handleTalkToExpert}
            className="inline-flex justify-center items-center gap-2 rounded-full border border-white/20 bg-transparent text-white px-8 py-4 text-[0.68rem] font-bold uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-white/5 cursor-pointer"
          >
            Talk to an Expert
            <MessageSquare className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
