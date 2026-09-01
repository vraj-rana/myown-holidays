import { useState } from "react";
import { Compass, Users, Briefcase, HelpCircle, X, Check, ArrowRight } from "lucide-react";

interface PurposeCard {
  id: string;
  title: string;
  description: string;
  details: string[];
}

interface VisaPurposeSelectorProps {
  title: string;
  cards: PurposeCard[];
}

export function VisaPurposeSelector({ title, cards }: VisaPurposeSelectorProps) {
  const [activeCardId, setActiveCardId] = useState<string>("01");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  const icons: Record<string, React.ComponentType<any>> = {
    "01": Compass,
    "02": Users,
    "03": Briefcase
  };

  const handleQuizAnswer = (question: string, answer: string) => {
    setQuizAnswers((prev) => ({ ...prev, [question]: answer }));
    setQuizStep((prev) => prev + 1);
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setQuizStep(0);
  };

  return (
    <section className="relative bg-background px-8 py-20 md:px-12 md:py-28 border-t border-[#082052]/5">
      <div className="mx-auto max-w-[1350px] space-y-16">
        {/* Title */}
        <div className="text-left space-y-3 max-w-2xl">
          <span className="eyebrow block text-primary">Purpose of Travel</span>
          <h2 className="display-md text-[clamp(1.8rem,4vw,3rem)] text-[#082052] font-semibold">
            {title}
          </h2>
          <p className="text-muted-foreground font-sans">
            Choose the description that matches your plans to see what actions are covered.
          </p>
        </div>

        {/* 3 Columns Purpose Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = icons[card.id] || Compass;
            const isActive = activeCardId === card.id;

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveCardId(card.id)}
                className={`text-left rounded-3xl p-8 border transition-all duration-500 cursor-pointer ${
                  isActive
                    ? "bg-[#082052] text-[#F8F0E5] border-[#082052] shadow-lg scale-[1.02]"
                    : "bg-transparent text-[#082052] border-[#082052]/15 hover:border-[#082052]/30 hover:bg-[#082052]/5"
                }`}
              >
                <div className="space-y-6">
                  <div className={`inline-flex p-3.5 rounded-2xl ${isActive ? "bg-white/10 text-white" : "bg-[#082052]/5 text-[#082052]"}`}>
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                  <div>
                    <span className={`text-[0.62rem] font-bold tracking-wider uppercase block ${isActive ? "text-white/60" : "text-[#082052]/50"}`}>
                      Option {card.id}
                    </span>
                    <h3 className="text-2xl font-black tracking-wider uppercase mt-1 leading-none">
                      {card.title}
                    </h3>
                  </div>
                  <p className={`text-sm font-sans ${isActive ? "text-white/80" : "text-muted-foreground"}`}>
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Card Context Details */}
        {activeCardId && (
          <div className="bg-[#F8F0E5]/60 border border-[#082052]/10 rounded-3xl p-8 text-left animate-fade-in">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#082052] mb-4">
              Covered Activities for {cards.find(c => c.id === activeCardId)?.title}:
            </h4>
            <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {cards.find(c => c.id === activeCardId)?.details.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-[#082052]/80 leading-relaxed font-sans">
                  <Check className="h-4 w-4 text-green-600 shrink-0 mt-0.5" strokeWidth={3} />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Quiz Modal Trigger */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-[#082052]/10 pt-10">
          <div className="flex items-center gap-3 text-left">
            <HelpCircle className="h-6 w-6 text-[#082052]/60 shrink-0" />
            <div>
              <p className="text-sm font-bold text-[#082052]">Not sure which visa matches your travel profile?</p>
              <p className="text-xs text-muted-foreground font-sans">Take our simple 3-step assistant quiz.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              resetQuiz();
              setIsModalOpen(true);
            }}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#082052] border border-[#082052]/25 rounded-full px-6 py-3.5 hover:bg-[#082052] hover:text-[#F8F0E5] transition-all cursor-pointer"
          >
            Find My Visa
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Modal Questionnaire */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
            <div className="bg-card border border-border w-full max-w-lg rounded-3xl shadow-2xl p-8 relative max-h-[90vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              {quizStep === 0 && (
                <div className="text-left space-y-6">
                  <div className="space-y-2">
                    <span className="eyebrow text-[#082052] block">Step 1 of 3</span>
                    <h3 className="display-md text-2xl text-[#082052] font-semibold">What is the primary motive of your US trip?</h3>
                  </div>
                  <div className="grid gap-3">
                    <button
                      type="button"
                      onClick={() => handleQuizAnswer("motive", "Tourism")}
                      className="w-full text-left rounded-2xl border border-border p-4 hover:bg-[#082052]/5 hover:border-[#082052]/40 transition-all font-sans font-semibold text-sm text-[#082052]"
                    >
                      Leisure, Holiday, Sightseeing, or Family Visit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuizAnswer("motive", "Business")}
                      className="w-full text-left rounded-2xl border border-border p-4 hover:bg-[#082052]/5 hover:border-[#082052]/40 transition-all font-sans font-semibold text-sm text-[#082052]"
                    >
                      Meetings, Negotiations, Conventions, or Conferences
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuizAnswer("motive", "Other")}
                      className="w-full text-left rounded-2xl border border-border p-4 hover:bg-[#082052]/5 hover:border-[#082052]/40 transition-all font-sans font-semibold text-sm text-[#082052]"
                    >
                      Employment, Long-term study, or Transit
                    </button>
                  </div>
                </div>
              )}

              {quizStep === 1 && (
                <div className="text-left space-y-6">
                  <div className="space-y-2">
                    <span className="eyebrow text-[#082052] block">Step 2 of 3</span>
                    <h3 className="display-md text-2xl text-[#082052] font-semibold">What is your planned duration of stay?</h3>
                  </div>
                  <div className="grid gap-3">
                    <button
                      type="button"
                      onClick={() => handleQuizAnswer("duration", "Short")}
                      className="w-full text-left rounded-2xl border border-border p-4 hover:bg-[#082052]/5 hover:border-[#082052]/40 transition-all font-sans font-semibold text-sm text-[#082052]"
                    >
                      Less than 180 days (6 months)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuizAnswer("duration", "Long")}
                      className="w-full text-left rounded-2xl border border-border p-4 hover:bg-[#082052]/5 hover:border-[#082052]/40 transition-all font-sans font-semibold text-sm text-[#082052]"
                    >
                      More than 180 days
                    </button>
                  </div>
                </div>
              )}

              {quizStep === 2 && (
                <div className="text-left space-y-6">
                  <div className="space-y-2">
                    <span className="eyebrow text-[#082052] block">Step 3 of 3</span>
                    <h3 className="display-md text-2xl text-[#082052] font-semibold">Do you currently hold an active US Visa?</h3>
                  </div>
                  <div className="grid gap-3">
                    <button
                      type="button"
                      onClick={() => handleQuizAnswer("existing", "No")}
                      className="w-full text-left rounded-2xl border border-border p-4 hover:bg-[#082052]/5 hover:border-[#082052]/40 transition-all font-sans font-semibold text-sm text-[#082052]"
                    >
                      No, applying for the first time or renewal from scratch
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuizAnswer("existing", "Yes")}
                      className="w-full text-left rounded-2xl border border-border p-4 hover:bg-[#082052]/5 hover:border-[#082052]/40 transition-all font-sans font-semibold text-sm text-[#082052]"
                    >
                      Yes, looking to renew my existing active/expired visa
                    </button>
                  </div>
                </div>
              )}

              {quizStep === 3 && (
                <div className="text-left space-y-6 animate-scale-in">
                  <div className="space-y-2">
                    <span className="eyebrow text-green-600 block">Assessment Result</span>
                    <h3 className="display-md text-2xl text-[#082052] font-semibold">Recommended Visa: B1/B2 Visitor Visa</h3>
                  </div>
                  
                  <div className="p-5 rounded-2xl bg-[#082052]/5 border border-[#082052]/10 space-y-4">
                    <p className="text-sm font-sans text-[#082052]/80 leading-relaxed">
                      {quizAnswers.motive === "Other" || quizAnswers.duration === "Long" ? (
                        <span>
                          Based on your answers, a regular B1/B2 visitor visa may not suit your needs if you intend to study, work or reside in the US. However, for tourism, business visits, and general visits, the B1/B2 visitor visa is the correct category.
                        </span>
                      ) : (
                        <span>
                          Based on your details, the B1/B2 Visitor Visa is ideal for your trip. This covers tourism, family visits, business conferences, and contracts. It allows stays up to 180 days per entry.
                        </span>
                      )}
                    </p>
                    {quizAnswers.existing === "Yes" && (
                      <p className="text-xs text-muted-foreground font-sans">
                        💡 Since you hold an existing US Visa, you may be eligible for an Interview Waiver (Dropbox) program. We can assist you with your waiver verification.
                      </p>
                    )}
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 rounded-full bg-primary text-primary-foreground py-4 text-[0.68rem] font-bold uppercase tracking-[0.2em] transition-opacity duration-300 hover:opacity-90 cursor-pointer text-center"
                    >
                      Okay, Let's Prepare
                    </button>
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="rounded-full border border-border px-6 py-4 text-[0.68rem] font-bold uppercase tracking-[0.2em] hover:bg-[#082052]/5 transition-colors cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
