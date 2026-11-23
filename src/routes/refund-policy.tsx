import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://myownvisa.in/refund-policy" }],
    meta: [
      { title: "Refund Policy — My Own Holidays" },
      {
        name: "description",
        content:
          "Refund and cancellation policy for visa consulting, documentation, and advisory fees with My Own Holidays.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://myownvisa.in/refund-policy" },
      { property: "og:title", content: "Refund Policy — My Own Holidays" },
      {
        property: "og:description",
        content:
          "Refund and cancellation policy for visa consulting, documentation, and advisory fees with My Own Holidays.",
      },
      { property: "og:image", content: "https://myownvisa.in/favicon.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Refund Policy — My Own Holidays" },
      {
        name: "twitter:description",
        content:
          "Refund and cancellation policy for visa consulting, documentation, and advisory fees with My Own Holidays.",
      },
      { name: "twitter:image", content: "https://myownvisa.in/favicon.png" },
    ],
  }),
});
