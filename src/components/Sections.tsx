import { useState } from "react";
import { ArrowUpRight, Clock, MapPin, Phone, X, Maximize2, ExternalLink } from "lucide-react";
import { VISAS } from "@/data/visas";
import { VisaExplorer } from "./VisaExplorer";
import { EligibilityCalculator } from "./EligibilityCalculator";


const SERVICES = [
  {
    n: "01",
    title: "Direct access to advisory",
    body: "A dedicated consultant maps the route with the highest probability of approval for your profile — from the first call to the stamp in your passport.",
  },
  {
    n: "02",
    title: "Precision documentation",
    body: "Every form, affidavit and financial record prepared and verified to embassy standard, so nothing is left to interpretation.",
  },
  {
    n: "03",
    title: "Interview preparation",
    body: "Private rehearsals with former consular interviewers, tailored to your destination and the questions that actually decide the outcome.",
  },
  {
    n: "04",
    title: "Global reach, personal touch",
    body: "Housing, schooling and settlement handled quietly from the moment you land, in more than forty destination countries.",
  },
];

const SPECS = [
  { k: "Applications filed", v: "12,400+" },
  { k: "Approval rate", v: "98.2%" },
  { k: "Destination countries", v: "40+" },
  { k: "Average first response", v: "under 4 hrs" },
  { k: "Consular specialists", v: "60" },
  { k: "Offices worldwide", v: "9" },
];

function Statement() {
  return (
    <section className="relative bg-background px-8 py-32 md:px-16 md:py-48">
      <div className="mx-auto max-w-[1350px]">
        <h2 className="display-md max-w-4xl text-[clamp(1.35rem,2.6vw,2.15rem)] leading-[1.85] tracking-[0.005em] [word-spacing:0.14em]">
          My Own Holidays is a trusted travel company, helping people explore the
          world since 2006.
          <span className="mt-8 block">
            With 100,000+ happy customers, 20+ destinations, and 3 global branches,
          </span>
          <span className="mt-8 block text-foreground/60">
            we combine years of experience with passionate expertise to make every
            journey seamless, memorable, and stress-free.
          </span>
        </h2>
      </div>
    </section>
  );
}

export function Countries() {
  return (
    <section
      id="countries"
      className="relative bg-background px-8 pb-20 pt-20 md:px-16"
    >
      <div className="mx-auto max-w-[1350px]">
        <VisaExplorer />
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="relative bg-background px-6 pb-32 md:px-12 md:pb-44"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="hairline grid gap-6 pt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <h2 className="display-xl max-w-3xl text-[clamp(2.1rem,5.2vw,4.4rem)]">
            A better way
            <br />
            <span className="text-foreground/45">to move countries.</span>
          </h2>
          <p className="eyebrow md:pb-3">Services</p>
        </div>

        <div className="mt-16">
          {SERVICES.map((s) => (
            <div
              key={s.n}
              className="hairline group grid gap-4 py-10 md:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1.1fr)] md:items-baseline"
            >
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-foreground/40">
                {s.n}
              </span>
              <h3 className="display-md text-[clamp(1.4rem,2.6vw,2.1rem)] transition-opacity duration-500 group-hover:opacity-70">
                {s.title}
              </h3>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="relative bg-background px-6 pb-32 md:px-12 md:pb-44"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="hairline grid gap-6 pt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <h2 className="display-xl max-w-3xl text-[clamp(2.1rem,5.2vw,4.4rem)]">
            Precision
            <br />
            <span className="text-foreground/45">and excellence.</span>
          </h2>
          <p className="eyebrow md:pb-3">Specification</p>
        </div>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SPECS.map((s) => (
            <div key={s.k} className="bg-background p-8">
              <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-foreground/45">
                {s.k}
              </dt>
              <dd className="display-md mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)]">
                {s.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const BRANCHES = [
  {
    id: "navsari",
    name: "Navsari Branch (Head-Office)",
    address: "Landmark the mall, 109, near Sayaji Library Road, opp. Harbhole farsan, Madhumati Colony, Navsari, Gujarat 396445",
    number: "99249 18000",
    timings: "10 AM to 7 PM",
    coords: { top: "72%", left: "45%" },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Landmark+the+mall+109+Madhumati+Colony+Navsari+Gujarat+396445"
  },
  {
    id: "surat",
    name: "Surat Branch",
    address: "SF 10, Aagam Emporia, University Rd, near S D Jain School, Vesu, Surat, Gujarat 395007",
    number: "99249 72000",
    timings: "10 AM to 7 PM",
    coords: { top: "35%", left: "30%" },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=SF+10+Aagam+Emporia+University+Rd+Vesu+Surat+Gujarat+395007"
  },
  {
    id: "bardoli",
    name: "Bardoli Branch",
    address: "Central Plaza, 2nd floor, Opp. Krishna Mall, Station road, Bardoli, Gujarat - 394601",
    number: "99249 18000",
    timings: "10 AM to 7 PM",
    coords: { top: "42%", left: "70%" },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Central+Plaza+Opp+Krishna+Mall+Station+road+Bardoli+Gujarat+394601"
  }
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-background px-8 py-24 md:px-16 md:py-32 border-t border-[#082052]/5"
    >
      <div className="mx-auto max-w-[1350px]">
        {/* Header */}
        <div className="text-left mb-16">
          <h2 className="display-md text-[clamp(2.1rem,4.5vw,3.6rem)] text-[#082052] font-bold leading-tight font-display tracking-tight uppercase">
            contact us
          </h2>
        </div>

        {/* 3-Column Side-by-Side Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {BRANCHES.map((b) => (
            <div 
              key={b.id}
              className="group p-6 bg-white border border-[#082052]/10 rounded-2xl shadow-sm hover:shadow-md hover:border-[#082052]/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-bold text-[#082052] flex items-center gap-2 font-display">
                  <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse shrink-0" />
                  {b.name}
                </h3>
                
                <div className="mt-4 grid gap-3 text-xs sm:text-[0.82rem] text-[#082052]/80 leading-relaxed font-sans">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-purple-700/80 shrink-0 mt-0.5" />
                    <a 
                      href={b.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-purple-700 hover:underline transition-all"
                    >
                      {b.address}
                    </a>
                  </div>
                  
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-purple-700/80 shrink-0" />
                    <a href={`tel:${b.number.replace(/\s+/g, '')}`} className="font-bold text-[#082052] hover:text-purple-700 transition-colors">
                      +91 {b.number}
                    </a>
                  </div>
                  
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-purple-700/80 shrink-0" />
                    <span>Office Timings: {b.timings}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle branding footer divider */}
        <div className="hairline mt-24 flex flex-wrap items-center justify-between gap-4 py-8">
          <span className="display-md text-lg text-[#082052]">MyOwn Holidays®</span>
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#082052]/40">
            Visa &amp; immigration worldwide
          </span>
        </div>

      </div>
    </section>
  );
}
