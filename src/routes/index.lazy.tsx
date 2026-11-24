import { useEffect, lazy, Suspense } from "react";
import { createLazyFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Preloader } from "@/components/Preloader";
import { HeroWindow } from "@/components/HeroWindow";
import { ScrollMorphGallery } from "@/components/ScrollMorphGallery";
import { Countries, Contact } from "@/components/Sections";

const Testimonials = lazy(() =>
  import("@/components/Testimonials").then((m) => ({ default: m.Testimonials })),
);
const VisualInspectorHUD = lazy(() =>
  import("@/components/VisualInspectorHUD").then((m) => ({ default: m.VisualInspectorHUD })),
);

export const Route = createLazyFileRoute("/")({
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
              const lenis = (
                window as unknown as {
                  __lenis?: {
                    scrollTo: (target: HTMLElement, options?: { duration?: number }) => void;
                  };
                }
              ).__lenis;
              if (lenis) {
                lenis.scrollTo(targetEl, { duration: 1.2 });
              } else {
                targetEl.scrollIntoView();
              }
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
      <ScrollMorphGallery />
      <Countries />
      <Suspense fallback={<div className="min-h-[300px]" />}>
        <Testimonials />
      </Suspense>
      <Contact />
      <SiteNav />
      <Suspense fallback={null}>
        <VisualInspectorHUD />
      </Suspense>
    </main>
  );
}

export default Index;
