import { FileText, Compass, Edit3, Users, CreditCard } from "lucide-react";

interface OverviewBlock {
  label: string;
  value: string;
  description: string;
  icon: string;
}

interface VisaOverviewProps {
  title: string;
  subtitle: string;
  blocks: OverviewBlock[];
  disclaimer: string;
}

const iconMap: Record<string, React.ComponentType<any>> = {
  FileText,
  Compass,
  Edit3,
  Users,
  CreditCard
};

export function VisaOverview({
  title,
  subtitle,
  blocks,
  disclaimer
}: VisaOverviewProps) {
  return (
    <section id="visa-overview" className="relative bg-background px-8 py-20 md:px-12 md:py-28 border-t border-[#082052]/5">
      <div className="mx-auto max-w-[1350px] space-y-16">
        {/* Section Header */}
        <div className="text-left space-y-3 max-w-2xl">
          <span className="eyebrow block text-primary">Overview</span>
          <h2 className="display-md text-[clamp(1.8rem,4vw,3rem)] text-[#082052] font-semibold">
            {title}
          </h2>
          <p className="text-muted-foreground font-sans">
            {subtitle}
          </p>
        </div>

        {/* 5 Information Blocks Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {blocks.map((block, idx) => {
            const Icon = iconMap[block.icon] || FileText;
            return (
              <div
                key={idx}
                className="bg-[#F8F0E5]/50 hover:bg-[#F8F0E5] border border-[#082052]/10 rounded-3xl p-6 text-left flex flex-col justify-between min-h-[220px] transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className="inline-flex p-3 bg-[#082052]/5 rounded-2xl text-[#082052]">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <span className="text-[0.62rem] font-bold uppercase tracking-wider text-[#082052]/50 block">
                      {block.label}
                    </span>
                    <h3 className="text-base font-bold text-[#082052] mt-1">
                      {block.value}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mt-4">
                  {block.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/10 text-left">
          <p className="text-xs text-amber-800/80 font-sans leading-relaxed">
            <strong>Please Note:</strong> {disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
