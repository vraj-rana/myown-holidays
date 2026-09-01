import { ShieldCheck, ExternalLink } from "lucide-react";
import { OfficialSource } from "@/data/destinations/types";

interface DestinationOfficialSourcesProps {
  country: string;
  sources: OfficialSource[];
  lastVerified: string;
}

export function DestinationOfficialSources({ country, sources, lastVerified }: DestinationOfficialSourcesProps) {
  return (
    <section className="bg-[#082052] border-t border-white/10 text-white/70 py-10 px-8">
      <div className="mx-auto max-w-[1350px] flex flex-col md:flex-row items-center justify-between gap-6 text-left">
        
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-purple-300 shrink-0">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Information Verified From Official Sources
            </p>
            <p className="text-[11px] text-white/50 font-sans">
              Rules & procedures for {country} visitor visas verified on {lastVerified}.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="text-xs font-bold text-white/40 uppercase font-mono">
            Official Portals:
          </span>
          {sources.map((source, idx) => (
            <a
              key={idx}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-300 hover:text-white transition-colors underline decoration-purple-300/40 hover:decoration-white"
            >
              <span>{source.authority}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
export default DestinationOfficialSources;
