import { useState } from "react";
import { ArrowRight, AlertTriangle, FileWarning, Eye, HelpCircle } from "lucide-react";

interface Mistake {
  num: string;
  title: string;
  summary: string;
  details: string;
}

const MISTAKES: Mistake[] = [
  {
    num: "01",
    title: "INCONSISTENT INFORMATION",
    summary: "Make sure the information across your application and interview is accurate and consistent.",
    details: "Your DS-160 details, verbal interview answers, and written invitation letters must align exactly. Consular officers verify consistency immediately; discrepancies are a primary cause of visa refusals."
  },
  {
    num: "02",
    title: "INCOMPLETE APPLICATION",
    summary: "Review your application carefully before submitting.",
    details: "Every form field in the DS-160 must be completed thoroughly. Leaving fields blank or using generic entries (e.g. 'N/A' for addresses) reduces credibility and triggers processing delays."
  },
  {
    num: "03",
    title: "UNCLEAR TRAVEL PURPOSE",
    summary: "Be prepared to explain the genuine purpose of your trip clearly.",
    details: "Vague explanations like 'just exploring' without a clear day-to-day timeline or travel interest raise concern. Be ready to explain exactly what cities you are visiting, why, and how long you are staying."
  },
  {
    num: "04",
    title: "POOR PREPARATION",
    summary: "Understand your application and prepare for questions you may be asked.",
    details: "Consular officers rely heavily on the interview. Walking in without reviewing your DS-160 form, or memorizing scripted mock answers that sound artificial, can negatively impact your interview outcome."
  }
];

export function CommonMistakes() {
  const [activeNum, setActiveNum] = useState<string | null>("01");

  return (
    <section className="relative bg-[#0c0c0c] text-white px-8 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1350px] space-y-16">
        
        {/* Title */}
        <div className="text-left space-y-3 max-w-2xl">
          <span className="eyebrow block text-amber-500">Crucial Advice</span>
          <h2 className="display-md text-[clamp(1.8rem,4vw,3.2rem)] text-white font-semibold leading-tight">
            Avoid the Common Mistakes
          </h2>
          <p className="text-white/60 font-sans">
            Familiarize yourself with the pitfalls that frequently lead to visa processing delays or refusals.
          </p>
        </div>

        {/* 4 Interactive Visual Blocks */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {MISTAKES.map((m) => {
            const isActive = activeNum === m.num;
            return (
              <button
                key={m.num}
                type="button"
                onClick={() => setActiveNum(isActive ? null : m.num)}
                className={`text-left rounded-3xl p-6 border transition-all duration-500 cursor-pointer flex flex-col justify-between min-h-[260px] ${
                  isActive
                    ? "bg-[#161616] border-amber-500/60 shadow-lg scale-[1.01]"
                    : "bg-transparent border-white/10 hover:border-white/20 hover:bg-white/2"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-mono font-black opacity-30">
                      {m.num}
                    </span>
                    <AlertTriangle className={`h-4.5 w-4.5 ${isActive ? "text-amber-500" : "text-white/40"}`} />
                  </div>
                  <h3 className="text-base font-extrabold uppercase tracking-wide leading-tight">
                    {m.title}
                  </h3>
                  <p className="text-xs text-white/70 font-sans leading-relaxed">
                    {m.summary}
                  </p>
                </div>

                {/* Animated expandable detail */}
                <div className={`transition-all duration-500 overflow-hidden text-xs font-sans text-white/50 leading-relaxed pt-4 border-t border-white/5 mt-4 ${
                  isActive ? "max-h-[140px] opacity-100" : "max-h-0 opacity-0 pt-0 border-t-0 mt-0"
                }`}>
                  {m.details}
                </div>
              </button>
            );
          })}
        </div>

        {/* Ending Notice & CTA */}
        <div className="border-t border-white/10 pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left font-sans">
            <h4 className="text-lg font-bold text-white">Preparation matters.</h4>
            <p className="text-sm text-white/50 mt-1">Reviewing your profile details before scheduling booking appointments leads to greater confidence.</p>
          </div>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-consultation"))}
            className="inline-flex justify-center items-center gap-2 rounded-full bg-white text-black px-8 py-4 text-[0.68rem] font-bold uppercase tracking-[0.2em] transition-opacity duration-300 hover:opacity-90 cursor-pointer"
          >
            Talk to an Expert
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
