import { createFileRoute } from "@tanstack/react-router";
import { DestinationPage } from "@/components/destination/DestinationPage";
import { ukDestinationData } from "@/data/destinations/uk";

export const Route = createFileRoute("/visa/uk")({
  head: () => ({
    meta: [
      { title: "UK Standard Visitor Visa for Indian Citizens — My Own Holidays" },
      {
        name: "description",
        content: "Expert visa advisory and preparation assistance for UK Standard Visitor Visa. Access UK filing, document verification, and VFS biometrics guidance.",
      },
    ],
  }),
  component: UkVisaRoute,
});

function UkVisaRoute() {
  return <DestinationPage data={ukDestinationData} />;
}
