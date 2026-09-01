import { useState } from "react";
import { Users, CheckCircle, ArrowRight, RefreshCw, MessageSquare } from "lucide-react";

interface Question {
  id: number;
  text: string;
  options: string[];
  guidance: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "What is the purpose of your trip to the USA?",
    options: [
      "I am traveling for a 2-week vacation to explore NYC and Washington DC.",
      "I want to see if I can find some business work opportunities or temporary jobs.",
      "I don't have a plan yet, just going to travel around indefinitely."
    ],
    guidance: "Keep your answer clear, truthful, and consistent with the information in your DS-160. Specify your primary cities and duration. Avoid mentioning looking for employment, as B1/B2 visas do not permit work."
  },
  {
    id: 2,
    text: "How long do you plan to stay in the United States?",
    options: [
      "Exactly 16 days. I have planned my return flight for September 24th.",
      "Maybe 5 or 6 months, depending on how I like it there.",
      "I will stay as long as the border officer allows me to enter."
    ],
    guidance: "Always state a specific, logical duration that matches your travel plans and leave approval. Stating a long or indefinite period (like 6 months) without strong justification may raise concerns about your intent to return."
  },
  {
    id: 3,
    text: "What do you do for a living in your home country?",
    options: [
      "I work as a Senior Software Engineer at TechCorp. I have leave approval for this trip.",
      "I am currently unemployed but planning to start a new job when I return.",
      "I do some freelance gigs here and there, nothing permanent."
    ],
    guidance: "State your official designation and company clearly. Be ready to explain your job role simply. Having stable employment in your home country is one of the strongest proofs of ties to return."
  },
  {
    id: 4,
    text: "Who is travelling with you on this trip?",
    options: [
      "I am traveling alone. My family is staying here.",
      "I am traveling with my spouse. We are going for our anniversary.",
      "I am traveling with a group of friends I met online."
    ],
    guidance: "Be honest. If you are traveling alone, state it simply. If traveling with family, ensure your DS-160 forms are linked or submitted together. Consular officers look for consistency."
  },
  {
    id: 5,
    text: "Who is paying for your trip expenses?",
    options: [
      "I am sponsoring my own trip. I have saved funds in my bank account.",
      "My company is covering the conference cost, and I am covering my personal stay.",
      "A relative in the US is going to cover all my accommodation and ticket fees."
    ],
    guidance: "State the sponsor clearly. If self-sponsored, be ready to prove sufficient bank balance. If sponsored by relatives, be ready to show their invitation and support capacity, but remember that proving self-dependence is generally favorable."
  },
  {
    id: 6,
    text: "Do you have family or close relatives residing in the USA?",
    options: [
      "Yes, my brother lives in Boston on an H-1B visa. I will visit him for 4 days.",
      "No, I do not have any immediate family in the USA.",
      "Yes, I have some distant cousins but I don't know where they live."
    ],
    guidance: "Always declare immediate family members (parents, siblings, children, spouse) truthfully, as they are easily verified through records. Failing to disclose immediate relatives in the US is a major mistake that can lead to refusal."
  }
];

