import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Preloader } from "@/components/Preloader";

import { HeroWindow } from "@/components/HeroWindow";
import { Countries, Contact } from "@/components/Sections";
import { Testimonials } from "@/components/visa/Testimonials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "My Own Holidays — Premium Visa & Immigration Consultancy" },
      {
        name: "description",
        content:
          "Premium visa solutions for the USA, Canada, United Kingdom, Japan and Europe. Advisory, documentation, interview preparation and relocation, handled end to end.",
      },
      {
        property: "og:title",
        content: "My Own Holidays — Premium Visa & Immigration Consultancy",
      },
      {
        property: "og:description",
        content:
          "Premium visa solutions for the USA, Canada, United Kingdom, Japan and Europe — handled end to end.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      if (anchor) {
        const href = anchor.getAttribute("href");
        if (href && (href.startsWith("#") || href.startsWith("/#"))) {
          const targetId = href.startsWith("/#") ? href.slice(2) : href.slice(1);
          if (targetId) {
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
              e.preventDefault();
              targetEl.scrollIntoView({ behavior: "smooth" });
            }
          }
        }
      }
    };
    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  return (
    <main className="relative bg-background">
      <Preloader />
      <HeroWindow />
      <Countries />
      <Testimonials />
      <Contact />
      <SiteNav />
    </main>
  );
}
