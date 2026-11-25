import { useEffect, useRef } from "react";
import { useLocation } from "@tanstack/react-router";
import type Lenis from "lenis";
import { scheduleAfterLcp, yieldToMain } from "@/lib/afterLcp";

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

    const init = async () => {
      try {
        const [{ gsap }, { ScrollTrigger }, { default: LenisConstructor }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("lenis"),
        ]);

        if (isCancelled) return;
        await yieldToMain();
        if (isCancelled) return;

        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.defaults({
          scrub: 1.2,
        });

        await yieldToMain();
        if (isCancelled) return;

        const lenis = new LenisConstructor({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical",
          gestureOrientation: "vertical",
          smoothWheel: true,
          wheelMultiplier: 1.0,
          touchMultiplier: 1.6,
          syncTouch: true,
          syncTouchLerp: 0.08,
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
        gsap.ticker.lagSmoothing(0);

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

    const cancelSchedule = scheduleAfterLcp(() => {
      void init();
    });

    return () => {
      isCancelled = true;
      cancelSchedule();
      if (refreshTimer) clearTimeout(refreshTimer);
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
      if (lenisInstance) {
        import("gsap").then(({ gsap }) => {
          if (onTick) gsap.ticker.remove(onTick);
        });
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
