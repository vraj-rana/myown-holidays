import { CheckCircle2, ShieldCheck, HelpCircle, Compass } from "lucide-react";

interface StatItem {
  val: string;
  label: string;
}

interface BenefitItem {
  title: string;
  desc: string;
  icon: React.ComponentType<any>;
}

const STATS: StatItem[] = [
  { val: "20+", label: "YEARS OF EXPERIENCE" },
  { val: "100K+", label: "HAPPY CUSTOMERS" },
  { val: "20+", label: "DESTINATIONS" },
  { val: "3", label: "GLOBAL BRANCHES" }
];

const BENEFITS: BenefitItem[] = [
  {
    title: "EXPERT GUIDANCE",
    desc: "Personal assistance throughout your visa journey.",
    icon: ShieldCheck
  },
  {
    title: "DOCUMENT SUPPORT",
    desc: "Understand what documents and supporting evidence may be relevant.",
    icon: HelpCircle
  },
  {
    title: "APPLICATION GUIDANCE",
    desc: "Navigate the application process with greater confidence.",
    icon: CheckCircle2
  },
  {
    title: "TRAVEL EXPERTISE",
    desc: "Visa assistance backed by years of travel experience.",
    icon: Compass
  }
];

export function WhyMyOwnHolidays() {
  return (
    <section className="relative bg-background px-8 py-20 md:px-12 md:py-28 border-t border-[#082052]/5">
      <div className="mx-auto max-w-[1350px] space-y-16">
        
        {/* Title */}
        <div className="text-left space-y-4 max-w-3xl">
          <span className="eyebrow block text-primary">Why Choose Us</span>
          <h2 className="display-md text-[clamp(1.8rem,4vw,3.2rem)] text-[#082052] font-semibold leading-[1.1]">
            More Than a Visa. A Journey.
          </h2>
          <p className="text-muted-foreground font-sans text-base md:text-lg leading-relaxed">
            My Own Holidays has been helping travelers explore the world since 2006, combining years of experience with personalized guidance for every journey.
          </p>
        </div>

        {/* Stats Grid - Large Editorial Numbers */}
        <div className="grid gap-6 grid-cols-2 lg:grid-cols-4 border-t border-b border-[#082052]/10 py-12 text-left">
          {STATS.map((stat, idx) => (
            <div key={idx} className="space-y-2">
              <span className="display-xl text-[clamp(2.5rem,6vw,4.5rem)] text-[#082052] block leading-none font-bold">
                {stat.val}
              </span>
              <span className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-muted-foreground block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Benefits Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-left pt-4">
          {BENEFITS.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div
                key={idx}
                className="bg-[#F8F0E5]/50 border border-[#082052]/10 hover:border-[#082052]/20 hover:bg-[#F8F0E5] rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between min-h-[180px]"
              >
                <div className="inline-flex p-3 bg-[#082052]/5 rounded-xl text-[#082052] w-max">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div className="space-y-1.5 mt-6">
                  <h3 className="text-xs font-black tracking-wider uppercase text-[#082052]">
                    {b.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed font-sans">
                    {b.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
