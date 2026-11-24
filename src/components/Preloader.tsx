import { useEffect, useState } from "react";
import logoAsset from "@/assets/myown-logo.png";
import frameAsset from "@/assets/window-frame.webp";
import cloudSeaAsset from "@/assets/cloud-sea.webp";
import sceneUsa from "@/assets/scene-usa.webp";

export function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [gone, setGone] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    setMounted(true);

    if (
      (typeof window !== "undefined" && sessionStorage.getItem("preloader-shown") === "1") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setGone(true);
      return;
    }

    let isMounted = true;
    let fadeTimer: ReturnType<typeof setTimeout>;
    let goneTimer: ReturnType<typeof setTimeout>;
    const startTime = Date.now();

    const criticalImages = [sceneUsa, frameAsset, cloudSeaAsset];
    const imagePromises = criticalImages.map((src) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
        if (img.complete) {
          resolve();
        }
      });
    });

    const fontsPromise =
      typeof document !== "undefined" && document.fonts ? document.fonts.ready : Promise.resolve();

    const assetsLoaded = Promise.all([...imagePromises, fontsPromise]);
    const hardCapTimeout = new Promise((resolve) => setTimeout(resolve, 350));

    Promise.race([assetsLoaded, hardCapTimeout]).then(() => {
      if (!isMounted) return;
      const elapsed = Date.now() - startTime;
      const remainingMin = Math.max(0, 150 - elapsed);

      fadeTimer = setTimeout(() => {
        if (!isMounted) return;
        setFading(true);

        goneTimer = setTimeout(() => {
          if (!isMounted) return;
          setGone(true);
          try {
            sessionStorage.setItem("preloader-shown", "1");
          } catch {
            // ignore
          }
        }, 250);
      }, remainingMin);
    });

    return () => {
      isMounted = false;
      clearTimeout(fadeTimer);
      clearTimeout(goneTimer);
    };
  }, []);

  if (!mounted || gone) return null;

  return (
    <div
      aria-hidden
      className="theme-dark pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-500 ease-out"
      style={{ opacity: fading ? 0 : 1 }}
    >
      <div className="flex flex-col items-center select-none">
        {/* Logo with breathing fade pulse */}
        <div className="animate-[pulse_2s_infinite_ease-in-out]">
          <img
            src={logoAsset}
            alt="MyOwn Holidays"
            width={416}
            height={174}
            className="h-auto w-[160px] sm:w-[190px] object-contain brightness-0 invert"
          />
        </div>

        {/* Minimal sweep progress bar */}
        <div className="mt-8 h-[2px] w-24 bg-white/10 rounded-full overflow-hidden relative">
          <div
            className="absolute inset-y-0 left-0 bg-white rounded-full animate-[loading-bar_1.8s_ease-in-out_infinite]"
            style={{ width: "40%" }}
          />
        </div>
      </div>

      <style>{`
        @keyframes loading-bar {
          0% {
            left: -40%;
          }
          50% {
            left: 100%;
          }
          100% {
            left: 100%;
          }
        }
      `}</style>
    </div>
  );
}
