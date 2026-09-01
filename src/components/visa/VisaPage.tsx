import { SiteNav } from "@/components/SiteNav";
import { ConsultationWizard } from "@/components/ConsultationWizard";
import { VisaHero } from "./VisaHero";
import { VisaSnapshot } from "./VisaSnapshot";
import { VisaJourneyStack } from "./VisaJourneyStack";
import { DocumentStack } from "./DocumentStack";
import { InterviewGuide } from "./InterviewGuide";
import { FAQ } from "./FAQ";
import { Contact } from "@/components/Sections";
import { VisaDetailData } from "@/data/visaDetails";
import { WhatsAppFloatingWidget } from "@/components/destination/WhatsAppFloatingWidget";
import { openWhatsAppChat } from "@/utils/whatsapp";

interface VisaPageProps {
  data: VisaDetailData;
}

export function VisaPage({ data }: VisaPageProps) {
  const handleStartJourney = () => {
    openWhatsAppChat("USA", data.visaType);
  };

  return (
    <main className="relative bg-background overflow-x-clip min-h-screen">
      {/* Site Navigation */}
      <SiteNav />

      {/* 1. Cinematic Split Hero */}
      <VisaHero
        eyebrow={data.hero.eyebrow}
        title={data.hero.title}
        supportingText={data.hero.supportingText}
        image={data.hero.image}
        visaType={data.visaType}
        onStartClick={handleStartJourney}
      />

      {/* 2. Boarding Document Process Section */}
      <VisaSnapshot
        title={data.snapshot.title}
        subtitle={data.snapshot.subtitle}
        purpose={data.snapshot.purpose}
        application={data.snapshot.application}
        interview={data.snapshot.interview}
        fees={data.snapshot.fees}
        disclaimer={data.snapshot.disclaimer}
      />

      {/* 3. Stacked Cards Section */}
      <VisaJourneyStack
        title={data.journey.title}
        subtitle={data.journey.subtitle}
        steps={data.journey.steps}
      />

      {/* 4. Required Document list card */}
      <DocumentStack
        title={data.documents.title}
        subtitle={data.documents.subtitle}
        leftStack={data.documents.leftStack}
        rightEssential={data.documents.rightEssential}
        rightSupporting={data.documents.rightSupporting}
      />

      {/* 5. Interview OFFICER counter guide */}
      <InterviewGuide
        title={data.interview.title}
        subtitle={data.interview.subtitle}
        qa={data.interview.qa}
        mistakes={data.interview.mistakes}
      />

      {/* 6. FAQ accordion */}
      <FAQ faq={data.faq} />

      {/* 7. Contact Section & Footer */}
      <Contact />

      {/* Floating WhatsApp Widget (appears only after Hero section) */}
      <WhatsAppFloatingWidget country="USA" visaType="Tourist Visa" />

      {/* Consultation drawer portal */}
      <ConsultationWizard />
    </main>
  );
}
export default VisaPage;
