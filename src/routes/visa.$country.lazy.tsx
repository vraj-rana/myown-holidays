import { createLazyFileRoute } from "@tanstack/react-router";
import { DestinationPage } from "@/components/destination/DestinationPage";

export const Route = createLazyFileRoute("/visa/$country")({
  component: DynamicVisaRoute,
});

function DynamicVisaRoute() {
  const data = Route.useLoaderData();
  return <DestinationPage data={data} />;
}
