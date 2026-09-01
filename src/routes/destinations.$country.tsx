import { createFileRoute, notFound } from "@tanstack/react-router";
import { DestinationPage } from "@/components/destination/DestinationPage";
import { getDestinationData } from "@/data/destinations";

export const Route = createFileRoute("/destinations/$country")({
  loader: ({ params }) => {
    const data = getDestinationData(params.country);
    if (!data) {
      throw notFound();
    }
    return data;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData.country} Visa for Indian Citizens — My Own Holidays` },
      {
        name: "description",
        content: `Expert visa advisory and preparation assistance for ${loaderData.country} ${loaderData.visaType}. Guided by My Own Holidays.`,
      },
    ],
  }),
  component: DynamicDestinationRoute,
});

function DynamicDestinationRoute() {
  const data = Route.useLoaderData();
  return <DestinationPage data={data} />;
}
