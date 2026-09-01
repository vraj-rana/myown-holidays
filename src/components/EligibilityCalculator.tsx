import { useState } from "react";
import { ArrowRight, ArrowLeft, CheckCircle2, AlertCircle, FileText, Calendar, GraduationCap } from "lucide-react";

type FormState = {
  destination: string;
  purpose: string;
  education: string;
  experience: string;
  language: string;
};

const COUNTRIES = [
  "Canada", "United Kingdom", "United States", "Germany", "Japan", "Australia", "Singapore", "Dubai"
];

export function EligibilityCalculator() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>({
    destination: "",
    purpose: "",
    education: "",
    experience: "",
    language: ""
  });

  const [score, setScore] = useState<number | null>(null);
  const [recommendation, setRecommendation] = useState("");

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      calculateResult();
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const calculateResult = () => {
    let finalScore = 60; // Base score

    // Education weight
    if (form.education === "master") finalScore += 20;
    else if (form.education === "bachelor") finalScore += 15;
    else finalScore += 5;

    // Experience weight
    if (form.experience === "6plus") finalScore += 20;
    else if (form.experience === "3to5") finalScore += 12;
    else finalScore += 4;

    // Language weight
    if (form.language === "advanced") finalScore += 10;
    else if (form.language === "intermediate") finalScore += 6;
    else finalScore += 2;

    // Cap at 100
    finalScore = Math.min(100, finalScore);
    setScore(finalScore);

    // Determine recommendations
    let path = "";
    if (form.purpose === "work") {
      path = finalScore >= 80 ? "Premium Skilled Worker Route (Direct PR)" : "Standard Professional Visa Stream";
    } else if (form.purpose === "study") {
      path = "University Sponsored Student Pathway";
    } else if (form.purpose === "residency") {
      path = finalScore >= 85 ? "Federal Express Entry Route" : "Provincial Nominee Stream";
    } else {
      path = "Standard Fast-Track Tourist/Business Entry";
    }
    setRecommendation(path);
    setStep(4);
  };

  const isStepValid = () => {
    if (step === 1) return form.destination !== "" && form.purpose !== "";
    if (step === 2) return form.education !== "" && form.experience !== "";
    if (step === 3) return form.language !== "";
    return true;
  };

  const resetCalculator = () => {
    setForm({
      destination: "",
      purpose: "",
      education: "",
      experience: "",
      language: ""
    });
    setScore(null);
    setRecommendation("");
    setStep(1);
  };

  return (
    <div className="glassmorphic rounded-3xl p-6 md:p-10 hover-glow w-full max-w-3xl mx-auto my-16">
      <div className="flex items-center justify-between border-b border-border/40 pb-6 mb-8">
        <div>
          <span className="eyebrow">Advisor Tool</span>
          <h3 className="display-md text-2xl mt-1">Visa Route Evaluator</h3>
        </div>
        {step < 4 && (
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Step {step} of 3
          </span>
        )}
      </div>

      {/* Step 1: Destination & Purpose */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="grid gap-4">
            <label className="text-xs font-bold uppercase tracking-wider text-foreground/75">
              Where would you like to relocate?
            </label>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {COUNTRIES.map((country) => (
                <button
                  key={country}
                  type="button"
                  onClick={() => setForm({ ...form, destination: country })}
                  className={`rounded-2xl border p-4 text-center text-sm font-semibold transition-all duration-300 ${
                    form.destination === country
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background/30 hover:border-foreground/30"
                  }`}
                >
                  {country}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <label className="text-xs font-bold uppercase tracking-wider text-foreground/75">
              What is your primary relocation goal?
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { id: "work", title: "Professional Employment", desc: "For career advancement and overseas job placements." },
                { id: "study", title: "Higher Education", desc: "Relocating for Masters, Bachelors or Research Degrees." },
                { id: "residency", title: "Permanent Residency", desc: "Long-term migration and settlement options." },
                { id: "tourism", title: "Tourism & Short visits", desc: "Short stays, leisure, business meetings, or explorer visa." }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setForm({ ...form, purpose: item.id })}
                  className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                    form.purpose === item.id
                      ? "border-primary bg-primary/10"
                      : "border-border bg-background/30 hover:border-foreground/20"
                  }`}
                >
                  <p className="font-semibold text-sm">{item.title}</p>
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Education & Experience */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="grid gap-4">
            <label className="text-xs font-bold uppercase tracking-wider text-foreground/75">
              What is your highest academic credential?
            </label>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { id: "highschool", title: "Secondary School" },
                { id: "bachelor", title: "Bachelor's Degree" },
                { id: "master", title: "Master's / Ph.D." }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setForm({ ...form, education: item.id })}
                  className={`rounded-2xl border p-4 text-center text-sm font-semibold transition-all duration-300 ${
                    form.education === item.id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background/30 hover:border-foreground/30"
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <label className="text-xs font-bold uppercase tracking-wider text-foreground/75">
              How many years of skilled professional experience do you possess?
            </label>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { id: "none", title: "0–2 Years" },
                { id: "3to5", title: "3–5 Years" },
                { id: "6plus", title: "6+ Years" }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setForm({ ...form, experience: item.id })}
                  className={`rounded-2xl border p-4 text-center text-sm font-semibold transition-all duration-300 ${
                    form.experience === item.id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background/30 hover:border-foreground/30"
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Language Ability */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="grid gap-4">
            <label className="text-xs font-bold uppercase tracking-wider text-foreground/75">
              Rate your English language proficiency
            </label>
            <div className="grid gap-4">
              {[
                { id: "basic", title: "General Proficiency", desc: "Able to communicate in everyday situations, basic understanding." },
                { id: "intermediate", title: "Professional Proficiency", desc: "Fluent, able to write business communication, lead work conversations." },
                { id: "advanced", title: "Fluent / Native Mastery", desc: "Absolute mastery, native pronunciation, or IELTS score equivalent to 8.0+." }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setForm({ ...form, language: item.id })}
                  className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                    form.language === item.id
                      ? "border-primary bg-primary/10"
                      : "border-border bg-background/30 hover:border-foreground/20"
                  }`}
                >
                  <p className="font-semibold text-sm">{item.title}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Calculator Result */}
      {step === 4 && score !== null && (
        <div className="text-center space-y-6">
          <div className="relative mx-auto h-28 w-28 grid place-items-center">
            {/* Simulated circular progress ring */}
            <div className="absolute inset-0 rounded-full border-[6px] border-border" />
            <div className="absolute inset-0 rounded-full border-[6px] border-primary border-t-transparent border-r-transparent animate-spin duration-[2000ms]" />
            <div className="z-10 text-center">
              <span className="display-md text-3xl">{score}%</span>
            </div>
          </div>

          <div className="max-w-md mx-auto space-y-2">
            <h4 className="display-md text-2xl">Relocation Probability</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Based on your credentials, we estimate a strong matching factor for relocation to <strong>{form.destination}</strong>.
            </p>
          </div>

          <div className="glassmorphic rounded-2xl p-5 text-left max-w-md mx-auto border border-border">
            <div className="flex gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-foreground/50">Recommended Visa Route</p>
                <p className="font-semibold text-sm text-foreground mt-1">{recommendation}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto pt-4">
            <a
              href="#contact"
              className="rounded-2xl bg-primary px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:opacity-90 transition-all duration-300"
            >
              Verify profile with advisor
            </a>
            <button
              type="button"
              onClick={resetCalculator}
              className="rounded-2xl border border-border bg-background px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] hover:bg-muted transition-all duration-300"
            >
              Recalculate path
            </button>
          </div>
        </div>
      )}

      {/* Footer Navigation Buttons */}
      {step < 4 && (
        <div className="flex justify-between border-t border-border/40 pt-6 mt-8">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-opacity hover:opacity-75 ${
              step === 1 ? "opacity-30 cursor-not-allowed" : ""
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={!isStepValid()}
            className={`inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-all duration-300 ${
              !isStepValid()
                ? "opacity-50 cursor-not-allowed bg-muted text-muted-foreground"
                : "hover:opacity-90"
            }`}
          >
            {step === 3 ? "Generate route" : "Next step"}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
