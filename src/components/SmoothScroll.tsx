import { useEffect, useRef } from "react";
import { useLocation } from "@tanstack/react-router";
import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function SmoothScroll() {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Respect prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // Enable Lenis only for (pointer: fine) devices (desktops/laptops with precise pointer)
    // Touch/mobile devices use high-performance native momentum scrolling
    if (!window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    let isCancelled = false;
    let onTick: ((time: number) => void) | null = null;
    let refreshTimer: ReturnType<typeof setTimeout> | null = null;
    let resizeHandler: (() => void) | null = null;
    let lenisInstance: Lenis | null = null;
    let removeTicker: (() => void) | null = null;

    const init = async () => {
      try {
        const [{ gsap }, { ScrollTrigger }, { default: LenisConstructor }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("lenis"),
        ]);

        if (isCancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const lenis = new LenisConstructor({
          lerp: 0.075,
          orientation: "vertical",
          gestureOrientation: "vertical",
          smoothWheel: true,
          wheelMultiplier: 0.85,
          syncTouch: false,
          infinite: false,
          autoResize: true,
        });

        lenisInstance = lenis;
        lenisRef.current = lenis;
        window.__lenis = lenis;

        // Synchronize Lenis with GSAP ScrollTrigger
        lenis.on("scroll", ScrollTrigger.update);

        // Drive Lenis from gsap.ticker
        onTick = (time: number) => {
          lenis.raf(time * 1000);
        };
        gsap.ticker.add(onTick);
        removeTicker = () => {
          if (onTick) gsap.ticker.remove(onTick);
        };

        refreshTimer = setTimeout(() => {
          ScrollTrigger.refresh();
        }, 400);

        resizeHandler = () => {
          lenis.resize();
          ScrollTrigger.refresh();
        };
        window.addEventListener("resize", resizeHandler);
      } catch (err) {
        console.error("Failed to initialize smooth scroll:", err);
      }
    };

    void init();

    return () => {
      isCancelled = true;
      if (refreshTimer) clearTimeout(refreshTimer);
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
      if (lenisInstance) {
        removeTicker?.();
        lenisInstance.destroy();
        delete window.__lenis;
        lenisRef.current = null;
      }
    };
  }, []);

  // On client-side route changes, reset scroll to top smoothly & refresh triggers
  useEffect(() => {
    if (typeof window === "undefined") return;
    const lenis = window.__lenis;
    if (lenis) {
      if (!window.location.hash) {
        lenis.scrollTo(0, { immediate: true });
      }
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.refresh();
      });
    }
  }, [location.pathname]);

  return null;
}
