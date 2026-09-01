import { createFileRoute } from "@tanstack/react-router";
import { DestinationPage } from "@/components/destination/DestinationPage";
import { canadaDestinationData } from "@/data/destinations/canada";

export const Route = createFileRoute("/visa/canada")({
  head: () => ({
    meta: [
      { title: "Canada Visitor Visa (TRV) for Indian Citizens — My Own Holidays" },
      {
        name: "description",
        content: "Expert visa advisory and preparation assistance for Canada Visitor Visa (TRV). IRCC Portal filing, VFS biometrics, and passport submission.",
      },
    ],
  }),
  component: CanadaVisaRoute,
});

function CanadaVisaRoute() {
  return <DestinationPage data={canadaDestinationData} />;
}
