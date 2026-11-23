import { Quote } from "lucide-react";

interface TestimonialItem {
  quote: string;
  name: string;
  subtitle: string;
  initials: string;
  colorClass: string;
}

const row1: TestimonialItem[] = [
  {
    quote:
      "The entire visa process felt much easier after their team explained every step clearly. They helped me understand what I needed and prepared me properly for the interview.",
    name: "Rahul Mehta",
    subtitle: "USA Visitor Visa Applicant",
    initials: "RM",
    colorClass: "bg-purple-50 text-purple-700 border border-purple-200/50",
  },
  {
    quote:
      "They reviewed my documents carefully and helped me correct the things I was missing. The guidance before my interview was extremely helpful.",
    name: "Priya Shah",
    subtitle: "USA Visitor Visa Applicant",
    initials: "PS",
    colorClass: "bg-indigo-50 text-indigo-700 border border-indigo-200/50",
  },
  {
    quote:
      "I was confused about the DS-160 and appointment process, but their team handled everything smoothly and kept me informed throughout.",
    name: "Arjun Patel",
    subtitle: "USA Visitor Visa Applicant",
    initials: "AP",
    colorClass: "bg-teal-50 text-teal-700 border border-teal-200/50",
  },
  {
    quote:
      "The interview preparation gave me much more confidence. I knew what to expect and how to answer clearly without overexplaining.",
    name: "Neha Desai",
    subtitle: "USA Visitor Visa Applicant",
    initials: "ND",
    colorClass: "bg-rose-50 text-rose-700 border border-rose-200/50",
  },
];

const row2: TestimonialItem[] = [
  {
    quote:
      "From document review to appointment booking, everything was explained properly. The overall experience was smooth and professional.",
    name: "Karan Joshi",
    subtitle: "USA Visa Client",
    initials: "KJ",
    colorClass: "bg-blue-50 text-blue-700 border border-blue-200/50",
  },
  {
    quote:
      "They didn't just help with the application. They understood the purpose of my trip and helped me present my case more clearly.",
    name: "Anjali Mehta",
    subtitle: "USA Visitor Visa Applicant",
    initials: "AM",
    colorClass: "bg-orange-50 text-orange-700 border border-orange-200/50",
  },
  {
    quote:
      "Very professional guidance from start to finish. The process that initially looked complicated became much easier to manage.",
    name: "Dev Shah",
    subtitle: "USA Visitor Visa Applicant",
    initials: "DS",
    colorClass: "bg-amber-50 text-amber-700 border border-amber-200/50",
  },
  {
    quote:
      "The team was available whenever I had questions and made sure I was properly prepared before my interview.",
    name: "Riya Patel",
    subtitle: "USA Visitor Visa Applicant",
    initials: "RP",
    colorClass: "bg-emerald-50 text-emerald-700 border border-emerald-200/50",
  },
];

function TestimonialCard({ quote, name, subtitle, initials, colorClass }: TestimonialItem) {
  return (
    <article className="w-[270px] sm:w-[350px] md:w-[410px] min-h-[200px] sm:h-[220px] md:h-[235px] flex flex-col justify-between p-5 sm:p-7 md:p-8 bg-white border border-[#1E325E]/10 rounded-2xl sm:rounded-3xl shadow-sm shadow-[#1E325E]/5 hover:shadow-md hover:shadow-[#1E325E]/10 hover:scale-[1.01] transition-all duration-300 shrink-0 select-none">
      <div>
        <Quote
          className="h-5 w-5 sm:h-6 sm:w-6 text-[#1E325E]/30 rotate-180 mb-2.5 sm:mb-4 shrink-0"
          strokeWidth={2.5}
          aria-hidden="true"
        />
        <blockquote className="text-xs sm:text-[0.9rem] font-medium text-[#1E325E] leading-relaxed font-sans line-clamp-4 not-italic">
          "{quote}"
        </blockquote>
      </div>
      <div className="flex items-center gap-3 border-t border-[#1E325E]/10 pt-3.5 sm:pt-4 mt-auto">
        <div
          className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center text-xs font-bold tracking-wider shrink-0 ${colorClass}`}
          aria-hidden="true"
        >
          {initials}
        </div>
        <div className="min-w-0">
          <p className="text-xs sm:text-[0.9rem] font-bold text-[#1E325E] truncate font-sans">
            {name}
          </p>
          <p className="text-[0.65rem] sm:text-xs font-semibold text-[#1E325E]/70 truncate font-sans mt-0.5">
            {subtitle}
          </p>
        </div>
      </div>
    </article>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      data-nav-theme="dark"
      className="relative w-full min-h-screen bg-[#1E325E] text-white overflow-hidden border-t border-b border-[#082052]/10 px-0 flex flex-col justify-center py-16 md:py-28"
    >
      <style>{`
        @keyframes marquee-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes marquee-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .marquee-track {
          will-change: transform;
          backface-visibility: hidden;
          transform: translate3d(0, 0, 0);
        }
        .animate-marquee-left {
          animation: marquee-left 45s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 45s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-left,
          .animate-marquee-right {
            animation: none !important;
            transform: none !important;
          }
          .marquee-track {
            flex-wrap: wrap !important;
            justify-content: center !important;
            width: 100% !important;
            gap: 1.5rem !important;
          }
          .marquee-container {
            overflow-x: auto !important;
            padding: 1rem !important;
          }
        }
      `}</style>

      {/* Background Mesh Accent Pop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_65%,rgba(8,32,82,0.015)_0%,transparent_50%)] pointer-events-none" />

      {/* Section Header */}
      <div className="relative z-10 w-full max-w-[1350px] mx-auto px-4 sm:px-8 md:px-16 mb-8 sm:mb-12">
        <div className="text-left space-y-3 max-w-2xl">
          <h2 className="display-md text-[clamp(1.8rem,4.5vw,3.6rem)] text-white font-bold leading-tight font-display tracking-tight uppercase">
            what our clients say
          </h2>
        </div>
      </div>

      {/* Dual-Row Testimonial Carousel - 100% Edge-to-Edge */}
      <div className="relative w-full overflow-hidden space-y-6 sm:space-y-8 marquee-container z-10">
        {/* Top Row: Right to Left */}
        <div className="relative overflow-hidden w-full py-2">
          <div className="flex w-max gap-4 sm:gap-6 marquee-track animate-marquee-left hover:[animation-play-state:paused] active:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
            {/* Original Set */}
            {row1.map((item, idx) => (
              <TestimonialCard key={`r1-orig-${idx}`} {...item} />
            ))}
            {/* Duplicated Set for Infinite Loop */}
            {row1.map((item, idx) => (
              <TestimonialCard key={`r1-dup-${idx}`} {...item} />
            ))}
          </div>
        </div>

        {/* Bottom Row: Left to Right */}
        <div className="relative overflow-hidden w-full py-2">
          <div className="flex w-max gap-4 sm:gap-6 marquee-track animate-marquee-right hover:[animation-play-state:paused] active:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
            {/* Original Set */}
            {row2.map((item, idx) => (
              <TestimonialCard key={`r2-orig-${idx}`} {...item} />
            ))}
            {/* Duplicated Set for Infinite Loop */}
            {row2.map((item, idx) => (
              <TestimonialCard key={`r2-dup-${idx}`} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
