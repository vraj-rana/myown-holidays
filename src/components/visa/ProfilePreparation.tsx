import { useState } from "react";
import { ArrowRight, Sparkles, AlertTriangle, ShieldCheck } from "lucide-react";

interface PrepMetric {
  name: string;
  level: "High" | "Medium" | "Low";
  color: string;
  progress: number; // percentage width
}

interface ProfileGuide {
  metrics: PrepMetric[];
  tips: string[];
  recommendation: string;
}

const guides: Record<string, ProfileGuide> = {
  STUDENT: {
    metrics: [
      { name: "DOCUMENT PREPARATION", level: "High", color: "bg-red-500", progress: 90 },
      { name: "APPLICATION UNDERSTANDING", level: "Medium", color: "bg-amber-500", progress: 65 },
      { name: "INTERVIEW PREPARATION", level: "High", color: "bg-red-500", progress: 85 },
      { name: "TRAVEL PLANNING", level: "Medium", color: "bg-amber-500", progress: 55 }
    ],
    tips: [
      "Gather sponsor's bank statements and tax filings to prove financial coverage.",
      "Bring active college enrolment letters and marksheets as proof of current student status.",
      "Be ready to explain how your US stay fits into your semester breaks."
    ],
    recommendation: "Ensure your sponsor's financial profile is thoroughly documented, and prepare clear, consistent answers regarding your educational ties to your home country."
  },
  "SALARIED PROFESSIONAL": {
    metrics: [
      { name: "DOCUMENT PREPARATION", level: "High", color: "bg-red-500", progress: 85 },
      { name: "APPLICATION UNDERSTANDING", level: "Medium", color: "bg-amber-500", progress: 60 },
      { name: "INTERVIEW PREPARATION", level: "High", color: "bg-red-500", progress: 80 },
      { name: "TRAVEL PLANNING", level: "Low", color: "bg-green-500", progress: 40 }
    ],
    tips: [
      "Provide leaves authorization / No Objection Certificate (NOC) signed by HR.",
      "Have your salary account bank statements (last 6 months) and Form 16 ready.",
      "Prepare to describe your job role and tenure clearly during the interview."
    ],
    recommendation: "Focus on establishing strong professional roots in your home country with official employment record letters, leave approvals, and active tax filing documents."
  },
  "BUSINESS OWNER": {
    metrics: [
      { name: "DOCUMENT PREPARATION", level: "High", color: "bg-red-500", progress: 95 },
      { name: "APPLICATION UNDERSTANDING", level: "Medium", color: "bg-amber-500", progress: 70 },
      { name: "INTERVIEW PREPARATION", level: "High", color: "bg-red-500", progress: 75 },
      { name: "TRAVEL PLANNING", level: "Low", color: "bg-green-500", progress: 45 }
    ],
    tips: [
      "Prepare business registration licenses, GST registrations, and partnership agreements.",
      "Provide corporate tax filing reports and corporate bank ledger statements (6 months).",
      "Be ready to explain how your business will operate during your temporary absence."
    ],
    recommendation: "Focus extensively on documenting your business's financial viability, tax returns, and operational setup to establish your strong ties and capacity to self-sponsor."
  },
  "SELF-EMPLOYED": {
    metrics: [
      { name: "DOCUMENT PREPARATION", level: "High", color: "bg-red-500", progress: 90 },
      { name: "APPLICATION UNDERSTANDING", level: "High", color: "bg-red-500", progress: 80 },
      { name: "INTERVIEW PREPARATION", level: "High", color: "bg-red-500", progress: 85 },
      { name: "TRAVEL PLANNING", level: "Medium", color: "bg-amber-500", progress: 60 }
    ],
    tips: [
      "Gather active client agreements, project logs, or freelancing portals proofs.",
      "Compile signed and stamped personal bank statement histories and tax filings.",
      "Prepare a brief, clear explanation of your freelancing or consultancy model."
    ],
    recommendation: "Focus on proving consistent client work, active revenue generation, and structured professional records in your home country to establish strong ties."
  },
  RETIRED: {
    metrics: [
      { name: "DOCUMENT PREPARATION", level: "Medium", color: "bg-amber-500", progress: 60 },
      { name: "APPLICATION UNDERSTANDING", level: "Low", color: "bg-green-500", progress: 35 },
      { name: "INTERVIEW PREPARATION", level: "High", color: "bg-red-500", progress: 75 },
      { name: "TRAVEL PLANNING", level: "Medium", color: "bg-amber-500", progress: 50 }
    ],
    tips: [
      "Provide pension payment orders (PPO) or pension account statements.",
      "Compile proof of savings, fixed deposits, or rental income properties.",
      "Highlight travel motives (e.g. visiting grandchildren, tourism)."
    ],
    recommendation: "Focus on presenting your passive retirement income streams, properties, and family details clearly. Focus on explaining your travel plans and return schedule."
  }
};

