import { useEffect, useRef, useState } from "react";
import { Compass, FileText, CheckCircle, Award, Info, Calendar } from "lucide-react";
import { DestinationData } from "@/data/destinations/types";
import { scrollToTarget } from "@/lib/scrollTo";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface DestinationJourneyStackProps {
  data: DestinationData;
}

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  "01": Compass,
  "02": FileText,
  "03": CheckCircle,
  "04": Calendar,
  "05": Award,
};

const animationStyles = `
@keyframes stamp-down {
  0% { transform: scale(2.2) rotate(15deg); opacity: 0; }
  15% { transform: scale(1) rotate(-5deg); opacity: 1; }
  80% { transform: scale(1) rotate(-5deg); opacity: 1; }
  100% { transform: scale(1) rotate(-5deg); opacity: 0; }
}
@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-6px) rotate(3deg); }
}
@keyframes pencil {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  50% { transform: translate(-3px, 3px) rotate(-4deg); }
}
@keyframes bubble {
  0%, 100% { transform: scale(0.96); opacity: 0.7; }
  50% { transform: scale(1.04); opacity: 1; }
}
@keyframes floating-bubble {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-4px); }
}
`;

function renderIllustration(stepNumber: string) {
  if (stepNumber === "01") {
    return (
      <svg
        className="w-28 h-28 sm:w-36 sm:h-36"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Document Base */}
        <rect
          x="20"
          y="10"
          width="60"
          height="80"
          rx="8"
          fill="white"
          stroke="#082052"
          strokeWidth="2.5"
        />
        {/* Avatar Circle */}
        <circle cx="38" cy="32" r="10" fill="#F8F0E5" stroke="#082052" strokeWidth="2" />
        {/* Smile */}
        <path
          d="M34 34C35.5 36 39.5 36 41 34"
          stroke="#082052"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Profile text lines */}
        <line
          x1="54"
          y1="28"
          x2="72"
          y2="28"
          stroke="#082052"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="54"
          y1="36"
          x2="67"
          y2="36"
          stroke="#082052"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="30"
          y1="56"
          x2="70"
          y2="56"
          stroke="#082052"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="30"
          y1="66"
          x2="60"
          y2="66"
          stroke="#082052"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="30"
          y1="76"
          x2="50"
          y2="76"
          stroke="#082052"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Magnifying Glass (Animated Floating) */}
        <g
          className="animate-[float_4s_ease-in-out_infinite]"
          style={{ transformOrigin: "60px 48px" }}
        >
          <circle
            cx="60"
            cy="48"
            r="9"
            fill="white"
            stroke="#560591"
            strokeWidth="2.5"
            fillOpacity="0.4"
          />
          <line
            x1="66.5"
            y1="54.5"
            x2="76"
            y2="64"
            stroke="#560591"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (stepNumber === "02") {
    return (
      <svg
        className="w-28 h-28 sm:w-36 sm:h-36"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Folder Back */}
        <path
          d="M12 78V25C12 22 15 19 18 19H38L44 26H82C85 26 88 29 88 32V78C88 81 85 84 82 84H18C15 84 12 81 12 78Z"
          fill="#F8F0E5"
          stroke="#082052"
          strokeWidth="2.5"
        />
        {/* Document sliding inside */}
        <g
          className="animate-[float_3.5s_ease-in-out_infinite]"
          style={{ transformOrigin: "50px 45px" }}
        >
          <rect
            x="25"
            y="14"
            width="50"
            height="60"
            rx="4"
            fill="white"
            stroke="#082052"
            strokeWidth="2"
          />
          <line x1="33" y1="26" x2="67" y2="26" stroke="#082052" strokeWidth="2" />
          <line x1="33" y1="36" x2="67" y2="36" stroke="#082052" strokeWidth="2" />
          <line x1="33" y1="46" x2="57" y2="46" stroke="#082052" strokeWidth="2" />
          {/* Checkmark */}
          <path
            d="M35 56L40 61L55 48"
            stroke="#10B981"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        {/* Folder Front Cover */}
        <path
          d="M12 38V78C12 81 15 84 18 84H82C85 84 88 81 88 78V38H12Z"
          fill="#082052"
          fillOpacity="0.06"
          stroke="#082052"
          strokeWidth="2.5"
        />
      </svg>
    );
  }

  if (stepNumber === "03") {
    return (
      <svg
        className="w-28 h-28 sm:w-36 sm:h-36"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Document Sheet */}
        <rect
          x="25"
          y="10"
          width="50"
          height="76"
          rx="6"
          fill="white"
          stroke="#082052"
          strokeWidth="2.5"
        />
        {/* Form lines */}
        <line
          x1="35"
          y1="24"
          x2="65"
          y2="24"
          stroke="#082052"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="35"
          y1="34"
          x2="55"
          y2="34"
          stroke="#082052"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="35"
          y1="44"
          x2="60"
          y2="44"
          stroke="#082052"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="35"
          y1="54"
          x2="50"
          y2="54"
          stroke="#082052"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Signature Line */}
        <line
          x1="35"
          y1="66"
          x2="65"
          y2="66"
          stroke="#560591"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />

        {/* Pen (Animated writing) */}
        <g
          className="animate-[pencil_2.5s_ease-in-out_infinite]"
          style={{ transformOrigin: "60px 65px" }}
        >
          {/* Pen Body */}
          <path
            d="M58 55L72 32C73 30 76 30 78 32C80 34 80 37 78 39L64 62L58 55Z"
            fill="#560591"
            stroke="#082052"
            strokeWidth="1.5"
          />
          {/* Pen Nib */}
          <path d="M58 55L55 65L64 62L58 55Z" fill="#F8F0E5" stroke="#082052" strokeWidth="1.5" />
          {/* Nib Tip */}
          <path d="M55 65L57 63L59 64L55 65Z" fill="#082052" />
        </g>
      </svg>
    );
  }

  if (stepNumber === "04") {
    return (
      <svg
        className="w-28 h-28 sm:w-36 sm:h-36"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Desk / Counter Base */}
        <rect
          x="5"
          y="75"
          width="90"
          height="15"
          rx="3"
          fill="#F8F0E5"
          stroke="#082052"
          strokeWidth="2.5"
        />

        {/* Glass Window frame */}
        <rect
          x="47"
          y="10"
          width="6"
          height="65"
          fill="#560591"
          fillOpacity="0.1"
          stroke="#560591"
          strokeWidth="2"
        />
        {/* Speaker grid circles on glass */}
        <circle cx="50" cy="40" r="3" fill="none" stroke="#560591" strokeWidth="1.5" />
        <circle cx="50" cy="40" r="1" fill="#560591" />

        {/* Consular / Centre Officer (Left Side) */}
        <g
          className="animate-[floating-bubble_4s_ease-in-out_infinite]"
          style={{ transformOrigin: "30px 42px" }}
        >
          {/* Body shoulders */}
          <path
            d="M15 75C15 63 22 55 30 55C38 55 45 63 45 75H15Z"
            fill="#082052"
            stroke="#082052"
            strokeWidth="2"
          />
          {/* Head */}
          <circle cx="30" cy="42" r="10" fill="white" stroke="#082052" strokeWidth="2" />
          {/* Hair/Cap outline */}
          <path
            d="M20 40C20 32 40 32 40 40"
            stroke="#082052"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Glasses */}
          <rect x="23" y="39" width="5" height="3" rx="0.5" stroke="#082052" strokeWidth="1.2" />
          <rect x="32" y="39" width="5" height="3" rx="0.5" stroke="#082052" strokeWidth="1.2" />
          <line x1="28" y1="41" x2="32" y2="41" stroke="#082052" strokeWidth="1.2" />
        </g>

        {/* Applicant (Right Side) */}
        <g
          className="animate-[floating-bubble_3s_ease-in-out_infinite]"
          style={{ transformOrigin: "70px 44px" }}
        >
          {/* Body shoulders */}
          <path
            d="M55 75C55 64 62 57 70 57C78 57 85 64 85 75H55Z"
            fill="white"
            stroke="#560591"
            strokeWidth="2"
          />
          {/* Head */}
          <circle cx="70" cy="44" r="10" fill="white" stroke="#560591" strokeWidth="2" />
          {/* Smile */}
          <path
            d="M67 47C68.5 49 71.5 49 73 47"
            stroke="#560591"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>

        {/* Speaking Dialogue Wave */}
        <g
          className="animate-[bubble_1.8s_ease-in-out_infinite]"
          style={{ transformOrigin: "50px 30px" }}
        >
          <circle cx="43" cy="28" r="2" fill="#560591" fillOpacity="0.6" />
          <circle cx="50" cy="24" r="3" fill="#560591" fillOpacity="0.4" />
          <circle cx="57" cy="28" r="2" fill="#560591" fillOpacity="0.6" />
        </g>
      </svg>
    );
  }

  if (stepNumber === "05") {
    return (
      <svg
        className="w-28 h-28 sm:w-36 sm:h-36"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Passport Booklet */}
        <rect
          x="25"
          y="16"
          width="50"
          height="68"
          rx="6"
          fill="#082052"
          stroke="#082052"
          strokeWidth="2.5"
        />
        {/* Passport gold crest decoration */}
        <circle
          cx="50"
          cy="44"
          r="9"
          fill="none"
          stroke="#F8F0E5"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <path d="M50 38V50M44 44H56" stroke="#F8F0E5" strokeWidth="1.5" />
        <text
          x="50"
          y="70"
          fill="#F8F0E5"
          fontSize="4.5"
          fontWeight="bold"
          fontFamily="monospace"
          textAnchor="middle"
          letterSpacing="1"
        >
          PASSPORT
        </text>

        {/* Stamping Action Seal */}
        <g
          className="animate-[stamp-down_3s_ease-out_infinite]"
          style={{ transformOrigin: "50px 44px" }}
        >
          <rect
            x="29"
            y="32"
            width="42"
            height="24"
            rx="4"
            fill="white"
            stroke="#10B981"
            strokeWidth="3"
          />
          <text
            x="50"
            y="44"
            fill="#10B981"
            fontSize="5"
            fontWeight="bold"
            fontFamily="monospace"
            textAnchor="middle"
            letterSpacing="0.5"
          >
            APPROVED
          </text>
          <path d="M35 50H65" stroke="#10B981" strokeWidth="1" strokeDasharray="2 2" />
        </g>
      </svg>
    );
  }

  return null;
}

