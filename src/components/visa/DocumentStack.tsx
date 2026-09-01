interface DocumentStackProps {
  title: string;
  subtitle: string;
  leftStack: { id: string; name: string; description: string }[];
  rightEssential: string[];
  rightSupporting: string[];
}

export function DocumentStack({}: DocumentStackProps) {
  // Center list items mapping to the user's specific mockup checklist
  const items = [
    "PASSPORT",
    "PHOTOGRAPH",
    "INVITATION",
    "PROOF OF SUFFICIENT FUNDS FOR UNDERTAKING TRAVEL",
    "ITR",
    "NOC",
    "GST COPY"
  ];

  return (
    <section id="document-stack" data-nav-theme="dark" className="relative bg-black text-white py-24 px-8 border-t border-white/10 overflow-hidden">
      
      {/* Background artwork: Recreates the aesthetic of the mockup with radial focus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative mx-auto max-w-[1350px] z-10 flex flex-col items-center">
        
        {/* Main centered card mockup */}
        <div className="w-full max-w-[580px] border border-white/15 bg-zinc-950/80 backdrop-blur-md rounded-3xl p-8 sm:p-12 shadow-2xl relative text-center">
          
          {/* Header Block */}
          <div className="space-y-2 pb-8 border-b border-white/10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-wide text-white uppercase font-display">
              Required Documents
            </h2>
            <p className="text-xs sm:text-sm text-white/50 tracking-wider font-mono uppercase">
              As per USA Immigration
            </p>
          </div>

          {/* List items with divider lines */}
          <div className="divide-y divide-white/10 font-sans">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="py-4.5 text-xs sm:text-sm md:text-base font-extrabold tracking-[0.2em] text-white/90 transition-colors duration-300 hover:text-white uppercase select-none cursor-default"
              >
                {item}
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
export default DocumentStack;
