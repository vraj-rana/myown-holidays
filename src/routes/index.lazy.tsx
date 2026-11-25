import { useEffect, useRef, useState, lazy, Suspense, type ReactNode } from "react";
import { createLazyFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { HeroWindow } from "@/components/HeroWindow";

const ScrollMorphGallery = lazy(() =>
  import("@/components/ScrollMorphGallery").then((m) => ({ default: m.ScrollMorphGallery })),
);
const Countries = lazy(() =>
  import("@/components/Sections").then((m) => ({ default: m.Countries })),
);
const Contact = lazy(() => import("@/components/Sections").then((m) => ({ default: m.Contact })));
const Testimonials = lazy(() =>
  import("@/components/Testimonials").then((m) => ({ default: m.Testimonials })),
);
const VisualInspectorHUD = import.meta.env.DEV
  ? lazy(() =>
      import("@/components/VisualInspectorHUD").then((m) => ({ default: m.VisualInspectorHUD })),
    )
  : null;

function LazyOnView({ children, minHeight }: { children: ReactNode; minHeight: string }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!visible) {
    return <div ref={ref} style={{ minHeight }} />;
  }

  return <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense>;
}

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
      <HeroWindow />
      <LazyOnView minHeight="400vh">
        <ScrollMorphGallery />
      </LazyOnView>
      <LazyOnView minHeight="500px">
        <Countries />
      </LazyOnView>
      <LazyOnView minHeight="300px">
        <Testimonials />
      </LazyOnView>
      <LazyOnView minHeight="400px">
        <Contact />
      </LazyOnView>
      <SiteNav />
      {VisualInspectorHUD ? (
        <Suspense fallback={null}>
          <VisualInspectorHUD />
        </Suspense>
      ) : null}
    </main>
  );
}

export default Index;
