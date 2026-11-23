import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Contact } from "@/components/Sections";
import { RotateCcw, ChevronRight, FileText } from "lucide-react";

export const Route = createLazyFileRoute("/refund-policy")({
  component: RefundPolicyPage,
});

function RefundPolicyPage() {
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
            <span className="text-foreground">Refund Policy</span>
          </nav>

          {/* Header */}
          <div className="border-b border-border/60 pb-8 sm:pb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#082052]/5 px-3.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#082052] mb-4">
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Billing &amp; Cancellation</span>
            </div>
            <h1 className="display-md text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#082052]">
              Refund Policy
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
              This document outlines standard refund parameters for visa advisory services. Please
              confirm the exact cancellation timelines, administrative deduction percentages, and
              consular fee disclaimers with your management and legal counsel.
            </p>
          </div>

          {/* Policy Content */}
          <div className="space-y-10 text-sm sm:text-base leading-relaxed text-foreground/80">
            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                1. Professional Advisory Fees
              </h2>
              <p>
                Fees charged by My Own Holidays cover our specialized case assessment, documentation
                vetting, cover letter preparation, appointment slot booking, and personalized
                consultation time.
              </p>
              <ul className="list-disc pl-6 space-y-1 text-sm text-foreground/75">
                <li>
                  <strong>Before Application Work Commences:</strong> If a client requests
                  cancellation prior to document review or file drafting, a refund may be granted
                  subject to a 15% administrative processing deduction.
                </li>
                <li>
                  <strong>After Work Commences:</strong> Once our document specialists have
                  initiated application drafting, verified financial dossiers, or booked consular
                  appointment slots, professional advisory fees are non-refundable.
                </li>
              </ul>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                2. Consular, Embassy &amp; Biometric Fees (Non-Refundable)
              </h2>
              <p>
                All government visa application fees, consulate levies, VFS/appointment center
                service charges, and biometric fees paid directly to sovereign authorities are 100%
                non-refundable under all circumstances, regardless of the visa outcome (approval,
                delay, or refusal).
              </p>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                3. Visa Refusals
              </h2>
              <p>
                Consular decisions are made unilaterally by foreign government embassies. In the
                unfortunate event of a visa refusal, consultation and processing fees cannot be
                refunded as the professional service of preparation and submission has been
                completed in full. However, our team may assist with re-application reviews or
                appeal advice under preferential terms where feasible.
              </p>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                4. Requesting a Refund
              </h2>
              <p>
                Eligible refund requests must be submitted in writing with the applicant's name,
                registered contact number, payment receipt, and reason for cancellation to our
                billing desk. Approved refunds will be processed back to the original method of
                payment within 7–10 business days.
              </p>
              <div className="rounded-2xl bg-card border border-border/70 p-5 text-sm space-y-1">
                <p className="font-bold text-[#082052]">Billing &amp; Accounts Desk</p>
                <p>My Own Holidays — Head Office, Navsari, Gujarat</p>
                <p>Helpline: +91 99249 18000</p>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Contact />
    </main>
  );
}

export default RefundPolicyPage;
