import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://myownvisa.in/terms" }],
    meta: [
      { title: "Terms of Service — My Own Holidays" },
      {
        name: "description",
        content:
          "Terms and Conditions governing visa advisory, application preparation, and immigration consultancy services provided by My Own Holidays.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://myownvisa.in/terms" },
      { property: "og:title", content: "Terms of Service — My Own Holidays" },
      {
        property: "og:description",
        content:
          "Terms and Conditions governing visa advisory, application preparation, and immigration consultancy services provided by My Own Holidays.",
      },
      { property: "og:image", content: "https://myownvisa.in/favicon.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Terms of Service — My Own Holidays" },
      {
        name: "twitter:description",
        content:
          "Terms and Conditions governing visa advisory, application preparation, and immigration consultancy services provided by My Own Holidays.",
      },
      { name: "twitter:image", content: "https://myownvisa.in/favicon.png" },
    ],
  }),
});
