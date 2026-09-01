import { useEffect, useState } from "react";

interface StatItem {
  val: string;
  label: string;
}

interface TrustSectionProps {
  title: string;
  description: string;
  stats: StatItem[];
}

export function TrustSection({ title, description, stats }: TrustSectionProps) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Simple trigger when entering viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
        }
      },
      { threshold: 0.15 }
    );

    const el = document.getElementById("trust-stats-section");
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="trust-stats-section"
      className="relative bg-background px-8 py-20 md:px-12 md:py-28 border-t border-[#082052]/5"
    >
      <div className="mx-auto max-w-[1350px] space-y-16">
        
        {/* Two-Column Header Layout (No cards) */}
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-baseline text-left">
          <h2 className="display-xl text-[clamp(2.2rem,5.5vw,4.2rem)] text-[#082052] font-semibold leading-[0.98] font-display tracking-tighter">
            {title}
          </h2>
          <div className="space-y-4 lg:max-w-md">
            <p className="text-base text-muted-foreground font-sans leading-relaxed">
              {description}
            </p>
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#082052]/50">
              Experienced travel professionals helping you navigate your journey with confidence.
            </p>
          </div>
        </div>

        {/* Stats Strip (Dividers and large typography instead of cards) */}
        <div className="border-t border-b border-[#082052]/12 py-12">
          <div className="grid gap-8 grid-cols-2 lg:grid-cols-4 text-left">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={`space-y-3 transition-all duration-[1000ms] ${
                  animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <span className="display-xl text-[clamp(2.5rem,6vw,4.5rem)] text-[#082052] font-black block leading-none font-display">
                  {stat.val}
                </span>
                <span className="text-[0.6rem] sm:text-[0.68rem] font-bold uppercase tracking-[0.25em] text-muted-foreground block font-mono">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
