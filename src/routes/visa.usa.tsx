import { createFileRoute } from "@tanstack/react-router";
import { VisaPage } from "@/components/visa/VisaPage";
import { usaVisaDetail } from "@/data/visaDetails";

export const Route = createFileRoute("/visa/usa")({
  head: () => ({
    meta: [
      { title: "USA B1/B2 Visitor Visa — My Own Holidays" },
      {
        name: "description",
        content: "Expert visa advisory and preparation assistance for your USA visitor visa. File DS-160, organize folders, and rehearse interviews with My Own Holidays.",
      },
      {
        property: "og:title",
        content: "USA B1/B2 Visitor Visa — My Own Holidays",
      },
      {
        property: "og:description",
        content: "Detailed application checklist, documents, and interview rehearsal simulator for US tourist visas.",
      }
    ],
  }),
  component: UsaVisaRoute,
});

function UsaVisaRoute() {
  return <VisaPage data={usaVisaDetail} />;
}
