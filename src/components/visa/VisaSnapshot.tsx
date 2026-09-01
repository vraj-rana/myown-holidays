import { Calendar, DollarSign, Users, Clock, Laptop, FileText, Globe, Plane, Book, Home } from "lucide-react";

interface VisaSnapshotProps {
  title: string;
  subtitle: string;
  purpose: { title: string; items: string[] };
  application: { title: string; items: string[] };
  interview: { title: string; items: string[] };
  fees: { title: string; items: string[] };
  disclaimer: string;
}

export function VisaSnapshot({}: VisaSnapshotProps) {
  return (
    <section id="visa-snapshot" data-nav-theme="dark" className="relative bg-[#082052] text-white px-8 py-20 md:px-12 md:py-28 border-t border-white/5 overflow-hidden">
      
      {/* Background visual detail */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.015)_0%,transparent_60%)] pointer-events-none" />

      <div className="mx-auto max-w-[1350px] space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left border-b border-white/10 pb-6">
          <h2 className="display-md text-[clamp(2.5rem,5vw,3.6rem)] text-white font-extrabold leading-none font-display tracking-tight uppercase">
            USA VISA PROCESS
          </h2>
          <p className="text-sm md:text-base text-white/70 font-sans leading-relaxed max-w-md font-medium">
            The steps to secure your USA B1/B2 Visitor Visa, from initial form to final decision.
          </p>
        </div>

        {/* 4-Column Journey Grid (Cream Cards) */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-left">
          
          {/* Card 01 — PURPOSE */}
          <div className="bg-[#F8F0E5] text-[#082052] rounded-[32px] p-6 flex flex-col justify-between h-[470px] border border-[#082052]/5 hover:shadow-xl transition-all duration-300 relative">
            
            <div className="space-y-4">
              {/* Header Info */}
              <div className="flex items-center justify-between pb-1 border-b border-[#082052]/10">
                <span className="font-mono text-xs font-bold opacity-60">/01</span>
                <span className="text-xs font-black text-[#082052]">•</span>
              </div>
              
              {/* Headings */}
              <div className="space-y-0.5">
                <h3 className="text-lg font-black font-display uppercase tracking-wide leading-none">PURPOSE</h3>
                <span className="text-xs font-black text-[#560591] block uppercase tracking-wider">USA B1/B2 VISA</span>
              </div>

              {/* Illustration Area */}
              <div className="h-36 w-full bg-[#E5DDCF] rounded-2xl overflow-hidden relative flex items-center justify-center border border-[#082052]/10 select-none">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="sky-grid-snapshot" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(8, 32, 82, 0.04)" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="200" height="120" fill="url(#sky-grid-snapshot)" />
                  
                  {/* Skyline outlines */}
                  <path d="M120 120 V85 H130 V95 H135 V80 H142 V100 H148 V75 H156 V120" fill="none" stroke="rgba(8, 32, 82, 0.15)" strokeWidth="1" />
                  <path d="M150 120 V70 H160 V85 H168 V60 H178 V95 H185 V120" fill="none" stroke="rgba(8, 32, 82, 0.15)" strokeWidth="1" />

                  {/* Globe projection layout */}
                  <circle cx="100" cy="70" r="40" fill="none" stroke="rgba(8, 32, 82, 0.08)" strokeWidth="1.5" />
                  <path d="M60 70 Q100 85 140 70 M60 70 Q100 55 140 70" fill="none" stroke="rgba(8, 32, 82, 0.08)" strokeWidth="1" />
                  <path d="M100 30 Q85 70 100 110" fill="none" stroke="rgba(8, 32, 82, 0.08)" strokeWidth="1" />

                  {/* Pin mark */}
                  <circle cx="140" cy="55" r="3" fill="#560591" />
                  <circle cx="140" cy="55" r="6" fill="none" stroke="#560591" strokeWidth="1" />

                  {/* Statue of Liberty Vector */}
                  <g transform="translate(10, 35) scale(0.7)" opacity="0.8">
                    <path d="M20 90 L22 60 L20 40 L24 43 L26 30 L28 43 L32 40 L30 60 L32 90 Z" fill="#59b28a" />
                    <path d="M25 43 L32 20 L35 15 Z" fill="#59b28a" />
                    <circle cx="36" cy="13" r="3.5" fill="#f59e0b" />
                    <rect x="14" y="90" width="24" height="15" fill="#a79e8d" />
                  </g>

                  {/* Commercial Airplane */}
                  <g transform="translate(75, 45) rotate(-10) scale(0.75)">
                    <path d="M10 20 Q30 15 70 20 Q80 21 85 24 Q80 27 70 28 L10 23 Z" fill="#082052" />
                    <path d="M38 22 L22 45 L28 47 L48 24 Z" fill="#082052" />
                    <path d="M42 18 L52 -2 L56 -2 L46 18 Z" fill="#082052" />
                  </g>
                  <path d="M40 85 Q75 60 135 55" fill="none" stroke="#560591" strokeWidth="1.5" strokeDasharray="3,3" />
                </svg>
              </div>

              {/* Paragraph content describing B1/B2 travel purposes */}
              <p className="text-xs sm:text-[13px] font-bold text-[#082052]/85 leading-relaxed font-sans pt-1">
                Verify your travel eligibility. The U.S. B1/B2 visitor visa covers general tourism, sightseeing, holidays, visiting family or friends, and short-term business activities such as conferences or consulting.
              </p>
            </div>

          </div>

          {/* Card 02 — APPLICATION */}
          <div className="bg-[#F8F0E5] text-[#082052] rounded-[32px] p-6 flex flex-col justify-between h-[470px] border border-[#082052]/5 hover:shadow-xl transition-all duration-300 relative">
            
            <div className="space-y-4">
              {/* Header Info */}
              <div className="flex items-center justify-between pb-1 border-b border-[#082052]/10">
                <span className="font-mono text-xs font-bold opacity-60">/02</span>
                <span className="text-xs font-black text-[#082052]">-</span>
              </div>
              
              {/* Headings */}
              <div className="space-y-0.5">
                <h3 className="text-lg font-black font-display uppercase tracking-wide leading-none">APPLICATION</h3>
                <span className="text-xs font-black text-[#560591] block uppercase tracking-wider">YOUR DS-160</span>
              </div>

              {/* Illustration Area */}
              <div className="h-36 w-full bg-[#E5DDCF] rounded-2xl overflow-hidden relative flex items-center justify-center border border-[#082052]/10 select-none">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="200" height="120" fill="url(#sky-grid-snapshot)" />
                  
                  {/* Laptop base */}
                  <rect x="42" y="86" width="76" height="6" rx="3" fill="#082052" />
                  <path d="M48 86 L56 78 H104 L112 86 Z" fill="none" stroke="#082052" strokeWidth="1" />
                  {/* Laptop screen body */}
                  <rect x="48" y="32" width="64" height="46" rx="4" fill="none" stroke="#082052" strokeWidth="2" />
                  <rect x="51" y="35" width="58" height="40" fill="white" />
                  {/* Laptop display lines */}
                  <rect x="56" y="42" width="22" height="4" rx="1" fill="#560591" />
                  <rect x="56" y="50" width="48" height="2" fill="rgba(8, 32, 82, 0.2)" />
                  <rect x="56" y="55" width="38" height="2" fill="rgba(8, 32, 82, 0.2)" />
                  <rect x="56" y="60" width="44" height="2" fill="rgba(8, 32, 82, 0.2)" />
                  
                  {/* Document paper sheet beside it */}
                  <rect x="125" y="42" width="34" height="48" rx="2" fill="white" stroke="#082052" strokeWidth="1.5" />
                  <line x1="130" y1="52" x2="148" y2="52" stroke="rgba(8, 32, 82, 0.2)" strokeWidth="2" />
                  <line x1="130" y1="60" x2="148" y2="60" stroke="rgba(8, 32, 82, 0.2)" strokeWidth="2" />
                  
                  {/* Checklist ticks */}
                  <path d="M152 50 L154 53 L158 48" fill="none" stroke="rgb(16, 185, 129)" strokeWidth="1.5" />
                  <path d="M152 58 L154 61 L158 56" fill="none" stroke="rgb(16, 185, 129)" strokeWidth="1.5" />
                  
                  {/* Potted plant illustration */}
                  <g transform="translate(24, 60) scale(0.9)">
                    <rect x="3" y="16" width="10" height="12" fill="#c0a684" />
                    <path d="M8 16 C3 10 3 4 8 2 Z" fill="#59b28a" />
                  </g>
                </svg>
              </div>

              {/* Paragraph content describing application process */}
              <p className="text-xs sm:text-[13px] font-bold text-[#082052]/85 leading-relaxed font-sans pt-1">
                Submit the online DS-160 application form. You will need to provide valid passport details, trip itineraries, current employment or education details, home address, and U.S. travel histories.
              </p>
            </div>

          </div>

          {/* Card 03 — INTERVIEW */}
          <div className="bg-[#F8F0E5] text-[#082052] rounded-[32px] p-6 flex flex-col justify-between h-[470px] border border-[#082052]/5 hover:shadow-xl transition-all duration-300 relative">
            
            <div className="space-y-4">
              {/* Header Info */}
              <div className="flex items-center justify-between pb-1 border-b border-[#082052]/10">
                <span className="font-mono text-xs font-bold opacity-60">/03</span>
                <span className="text-xs font-black text-[#082052]">•</span>
              </div>
              
              {/* Headings */}
              <div className="space-y-0.5">
                <h3 className="text-lg font-black font-display uppercase tracking-wide leading-none">INTERVIEW</h3>
                <span className="text-xs font-black text-[#560591] block uppercase tracking-wider">THE VISA INTERVIEW</span>
              </div>

              {/* Illustration Area */}
              <div className="h-36 w-full bg-[#E5DDCF] rounded-2xl overflow-hidden relative flex items-center justify-center border border-[#082052]/10 select-none">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="200" height="120" fill="url(#sky-grid-snapshot)" />
                  
                  {/* Capitol Background watermark */}
                  <path d="M80 120 V85 H90 V70 H110 V85 H120 V120" fill="none" stroke="rgba(8, 32, 82, 0.06)" strokeWidth="1.5" />
                  
                  {/* Consular Desk */}
                  <rect x="25" y="90" width="150" height="8" rx="2" fill="#c0a684" />
                  <rect x="75" y="98" width="50" height="10" fill="#082052" />
                  
                  {/* Applicant (Male in Blue suit profile) */}
                  <g transform="translate(30, 48)">
                    <circle cx="15" cy="12" r="6" fill="#082052" />
                    <path d="M5 42 L25 42 L28 25 Z" fill="#4d6bb3" />
                  </g>

                  {/* Consular Officer (Female in Black suit profile) */}
                  <g transform="translate(135, 48)">
                    <circle cx="15" cy="12" r="6" fill="#082052" />
                    <path d="M8 8 Q15 2 22 8 Q24 15 22 25 L8 25 Z" fill="#082052" />
                    <path d="M2 42 L28 42 L28 24 Z" fill="#082052" />
                  </g>
                  
                  {/* US Desk Flag */}
                  <line x1="88" y1="80" x2="88" y2="90" stroke="#082052" strokeWidth="1" />
                  <rect x="88" y="73" width="10" height="7" fill="#dc2626" />
                  <rect x="88" y="73" width="5" height="4" fill="#2563eb" />

                  {/* Speech bubbles */}
                  <g transform="translate(68, 12)">
                    <rect x="0" y="0" width="14" height="14" rx="7" fill="#560591" />
                    <text x="7" y="10" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">?</text>
                  </g>
                  <g transform="translate(98, 12)">
                    <rect x="0" y="0" width="22" height="14" rx="7" fill="#2563eb" />
                    <circle cx="5" cy="7" r="1" fill="white" />
                    <circle cx="11" cy="7" r="1" fill="white" />
                  </g>
                </svg>
              </div>

              {/* Paragraph content describing interview stage */}
              <p className="text-xs sm:text-[13px] font-bold text-[#082052]/85 leading-relaxed font-sans pt-1">
                Attend your consular interview at the U.S. embassy or consulate. Officers will verify your travel intent, current occupation or study details, funding, and check binding ties to your home country.
              </p>
            </div>

          </div>

          {/* Card 04 — DECISION */}
          <div className="bg-[#F8F0E5] text-[#082052] rounded-[32px] p-6 flex flex-col justify-between h-[470px] border border-[#082052]/5 hover:shadow-xl transition-all duration-300 relative">
            
            <div className="space-y-4">
              {/* Header Info */}
              <div className="flex items-center justify-between pb-1 border-b border-[#082052]/10">
                <span className="font-mono text-xs font-bold opacity-60">/04</span>
                <span className="text-xs font-black text-[#082052]">o</span>
              </div>
              
              {/* Headings */}
              <div className="space-y-0.5">
                <h3 className="text-lg font-black font-display uppercase tracking-wide leading-none">DECISION</h3>
                <span className="text-xs font-black text-[#560591] block uppercase tracking-wider">NEXT STEPS</span>
              </div>

              {/* Illustration Area */}
              <div className="h-36 w-full bg-[#E5DDCF] rounded-2xl relative flex items-center justify-center border border-[#082052]/10 select-none">
                
                {/* Node structure */}
                <div className="flex justify-between items-center w-full px-4 relative z-10 font-sans">
                  
                  {/* Node 1: Interview */}
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="w-10 h-10 rounded-full bg-purple-100 border border-purple-200 text-purple-600 flex items-center justify-center shadow-xs">
                      <Users className="h-4.5 w-4.5" />
                    </div>
                    <span className="text-[8px] font-black text-[#082052] uppercase tracking-wide">INTERVIEW</span>
                  </div>

                  {/* Dotted Arrow 1 */}
                  <div className="flex-1 h-px border-t border-dashed border-[#082052]/35 mx-1 relative top-[-8px] flex items-center justify-end">
                    <span className="text-[8px] text-[#082052]/40 -mr-1">→</span>
                  </div>

                  {/* Node 2: Decision */}
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="w-10 h-10 rounded-full bg-blue-100 border border-blue-200 text-blue-600 flex items-center justify-center shadow-xs">
                      <FileText className="h-4.5 w-4.5" />
                    </div>
                    <span className="text-[8px] font-black text-[#082052] uppercase tracking-wide">DECISION</span>
                  </div>

                  {/* Dotted Arrow 2 */}
                  <div className="flex-1 h-px border-t border-dashed border-[#082052]/35 mx-1 relative top-[-8px] flex items-center justify-end">
                    <span className="text-[8px] text-[#082052]/40 -mr-1">→</span>
                  </div>

                  {/* Node 3: Passport */}
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-600 flex items-center justify-center shadow-xs">
                      <Globe className="h-4.5 w-4.5" />
                    </div>
                    <span className="text-[8px] font-black text-[#082052] uppercase tracking-wide">PASSPORT</span>
                  </div>

                </div>
              </div>

              {/* Paragraph content describing decision stage outcomes */}
              <p className="text-xs sm:text-[13px] font-bold text-[#082052]/85 leading-relaxed font-sans pt-1">
                Receive the official outcome of your consular review. If approved, passport collection follows; if placed in administrative processing, additional paperwork is needed; if refused, official details are given.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
export default VisaSnapshot;