export function DestinationJourneyStack({ data }: DestinationJourneyStackProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState(0);
  const [openMobileStep, setOpenMobileStep] = useState<string | null>("01");
  const steps = data.journey.steps;

  useEffect(() => {
    if (reducedMotion) return;
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const viewHeight = window.innerHeight;

        const totalScrollable = Math.max(1, rect.height - viewHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / totalScrollable));
        const position = progress * Math.max(0, steps.length - 1);
        setActiveStep(Math.round(position));

        cardRefs.current.forEach((card, index) => {
          if (!card) return;
          const diff = index - position;
          const older = diff < 0;
          const opacity = older ? Math.max(0, 1 + diff * 0.4) : Math.max(0, 1 - diff * 0.55);
          const scale = older ? Math.max(0.7, 1 + diff * 0.08) : Math.max(0.7, 1 - diff * 0.05);
          const y = older ? diff * 120 : diff * 20;
          const rotate = older ? diff * 8 : diff;
          card.style.transform = `translate3d(0, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`;
          card.style.opacity = String(opacity);
          card.style.zIndex = String(50 - Math.round(Math.abs(diff) * 10));
          card.style.pointerEvents = index === Math.round(position) ? "auto" : "none";
        });
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [steps.length, reducedMotion]);

  if (reducedMotion) {
    return (
      <section
        id="journey-stack"
        className="bg-background px-6 py-16 text-[#082052]"
        data-nav-theme="light"
      >
        <h2 className="text-3xl font-semibold font-display">{data.journey.title}</h2>
        <p className="mt-3">{data.journey.subtitle}</p>
        <ol className="mt-8 grid gap-4">
          {steps.map((step) => (
            <li key={step.number} className="rounded-2xl border border-[#082052]/15 p-5">
              <h3 className="font-bold">
                {step.number} · {step.title}
              </h3>
              <p className="mt-2">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <div
      ref={containerRef}
      id="journey-stack"
      data-nav-theme="light"
      className="relative w-full h-auto lg:h-[450vh] bg-background"
    >
      <style>{animationStyles}</style>

      {/* Background Mesh Accent Pop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(86,5,145,0.035)_0%,transparent_50%)] pointer-events-none" />

      {/* Sticky Frame */}
      <div className="relative lg:sticky top-0 lg:h-screen h-auto w-full flex items-center overflow-visible lg:overflow-hidden px-8 md:px-12 py-12 lg:py-0 relative z-10">
        <div className="mx-auto max-w-[1350px] w-full grid gap-12 lg:grid-cols-[0.8fr_1.2fr] items-center">
          {/* Left Panel: Stepper indices */}
          <div className="text-left space-y-6 lg:max-w-md rise">
            <div className="space-y-3">
              <h2 className="display-md text-[clamp(2.1rem,4vw,3.2rem)] text-[#082052] font-semibold font-display tracking-tight uppercase">
                {data.journey.title}
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground font-sans leading-relaxed">
                {data.journey.subtitle}
              </p>
            </div>

            {/* Stepper progress bar */}
            <div className="hidden lg:flex flex-col gap-4 border-l border-[#560591]/15 pl-6 mt-8">
              {steps.map((step, idx) => {
                const isActive = idx === activeStep;
                const isPassed = idx < activeStep;
                return (
                  <button
                    key={step.number}
                    onClick={() => {
                      if (!containerRef.current) return;
                      const rect = containerRef.current.getBoundingClientRect();
                      const viewHeight = window.innerHeight;
                      const scrollY = window.scrollY;
                      const progress = idx / Math.max(1, steps.length - 1);
                      const targetY = scrollY + rect.top + progress * (rect.height - viewHeight);
                      scrollToTarget(targetY);
                    }}
                    className="group text-left focus:outline-none cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-sm font-mono font-bold ${
                          isActive
                            ? "text-[#560591]"
                            : isPassed
                              ? "text-[#560591]/60"
                              : "text-[#082052]/30"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`text-sm uppercase tracking-wider font-bold transition-all duration-300 ${
                          isActive
                            ? "text-[#560591] translate-x-1"
                            : isPassed
                              ? "text-[#560591]/60"
                              : "text-[#082052]/30"
                        }`}
                      >
                        {step.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:hidden text-xs sm:text-sm text-[#560591] bg-[#560591]/5 rounded-xl px-4 py-2.5 inline-flex items-center gap-1.5 font-sans font-medium border border-[#560591]/10">
              <Info className="h-4.5 w-4.5 shrink-0" />
              <span>Tap steps below to explore application stages.</span>
            </div>
          </div>

          {/* Right Panel: Stacked Cards */}
          <div className="w-full relative">
            {/* Mobile View: Vertical Accordion */}
            <div className="flex lg:hidden flex-col gap-4 w-full">
              {steps.map((step) => {
                const Icon = icons[step.number] || Compass;
                const isOpen = openMobileStep === step.number;

                return (
                  <div
                    key={step.number}
                    className="bg-[#F8F0E5]/60 border border-[#082052]/10 rounded-3xl p-5 text-left space-y-4"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenMobileStep(isOpen ? null : step.number)}
                      className="w-full flex items-center justify-between text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-xl font-mono font-bold opacity-35">
                          {step.number}
                        </span>
                        <h3
                          className={`text-sm font-bold uppercase tracking-wider ${isOpen ? "text-[#560591]" : "text-[#082052]"}`}
                        >
                          {step.title}
                        </h3>
                      </div>
                      <div
                        className={`p-2 rounded-xl ${isOpen ? "bg-[#560591]/10 text-[#560591]" : "bg-[#082052]/5 text-[#082052]"}`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="space-y-4 pt-4 border-t border-[#082052]/5 animate-fade-in text-left">
                        {/* Illustration Container */}
                        <div className="border rounded-2xl p-4 bg-[#560591]/5 border-[#560591]/10 text-[#560591] transition-colors duration-500 flex justify-center items-center h-32 overflow-hidden">
                          {renderIllustration(step.number)}
                        </div>

                        <p className="text-base text-[#082052]/80 font-sans leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop View: Interactive Stacked Cards */}
            <div className="hidden lg:block relative h-[440px] w-full">
              {steps.map((step, idx) => {
                const Icon = icons[step.number] || Compass;
                const isActive = idx === activeStep;

                return (
                  <div
                    key={step.number}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`absolute left-0 right-0 w-full rounded-3xl p-8 text-left border-2 grid grid-cols-[1.1fr_0.9fr] gap-6 h-[370px] transition-colors duration-300 shadow-md select-none ${
                      isActive
                        ? "bg-white border-[#082052] ring-4 ring-[#082052]/10 shadow-xl shadow-[#082052]/10 text-[#082052]"
                        : "bg-[#F8F0E5] border-[#082052]/10 text-[#082052]/80"
                    }`}
                  >
                    {/* Left details inside card */}
                    <div className="flex flex-col justify-center h-full pr-2">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl font-mono font-bold opacity-30">
                            {step.number}
                          </span>
                          <div
                            className={`p-2 rounded-lg ${isActive ? "bg-[#082052]/10 text-[#082052]" : "bg-[#082052]/5 text-[#082052]/60"}`}
                          >
                            <Icon className="h-5 w-5" strokeWidth={2} />
                          </div>
                        </div>

                        <div className="space-y-3.5">
                          <h3 className="text-2xl font-bold uppercase tracking-wide leading-tight">
                            {step.title}
                          </h3>
                          <p
                            className={`text-base sm:text-[1.12rem] leading-relaxed font-sans font-medium ${isActive ? "text-[#082052]/85" : "text-[#082052]/60"}`}
                          >
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right side mockup illustrations */}
                    <div
                      className={`border rounded-2xl p-5 flex flex-col justify-center items-center text-center relative overflow-hidden font-mono text-[0.62rem] transition-colors duration-500 ${
                        isActive
                          ? "bg-[#082052]/5 border-[#082052]/15 text-[#082052]"
                          : "bg-[#082052]/5 border-[#082052]/10 text-[#082052]/60"
                      }`}
                    >
                      {renderIllustration(step.number)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