export function InterviewSimulator() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [typedResponse, setTypedResponse] = useState("");
  const [checked, setChecked] = useState(false);

  const question = QUESTIONS[currentIdx];

  const handleOptionSelect = (opt: string) => {
    setSelectedOpt(opt);
  };

  const handleCheck = () => {
    setChecked(true);
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setTypedResponse("");
    setChecked(false);
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      // Loop back or reset
      setCurrentIdx(0);
    }
  };

  return (
    <section className="relative bg-background px-8 py-20 md:px-12 md:py-28 border-t border-[#082052]/5">
      <div className="mx-auto max-w-[1350px] grid gap-12 lg:grid-cols-[1fr_1.2fr] items-center">
        
        {/* Left column: Context */}
        <div className="text-left space-y-6 lg:max-w-md rise">
          <span className="eyebrow block text-primary">Interview Simulator</span>
          <h2 className="display-md text-[clamp(1.8rem,4vw,3rem)] text-[#082052] font-semibold">
            Walk In Prepared.
          </h2>
          <p className="text-muted-foreground font-sans">
            Rehearse typical consular interview questions to practice clear, direct, and honest responses.
          </p>

          <div className="p-4 rounded-xl bg-[#082052]/5 border border-[#082052]/10 space-y-2 font-sans text-xs text-[#082052]/70 leading-relaxed">
            <span className="font-bold uppercase tracking-wider block">Simulator Rules</span>
            <p>1. Avoid memorized or unnaturally formal answers.</p>
            <p>2. Keep answers brief (typically 1–2 sentences).</p>
            <p>3. Always align replies with your written DS-160 details.</p>
          </div>
        </div>

        {/* Right column: Interactive Quiz Frame */}
        <div className="bg-white border border-[#082052]/12 rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col justify-between min-h-[460px] text-left">
          
          <div className="space-y-6">
            {/* Officer Header */}
            <div className="flex items-center gap-3 border-b border-border pb-4">
              <div className="h-10 w-10 rounded-full bg-[#082052] flex items-center justify-center text-white">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#082052] block">
                  Visa Consular Officer
                </span>
                <span className="text-[0.62rem] text-muted-foreground font-sans block">
                  Window {12 + currentIdx} • Interview Station
                </span>
              </div>
            </div>

            {/* Officer's Question Bubble */}
            <div className="space-y-2">
              <span className="text-[0.62rem] font-bold uppercase tracking-wider text-[#082052]/40">
                Question {currentIdx + 1} of {QUESTIONS.length}
              </span>
              <div className="bg-[#082052]/5 border border-[#082052]/10 rounded-2xl p-5 flex items-start gap-3">
                <MessageSquare className="h-5 w-5 text-[#082052] shrink-0 mt-0.5" />
                <h3 className="text-base sm:text-lg font-bold text-[#082052] leading-snug">
                  "{question.text}"
                </h3>
              </div>
            </div>

            {/* Option select / Text Input */}
            <div className="space-y-3 pt-2">
              <span className="text-[0.62rem] font-bold uppercase tracking-wider text-[#082052]/40 block">
                Select your response approach
              </span>
              
              <div className="grid gap-2 font-sans">
                {question.options.map((opt, idx) => {
                  const isChosen = selectedOpt === opt;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={checked}
                      onClick={() => handleOptionSelect(opt)}
                      className={`w-full text-left rounded-xl p-3.5 border transition-all text-xs sm:text-sm cursor-pointer ${
                        isChosen
                          ? "bg-[#082052] border-[#082052] text-[#F8F0E5] font-semibold"
                          : "bg-transparent border-[#082052]/10 hover:border-[#082052]/30 text-[#082052]/80 hover:bg-[#082052]/5"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Free text custom answer input */}
              <div className="pt-2">
                <textarea
                  placeholder="Or, draft your own response here (optional)..."
                  value={typedResponse}
                  disabled={checked}
                  onChange={(e) => {
                    setTypedResponse(e.target.value);
                    setSelectedOpt(null);
                  }}
                  className="w-full h-16 rounded-xl border border-border p-3 text-xs sm:text-sm outline-none resize-none font-sans focus:border-[#082052]/30 text-foreground"
                />
              </div>
            </div>
          </div>

          {/* Reveal feedback & guidance */}
          {checked && (
            <div className="mt-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-left font-sans text-xs sm:text-sm text-amber-800 leading-relaxed animate-fade-in">
              <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider mb-2 text-amber-900">
                <CheckCircle className="h-4.5 w-4.5" /> Officer Guidance:
              </div>
              <p>{question.guidance}</p>
            </div>
          )}

          {/* Control Buttons */}
          <div className="mt-8 flex justify-end gap-3 border-t border-border pt-4">
            {!checked ? (
              <button
                type="button"
                disabled={!selectedOpt && !typedResponse.trim()}
                onClick={handleCheck}
                className="rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-opacity duration-300 hover:opacity-90 disabled:opacity-30 cursor-pointer"
              >
                Check My Approach →
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-opacity duration-300 hover:opacity-90 cursor-pointer"
              >
                {currentIdx < QUESTIONS.length - 1 ? "Next Question" : "Restart Simulator"}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
