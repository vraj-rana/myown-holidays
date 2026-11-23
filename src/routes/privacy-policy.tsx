import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://myownvisa.in/privacy-policy" }],
    meta: [
      { title: "Privacy Policy — My Own Holidays" },
      {
        name: "description",
        content:
          "Privacy Policy for My Own Holidays visa and immigration consultancy services. Learn how we handle your personal data, passports, and documentation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://myownvisa.in/privacy-policy" },
      { property: "og:title", content: "Privacy Policy — My Own Holidays" },
      {
        property: "og:description",
        content:
          "Privacy Policy for My Own Holidays visa and immigration consultancy services. Learn how we handle your personal data, passports, and documentation.",
      },
      { property: "og:image", content: "https://myownvisa.in/favicon.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Privacy Policy — My Own Holidays" },
      {
        name: "twitter:description",
        content:
          "Privacy Policy for My Own Holidays visa and immigration consultancy services. Learn how we handle your personal data, passports, and documentation.",
      },
      { name: "twitter:image", content: "https://myownvisa.in/favicon.png" },
    ],
  }),
});
