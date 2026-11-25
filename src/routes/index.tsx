import { createFileRoute } from "@tanstack/react-router";
import sceneUsa from "@/assets/scene-usa.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "canonical", href: "https://myownvisa.in/" },
      { rel: "preload", as: "image", href: sceneUsa, fetchPriority: "high" },
    ],
    meta: [
      { title: "My Own Holidays — Premium Visa & Immigration Consultancy" },
      {
        name: "description",
        content:
          "Premium visa solutions for the USA, Canada, United Kingdom, Japan and Europe. Advisory, documentation, interview preparation and relocation, handled end to end.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://myownvisa.in/" },
      {
        property: "og:title",
        content: "My Own Holidays — Premium Visa & Immigration Consultancy",
      },
      {
        property: "og:description",
        content:
          "Premium visa solutions for the USA, Canada, United Kingdom, Japan and Europe — handled end to end.",
      },
      { property: "og:image", content: "https://myownvisa.in/favicon.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "My Own Holidays — Premium Visa & Immigration Consultancy",
      },
      {
        name: "twitter:description",
        content:
          "Premium visa solutions for the USA, Canada, United Kingdom, Japan and Europe — handled end to end.",
      },
      { name: "twitter:image", content: "https://myownvisa.in/favicon.png" },
    ],
  }),
});
