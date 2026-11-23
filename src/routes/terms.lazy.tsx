import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Contact } from "@/components/Sections";
import { FileCheck, ChevronRight, FileText } from "lucide-react";

export const Route = createLazyFileRoute("/terms")({
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="relative bg-background min-h-screen text-foreground">
      <SiteNav />

      <div className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-8 md:px-16">
        <div className="mx-auto max-w-4xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-6">
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50" />
            <span className="text-foreground">Terms of Service</span>
          </nav>

          {/* Header */}
          <div className="border-b border-border/60 pb-8 sm:pb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#082052]/5 px-3.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#082052] mb-4">
              <FileCheck className="h-3.5 w-3.5" />
              <span>User Agreement &amp; Advisory Terms</span>
            </div>
            <h1 className="display-md text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#082052]">
              Terms of Service
            </h1>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground">
              Last Updated: March 2026 • Effective Date: March 2026
            </p>
          </div>

          {/* Notice to Legal Reviewer */}
          <div className="my-8 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 sm:p-5 text-amber-900/80 text-xs leading-relaxed">
            <p className="font-bold uppercase tracking-wider text-amber-950 mb-1 flex items-center gap-2">
              <FileText className="h-4 w-4 text-amber-600" />
              Note for Legal Counsel / Website Administrator
            </p>
            <p>
              This document serves as standard terms of service for an independent visa advisory
              consultancy. Please verify with your legal counsel regarding local jurisdiction
              stipulations, consumer protection provisions, and disclaimer limitations.
            </p>
          </div>

          {/* Terms Content */}
          <div className="space-y-10 text-sm sm:text-base leading-relaxed text-foreground/80">
            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                1. Scope of Advisory Services
              </h2>
              <p>
                My Own Holidays provides professional visa consultation, documentation curation,
                appointment scheduling, and application filing assistance. We act as an independent
                private travel consultancy and are NOT an embassy, high commission, consulate, or
                government authority of any sovereign country.
              </p>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                2. Client Responsibilities &amp; Document Accuracy
              </h2>
              <p>As an applicant, you warrant and agree that:</p>
              <ul className="list-disc pl-6 space-y-1 text-sm text-foreground/75">
                <li>
                  All documents, bank credentials, travel records, and personal statements supplied
                  to our team are genuine, authentic, and accurate.
                </li>
                <li>
                  You disclose any prior visa rejections, deportations, criminal history, or
                  immigration overstays prior to submission.
                </li>
                <li>
                  You are solely responsible for physically attending scheduled biometric
                  appointments or consular interviews on the designated date and time.
                </li>
              </ul>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                3. Exclusive Consular Authority Disclaimer
              </h2>
              <p>
                The issuance, delay, refusal, or grant of any visa, electronic travel authorization
                (ETA), or entry clearance rests entirely and solely at the discretion of the
                respective sovereign government's immigration authorities and consular officers.
                While My Own Holidays applies meticulous standards to optimize every application
                dossier, NO visa consultancy can guarantee an approval or fixed processing timeline,
                as these are controlled exclusively by foreign governments.
              </p>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                4. Processing Timelines &amp; Changes in Regulations
              </h2>
              <p>
                Estimated processing times stated on our website or advisory materials reflect
                general consular benchmarks and are subject to change without prior notice due to
                peak seasons, administrative processing, security reviews, or updated sovereign
                immigration treaties.
              </p>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                5. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by applicable law, My Own Holidays shall not be
                liable for any indirect, incidental, punitive, or consequential damages resulting
                from visa refusals, flight cancellations, hotel booking losses, missed events, or
                consular processing delays. Clients are strongly urged not to book non-refundable
                travel tickets until official visas have been granted.
              </p>
            </section>

            {/* Section 6 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                6. Governing Law &amp; Jurisdiction
              </h2>
              <p>
                These terms and any disputes arising under or in connection with our services shall
                be governed by and construed in accordance with the laws of India. Any legal
                disputes shall be subject to the exclusive jurisdiction of the competent courts in
                Navsari, Gujarat, India.
              </p>
            </section>
          </div>
        </div>
      </div>

      <Contact />
    </main>
  );
}

export default TermsPage;
