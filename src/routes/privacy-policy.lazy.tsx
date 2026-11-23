import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Contact } from "@/components/Sections";
import { Shield, ChevronRight, FileText } from "lucide-react";

export const Route = createLazyFileRoute("/privacy-policy")({
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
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
            <span className="text-foreground">Privacy Policy</span>
          </nav>

          {/* Header */}
          <div className="border-b border-border/60 pb-8 sm:pb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#082052]/5 px-3.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#082052] mb-4">
              <Shield className="h-3.5 w-3.5" />
              <span>Data Protection &amp; Privacy</span>
            </div>
            <h1 className="display-md text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#082052]">
              Privacy Policy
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
              This document contains standard template sections for a visa consultancy service.
              Please review and customize the specific clauses below with your qualified legal
              advisor to align with local data protection regulations (such as India’s Digital
              Personal Data Protection Act and international privacy frameworks).
            </p>
          </div>

          {/* Policy Sections */}
          <div className="space-y-10 text-sm sm:text-base leading-relaxed text-foreground/80">
            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                1. Information We Collect
              </h2>
              <p>
                My Own Holidays ("we," "our," or "us") collects personal information that you
                provide directly to us when inquiring about or utilizing our visa consultancy,
                documentation assistance, and travel advisory services. This information may
                include:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-sm text-foreground/75">
                <li>
                  Full legal name, date of birth, nationality, and contact details (email, telephone
                  number, WhatsApp contact).
                </li>
                <li>
                  Passport details, national identity numbers, and photographs necessary for visa
                  eligibility screening and application filing.
                </li>
                <li>
                  Employment, educational background, financial records (bank statements, tax
                  returns), and travel itineraries required by foreign consulates and embassies.
                </li>
                <li>
                  Communications and correspondence exchanged between you and our visa specialists.
                </li>
              </ul>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                2. How We Use Your Information
              </h2>
              <p>
                We use the personal information collected exclusively for legitimate visa advisory
                and travel consultancy purposes, including:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-sm text-foreground/75">
                <li>
                  Assessing visa category eligibility and verifying checklist compliance for your
                  destination country.
                </li>
                <li>
                  Drafting application forms, cover letters, and submission packets on your behalf.
                </li>
                <li>Scheduling biometric appointments and embassy consular interviews.</li>
                <li>
                  Communicating application updates, document requests, and approval notifications
                  via phone, email, or WhatsApp.
                </li>
                <li>Complying with statutory accounting and tax compliance obligations.</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                3. Disclosure &amp; Third-Party Processing
              </h2>
              <p>
                We do not sell, rent, or trade your personal data to commercial third parties or
                marketing networks. Your information is shared strictly on a need-to-know basis
                with:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-sm text-foreground/75">
                <li>
                  Official embassies, high commissions, consulates, and authorized visa application
                  centers (such as VFS Global, TLScontact, or BLS International) responsible for
                  processing your visa.
                </li>
                <li>
                  Secure authorized cloud infrastructure and communication providers utilized to
                  coordinate your file.
                </li>
                <li>
                  Law enforcement or judicial bodies if strictly required by applicable Indian or
                  international law.
                </li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                4. Data Security &amp; Document Retention
              </h2>
              <p>
                We implement physical, technical, and organizational safeguards to protect your
                personal information and sensitive documents from unauthorized access, loss, or
                disclosure. Digital files are retained only for the duration necessary to conclude
                your visa advisory service and meet regulatory record-keeping periods, after which
                documents are securely archived or expunged.
              </p>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                5. Your Privacy Rights
              </h2>
              <p>
                Subject to applicable law, you have the right to request access to the personal data
                we hold about you, request rectification of inaccurate records, or request deletion
                of your information once processing requirements are fulfilled. To exercise any of
                these rights, please contact our grievance officer.
              </p>
            </section>

            {/* Section 6 */}
            <section className="space-y-3">
              <h2 className="display-md text-xl sm:text-2xl font-bold text-[#082052]">
                6. Contact Our Privacy Officer
              </h2>
              <p>
                If you have questions, feedback, or concerns regarding our Privacy Policy or data
                handling procedures, please contact us at:
              </p>
              <div className="rounded-2xl bg-card border border-border/70 p-5 text-sm space-y-1">
                <p className="font-bold text-[#082052]">My Own Holidays — Head Office</p>
                <p>
                  Landmark the mall, 109, near Sayaji Library Road, Madhumati Colony, Navsari,
                  Gujarat 396445
                </p>
                <p>Helpline: +91 99249 18000</p>
                <p>
                  Website:{" "}
                  <a href="https://myownvisa.in" className="text-primary underline">
                    myownvisa.in
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Contact />
    </main>
  );
}

export default PrivacyPolicyPage;
