import { DestinationData } from "@/data/destinations/types";

interface DestinationDocumentStackProps {
  data: DestinationData;
}

export function DestinationDocumentStack({ data }: DestinationDocumentStackProps) {
  const items = data.documents.checklistItems;

  return (
    <section
      id="document-stack"
      data-nav-theme="dark"
      className="relative bg-black text-white py-16 sm:py-24 px-4 sm:px-8 border-t border-white/10 overflow-hidden"
    >
      {/* Background artwork: Recreates the aesthetic of the mockup with radial focus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative mx-auto max-w-[1350px] z-10 flex flex-col items-center">
        {/* Main centered card mockup */}
        <div className="w-full max-w-[580px] border border-white/15 bg-zinc-950/80 backdrop-blur-md rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl relative text-center">
          {/* Header Block */}
          <div className="space-y-2 pb-6 sm:pb-8 border-b border-white/10">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide text-white uppercase font-display">
              {data.documents.title}
            </h2>
            <p className="text-xs sm:text-sm text-white/50 tracking-wider font-mono uppercase">
              {data.documents.authorityNote}
            </p>
          </div>

          {/* List items with divider lines */}
          <ul
            className="divide-y divide-white/10 font-sans list-none p-0 m-0"
            role="list"
            aria-label="Required documents checklist"
          >
            {items.map((item, idx) => (
              <li
                key={idx}
                role="listitem"
                className="py-4.5 text-xs sm:text-sm md:text-base font-bold tracking-[0.16em] text-white/90 transition-colors duration-300 hover:text-white uppercase select-none cursor-default"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
