import { createFileRoute, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/visa/$country")({
  loader: async ({ params }) => {
    const { getDestinationData } = await import("@/data/destinations");
    const data = await getDestinationData(params.country);
    if (!data) {
      throw notFound();
    }
    return { ...data, slug: params.country };
  },
  head: ({ loaderData }) => {
    const country = loaderData?.country || "Destination";
    const visaType = loaderData?.visaType || "Visa";
    const slug = loaderData?.slug || "";
    const canonicalUrl = `https://myownvisa.in/visa/${slug}`;
    const title = `${country} Visa for Indian Citizens — My Own Holidays`;
    const description = `Expert visa advisory and preparation assistance for ${country} ${visaType}. Guided by My Own Holidays.`;
    const ogImage = loaderData?.hero?.bgImage?.startsWith("http")
      ? loaderData.hero.bgImage
      : `https://myownvisa.in${loaderData?.hero?.bgImage || "/favicon.png"}`;

    return {
      links: [{ rel: "canonical", href: canonicalUrl }],
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: ogImage },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: ogImage },
      ],
    };
  },
});