export function ProfilePreparation() {
  const [profile, setProfile] = useState<string>("SALARIED PROFESSIONAL");
  const guide = guides[profile] || guides["SALARIED PROFESSIONAL"];

  return (
    <section className="relative bg-background px-8 py-20 md:px-12 md:py-28 border-t border-[#082052]/5">
      <div className="mx-auto max-w-[1350px] space-y-12">
        {/* Header */}
        <div className="text-left space-y-3 max-w-2xl">
          <span className="eyebrow block text-primary">Preparation Assist</span>
          <h2 className="display-md text-[clamp(1.8rem,4vw,3rem)] text-[#082052] font-semibold">
            Let's Make Your Preparation Personal.
          </h2>
          <p className="text-muted-foreground font-sans">
            Tell us a little about yourself and we'll show you where to focus.
          </p>
        </div>

        {/* Profile Grid Buttons */}
        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 text-left">
          {Object.keys(guides).map((p) => {
            const isSelected = p === profile;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setProfile(p)}
                className={`rounded-2xl p-4 border transition-all duration-300 text-left cursor-pointer ${
                  isSelected
                    ? "bg-[#082052] text-[#F8F0E5] border-[#082052] shadow-md"
                    : "bg-transparent text-[#082052] border-[#082052]/15 hover:border-[#082052]/30 hover:bg-[#082052]/5"
                }`}
              >
                <span className="text-[0.62rem] font-bold tracking-wider opacity-60 uppercase block">
                  Profile
                </span>
                <span className="text-xs font-black tracking-wide uppercase block mt-1">
                  {p.replace(" PROFESSIONAL", "")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Preparation Guide Card Panel */}
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-start pt-4 text-left">
          
          {/* Left: Metric progress bars */}
          <div className="bg-[#F8F0E5]/50 border border-[#082052]/10 rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <span className="eyebrow text-primary">Your Preparation Guide</span>
              <h3 className="text-xl font-bold text-[#082052] mt-1 uppercase">
                Focus Areas for {profile}
              </h3>
            </div>

            <div className="space-y-6 font-sans">
              {guide.metrics.map((metric, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-baseline text-xs font-bold tracking-wider text-[#082052]/80">
                    <span>{metric.name}</span>
                    <span className="flex items-center gap-1.5 font-bold uppercase">
                      <span className={`h-2 w-2 rounded-full ${metric.color}`} />
                      Focus: {metric.level}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-[#082052]/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${metric.color} transition-all duration-[1000ms] ease-cinema`}
                      style={{ width: `${metric.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-[#082052]/5 border border-[#082052]/10 flex items-start gap-3 mt-6">
              <ShieldCheck className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground font-sans leading-relaxed">
                <strong>Our approach:</strong> This dashboard identifies documents and interview areas that traditionally receive scrutiny. It is meant to guide your priorities, not predict outcomes.
              </p>
            </div>
          </div>

          {/* Right: Personal Tips and Advice */}
          <div className="space-y-6">
            <div className="bg-white border border-[#082052]/10 rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-amber-600">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <h4 className="text-sm font-bold uppercase tracking-wider">Key Tips</h4>
              </div>
              <ul className="space-y-4 font-sans text-sm text-[#082052]/80 leading-relaxed">
                {guide.tips.map((tip, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="font-bold text-[#082052]/40 shrink-0">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#082052]/10 rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-[#082052]">
                <Sparkles className="h-5 w-5 shrink-0" />
                <h4 className="text-sm font-bold uppercase tracking-wider">Recommendation</h4>
              </div>
              <p className="text-sm font-sans text-muted-foreground leading-relaxed">
                {guide.recommendation}
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-consultation"))}
                className="inline-flex justify-center items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 text-[0.68rem] font-bold uppercase tracking-[0.2em] transition-opacity duration-300 hover:opacity-90 cursor-pointer"
              >
                Talk to an Expert
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
