import { FileText, Settings2, Users2, ShieldCheck, Plane } from "lucide-react";

interface Milestone {
  phase: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

const MILESTONES: Milestone[] = [
  {
    phase: "01",
    title: "APPLICATION",
    description: "Complete DS-160 form entries correctly.",
    icon: FileText
  },
  {
    phase: "02",
    title: "PREPARATION",
    description: "Organize document checklist folders.",
    icon: Settings2
  },
  {
    phase: "03",
    title: "INTERVIEW",
    description: "Attend embassy consular interview.",
    icon: Users2
  },
  {
    phase: "04",
    title: "VISA RECEIVED",
    description: "Passport stamped and collected.",
    icon: ShieldCheck
  },
  {
    phase: "05",
    title: "TRAVEL",
    description: "Board flight and land in the USA.",
    icon: Plane
  }
];

export function CustomerJourney() {
  return (
    <section className="relative bg-background px-8 py-20 md:px-12 md:py-28 border-t border-[#082052]/5 overflow-hidden">
      <div className="mx-auto max-w-[1350px] space-y-16">
        
        {/* Title */}
        <div className="text-left space-y-3 max-w-2xl">
          <span className="eyebrow block text-primary">Milestones</span>
          <h2 className="display-md text-[clamp(1.8rem,4vw,3.2rem)] text-[#082052] font-semibold leading-[1.15]">
            From Application to Arrival.
          </h2>
          <p className="text-muted-foreground font-sans">
            Visualize the key stages of your visa and travel journey.
          </p>
        </div>

        {/* Milestone Steps Timeline Grid */}
        <div className="relative grid gap-8 md:grid-cols-5 text-left font-sans">
          {/* Connector Line for Desktop */}
          <div className="absolute top-[40px] left-[5%] right-[5%] h-px bg-[#082052]/10 hidden md:block z-0" />

          {MILESTONES.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div key={idx} className="space-y-4 relative z-10 group">
                {/* Node bubble */}
                <div className="h-14 w-14 rounded-full border border-[#082052]/15 bg-[#F8F0E5] flex items-center justify-center text-[#082052] group-hover:bg-[#082052] group-hover:text-[#F8F0E5] group-hover:border-[#082052] transition-all duration-300 shadow-sm">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </div>

                <div className="space-y-1">
                  <span className="text-[0.62rem] font-bold tracking-wider text-primary block">
                    PHASE {m.phase}
                  </span>
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#082052] leading-none pt-1">
                    {m.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed pt-2">
                    {m.description}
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
