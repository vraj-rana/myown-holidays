import { useEffect, useState } from "react";
import logoAsset from "@/assets/myown-logo.png";

export function Preloader() {
  const [gone, setGone] = useState(() => {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem("preloader-shown") === "1";
    }
    return false;
  });
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("preloader-shown") === "1") {
      return;
    }
    const a = setTimeout(() => setFading(true), 1600);
    const b = setTimeout(() => {
      setGone(true);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("preloader-shown", "1");
      }
    }, 2700);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden
      className="theme-dark pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-1000 ease-out"
      style={{ opacity: fading ? 0 : 1 }}
    >
      <div className="flex flex-col items-center select-none">
        {/* Logo with breathing fade pulse */}
        <div className="animate-[pulse_2s_infinite_ease-in-out]">
          <img
            src={logoAsset}
            alt="MyOwn Holidays"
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
