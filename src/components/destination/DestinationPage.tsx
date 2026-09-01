import { SiteNav } from "@/components/SiteNav";
import { ConsultationWizard } from "@/components/ConsultationWizard";
import { DestinationHero } from "./DestinationHero";
import { DestinationSnapshot } from "./DestinationSnapshot";
import { DestinationJourneyStack } from "./DestinationJourneyStack";
import { DestinationDocumentStack } from "./DestinationDocumentStack";
import { DestinationVerificationGuide } from "./DestinationVerificationGuide";
import { DestinationFAQ } from "./DestinationFAQ";
import { Contact } from "@/components/Sections";
import { DestinationData } from "@/data/destinations/types";
import { WhatsAppFloatingWidget } from "./WhatsAppFloatingWidget";
import { openWhatsAppChat } from "@/utils/whatsapp";

interface DestinationPageProps {
  data: DestinationData;
}

export function DestinationPage({ data }: DestinationPageProps) {
  const handleStartJourney = () => {
    openWhatsAppChat(data.country, data.visaType);
  };

  return (
    <main className="relative bg-background overflow-x-clip min-h-screen">
      {/* Site Navigation */}
      <SiteNav />

      {/* 1. Cinematic Destination Hero */}
      <DestinationHero
        data={data}
        onStartClick={handleStartJourney}
      />

      {/* 2. Process Snapshot Section (4 Cream Cards) */}
      <DestinationSnapshot data={data} />

      {/* 3. Stacked Cards Process Section */}
      <DestinationJourneyStack data={data} />

      {/* 4. Required Documents Center Card */}
      <DestinationDocumentStack data={data} />

      {/* 5. Interview Guide (only rendered when interview is required) */}
      {data.hasInterview && <DestinationVerificationGuide data={data} />}

      {/* 6. FAQ Accordion */}
      <DestinationFAQ faq={data.faq} country={data.country} />

      {/* 7. Contact Section & Footer */}
      <Contact />

      {/* Floating WhatsApp Widget (appears only after Hero section) */}
      <WhatsAppFloatingWidget country={data.country} visaType={data.visaType} />

      {/* Consultation Drawer Modal */}
      <ConsultationWizard />
    </main>
  );
}
export default DestinationPage;
