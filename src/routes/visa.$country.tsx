import { createFileRoute, notFound } from "@tanstack/react-router";
import { DestinationPage } from "@/components/destination/DestinationPage";
import { getDestinationData } from "@/data/destinations";

export const Route = createFileRoute("/visa/$country")({
  loader: ({ params }) => {
    const data = getDestinationData(params.country);
    if (!data) {
      throw notFound();
    }
    return data;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.country || "Destination"} Visa for Indian Citizens — My Own Holidays`,
      },
      {
        name: "description",
        content: `Expert visa advisory and preparation assistance for ${loaderData?.country || "your destination"} ${loaderData?.visaType || "Visa"}. Guided by My Own Holidays.`,
      },
    ],
  }),
  component: DynamicVisaRoute,
});

function DynamicVisaRoute() {
  const data = Route.useLoaderData();
  return <DestinationPage data={data} />;
}
