import { createFileRoute } from "@tanstack/react-router";
import { DestinationPage } from "@/components/destination/DestinationPage";
import { australiaDestinationData } from "@/data/destinations/australia";

export const Route = createFileRoute("/visa/australia")({
  head: () => ({
    meta: [
      { title: "Australia Visitor Visa (Subclass 600) for Indian Citizens — My Own Holidays" },
      {
        name: "description",
        content: "Expert visa advisory and preparation assistance for Australia Visitor Visa (Subclass 600). ImmiAccount lodgement, VFS ABCC biometrics, and digital grant verification.",
      },
    ],
  }),
  component: AustraliaVisaRoute,
});

function AustraliaVisaRoute() {
  return <DestinationPage data={australiaDestinationData} />;
}
