import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { MagneticFlightButton } from "./MagneticFlightButton";

import frameWebp800 from "@/assets/airplane-window-800.webp";
import frameWebp1280 from "@/assets/airplane-window-1280.webp";
import frameWebp1920 from "@/assets/airplane-window-1920.webp";
import frameAvif800 from "@/assets/airplane-window-800.avif";
import frameAvif1280 from "@/assets/airplane-window-1280.avif";
import frameAvif1920 from "@/assets/airplane-window-1920.avif";
import cloudSeaAsset from "@/assets/cloud-sea.webp";
import sceneUsa from "@/assets/scene-usa.webp";
import sceneCanada from "@/assets/scene-canada.webp";
import sceneUk from "@/assets/scene-uk.webp";
import sceneJapan from "@/assets/scene-japan.webp";
import sceneEurope from "@/assets/scene-europe.webp";
import cloudWipe from "@/assets/cloud-wipe.webp";

const SCENES = [
  { src: sceneUsa, label: "United States" },
  { src: sceneCanada, label: "Canada" },
  { src: sceneUk, label: "United Kingdom" },
  { src: sceneJapan, label: "Japan" },
  { src: sceneEurope, label: "Europe · Monaco" },
];

const ROTATING = [
  "Russia",
  "Singapore",
  "Indonesia",
  "Georgia",
  "Azerbaijan",
  "South Korea",
  "Australia",
  "New Zealand",
  "Qatar",
  "Bahrain",
  "Cambodia",
  "Colombia",
];

const HOLD = 2000;
const WIPE = 1000;

export function HeroWindow() {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLImageElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bookBtnRef = useRef<HTMLDivElement>(null);
  const leftHeadlineRef = useRef<HTMLDivElement>(null);
  const rightHeadlineRef = useRef<HTMLDivElement>(null);
  const scrollBlockRef = useRef<HTMLDivElement>(null);
  const scrollCloudRef = useRef<HTMLDivElement>(null);
  const fullCloudRef = useRef<HTMLDivElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);

  const [index, setIndex] = useState(0);
  const [wiping, setWiping] = useState(false);
  const [rotate, setRotate] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRotate((r) => (r + 1) % ROTATING.length), 1600);
    return () => clearInterval(id);
  }, []);

  /* Automatic destination sequence with soft cloud wipes */
  useEffect(() => {
    let t2: ReturnType<typeof setTimeout>;

    const tick = () => {
      // Only transition destinations if the user is at the top of the page
      if (window.scrollY < 50) {
        setWiping(true);
        t2 = setTimeout(() => {
          setIndex((i) => (i + 1) % SCENES.length);
          setWiping(false);
        }, WIPE);
      }
    };

    const id = setInterval(tick, HOLD + WIPE);

    return () => {
      clearInterval(id);
      clearTimeout(t2);
    };
  }, [index]);

  /* Cinematic scroll & logo flight: deferred until after first paint */
  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let isCancelled = false;

    const init = async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

        if (isCancelled || !sectionRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const mm = gsap.matchMedia();

          mm.add(
            {
              isDesktop: "(min-width: 768px)",
              isMobile: "(max-width: 767px)",
              reduceMotion: "(prefers-reduced-motion: reduce)",
            },
            (context) => {
              const { reduceMotion } = context.conditions!;
              if (reduceMotion) {
                return;
              }

              const tl = gsap.timeline({
                defaults: { ease: "none", autoRound: false },
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top top",
                  end: "bottom bottom",
                  scrub: 1.2,
                  fastScrollEnd: true,
                },
              });

              // Initial transform origins
              gsap.set(leftHeadlineRef.current, { transformOrigin: "right center" });
              gsap.set(rightHeadlineRef.current, { transformOrigin: "left center" });
              gsap.set(scrollBlockRef.current, { transformOrigin: "right bottom" });

              tl.to(
                leftHeadlineRef.current,
                { xPercent: -130, scale: 2.2, opacity: 0, ease: "none", duration: 0.32 },
                0,
              )
                .to(
                  rightHeadlineRef.current,
                  { xPercent: 130, scale: 2.2, opacity: 0, ease: "none", duration: 0.32 },
                  0,
                )
                .to(
                  scrollBlockRef.current,
                  {
                    xPercent: 80,
                    yPercent: 80,
                    scale: 1.4,
                    opacity: 0,
                    ease: "none",
                    duration: 0.25,
                  },
                  0,
                )
                .to(
                  bookBtnRef.current,
                  { scale: 1.8, yPercent: 60, opacity: 0, ease: "none", duration: 0.25 },
                  0.04,
                )
                .to(scrollCloudRef.current, { opacity: 1, duration: 0.2 }, 0.05)
                .to(".scene-img", { opacity: 0, duration: 0.2 }, 0.05)
                .to(".scene-blur", { opacity: 0, duration: 0.15 }, 0.05)
                .to(
                  scrollCloudRef.current,
                  { xPercent: -15, yPercent: -8, scale: 1.25, duration: 0.6 },
                  0.2,
                )
                .to(
                  wrapRef.current,
                  { scale: 12.0, rotation: -3, xPercent: -2, yPercent: -1, duration: 0.6 },
                  0.2,
                )
                .to(".scene-img", { scale: 0.18, duration: 0.6 }, 0.2)
                .to(frameRef.current, { opacity: 0, duration: 0.3 }, 0.45)
                .to(wallRef.current, { opacity: 0, duration: 0.3 }, 0.45)
                .to(
                  fullCloudRef.current,
                  { opacity: 1, scale: 1.35, xPercent: -18, yPercent: -10, duration: 0.35 },
                  0.45,
                )
                .to(dimRef.current, { opacity: 1, duration: 0.25 }, 0.75);

              // Brand logo flight from hero center to navbar slot
              const el = document.getElementById("brand-logo");
              if (el) {
                gsap.set(el, { xPercent: -50, yPercent: -50, transformOrigin: "50% 50%" });

                gsap.to(el, {
                  scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=1100",
                    scrub: 1.2,
                    invalidateOnRefresh: true,
                  },
                  ease: "none",
                  x: () => {
                    const vw = window.innerWidth;
                    const slot = document.getElementById("navbar-brand-slot");
                    if (slot) {
                      const rect = slot.getBoundingClientRect();
                      if (rect.width > 0) {
                        return rect.left + rect.width / 2 - vw * 0.5;
                      }
                    }
                    const pad = vw >= 768 ? 64 : vw >= 640 ? 32 : 16;
                    const slotW = vw >= 768 ? 130 : vw >= 640 ? 76 : 72;
                    const left = Math.max(0, (vw - 2 * pad - 1350) / 2) + pad;
                    return left + slotW / 2 - vw * 0.5;
                  },
                  y: () => {
                    const vh = window.innerHeight;
                    const slot = document.getElementById("navbar-brand-slot");
                    if (slot) {
                      const rect = slot.getBoundingClientRect();
                      if (rect.height > 0) {
                        return rect.top + rect.height / 2 - vh * 0.5;
                      }
                    }
                    const navCenter = window.innerWidth >= 768 ? 46 : 28;
                    return navCenter - vh * 0.5;
                  },
                  scale: () => {
                    const vw = window.innerWidth;
                    if (vw >= 768) {
                      return 54 / (el.offsetWidth * (174 / 416));
                    }
                    const slot = document.getElementById("navbar-brand-slot");
                    const targetH =
                      slot && slot.offsetHeight > 0 ? slot.offsetHeight : vw >= 640 ? 32 : 30;
                    const initialH = el.offsetHeight || el.offsetWidth * (174 / 416) || 48;
                    return targetH / initialH;
                  },
                });
              }
            },
          );
        }, sectionRef);

        ScrollTrigger.refresh();
      } catch (err) {
        console.error("HeroWindow GSAP initialization failed:", err);
      }
    };

    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(() => {
        void init();
      });
    } else {
      timeoutId = setTimeout(() => {
        void init();
      }, 1);
    }

    return () => {
      isCancelled = true;
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section id="home" ref={sectionRef} className="theme-dark relative h-[420vh] bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Cabin wall ambience */}
        <div ref={wallRef} className="absolute inset-0 cabin-wall" />

        {/* Window stage: edge-to-edge max(100vw, 215vh) across all viewports to guarantee 100% vertical and horizontal coverage */}
        <div className="absolute inset-0">
          <div className="absolute left-1/2 top-1/2 w-[max(100vw,215vh)] -translate-x-1/2 -translate-y-[49.1%]">
            <div
              ref={wrapRef}
              className="relative aspect-[1487/703] w-[max(100vw,215vh)] will-change-transform"
              style={{ transformOrigin: "50.5% 49.1%" }}
            >
              <svg className="absolute h-0 w-0" aria-hidden="true">
                <defs>
                  <clipPath id="windowClip" clipPathUnits="objectBoundingBox">
                    <path d="M 0.438 0.202 L 0.573 0.202 C 0.597 0.202, 0.614 0.320, 0.614 0.4915 C 0.614 0.663, 0.597 0.781, 0.573 0.781 L 0.438 0.781 C 0.414 0.781, 0.395 0.663, 0.395 0.4915 C 0.395 0.320, 0.414 0.202, 0.438 0.202 Z" />
                  </clipPath>
                </defs>
              </svg>

              {/* Everything below is clipped to the exact window opening */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: "url(#windowClip)",
                  WebkitClipPath: "url(#windowClip)",
                }}
              >
                {SCENES.map((scene, i) => {
                  const isActive = i === index;
                  return (
                    <div
                      key={scene.label}
                      className="absolute inset-0 transition-opacity duration-[1600ms] ease-out"
                      style={{ opacity: isActive ? 1 : 0 }}
                    >
                      <div
                        aria-hidden
                        className="scene-blur absolute inset-0 scale-110 bg-cover bg-center blur-2xl will-change-[opacity]"
                        style={{ backgroundImage: `url(${scene.src})` }}
                      />
                      <img
                        src={scene.src}
                        alt={`View of ${scene.label} from an aircraft window`}
                        className="scene-img absolute inset-0 h-full w-full object-contain will-change-transform"
                        loading={i === 0 ? "eager" : "lazy"}
                        decoding={i === 0 ? "sync" : "async"}
                        fetchPriority={i === 0 ? "high" : "auto"}
                        width={1600}
                        height={900}
                      />
                    </div>
                  );
                })}

                {/* soft cloud wipe between destinations */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-opacity duration-[1000ms] ease-in-out"
                  style={{
                    backgroundImage: `url(${cloudWipe})`,
                    opacity: wiping ? 1 : 0,
                  }}
                />

                {/* final cloud cover, driven by scroll */}
                <div
                  ref={scrollCloudRef}
                  className="absolute -inset-[10%] bg-cover bg-center opacity-0 will-change-transform animate-[cloud-drift-gpu_5s_ease-in-out_infinite]"
                  style={{
                    backgroundImage: `url(${cloudSeaAsset})`,
                    backfaceVisibility: "hidden",
                    transform: "translate3d(0,0,0)",
                  }}
                />

                {/* glass reflection */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-foreground/12 via-transparent to-foreground/5" />
              </div>

              {/* Static cabin window frame */}
              <picture className="pointer-events-none absolute inset-0 h-full w-full select-none">
                <source
                  type="image/avif"
                  srcSet={`${frameAvif800} 800w, ${frameAvif1280} 1280w, ${frameAvif1920} 1920w`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 100vw, 1920px"
                />
                <source
                  type="image/webp"
                  srcSet={`${frameWebp800} 800w, ${frameWebp1280} 1280w, ${frameWebp1920} 1920w`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 100vw, 1920px"
                />
                <img
                  ref={frameRef}
                  src={frameWebp1920}
                  alt=""
                  aria-hidden
                  width={1920}
                  height={908}
                  fetchPriority="high"
                  decoding="sync"
                  className="pointer-events-none h-full w-full select-none object-fill"
                  onLoad={() => {
                    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
                      ScrollTrigger.refresh();
                    });
                  }}
                />
              </picture>

              {/* Interactive Magnetic Flight Button (resting directly at the bottom rim of the airplane window) */}
              <div
                ref={bookBtnRef}
                className="pointer-events-auto absolute left-[50.5%] top-[79.5%] -translate-x-1/2 -translate-y-1/2 z-30"
              >
                <div style={{ transform: "translateX(14px) translateY(-5px)" }}>
                  <MagneticFlightButton text="Book your Visa" href="#gallery" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Overlay Content: Exact 1:1 layout matching reference image and user adjustments */}
        <div
          ref={contentRef}
          className="pointer-events-none absolute inset-0 z-20 mx-auto w-full max-w-[1600px]"
        >
          {/* Top-Left Headline: 2 lines ("your journey / our commitment") */}
          <div
            id="hero-left-headline"
            className="pointer-events-auto absolute text-left"
            style={{
              top: "40vh",
              transform: "translateY(-95px)",
              right: "calc(50% + 23.2vh)",
            }}
          >
            <div ref={leftHeadlineRef} className="will-change-transform">
              <h1
                className="font-clash text-white tracking-[-0.025em] leading-[0.98] drop-shadow-[0_2px_20px_rgba(0,0,0,0.65)] whitespace-nowrap"
                style={{
                  fontSize: "clamp(1.8rem, 3.8vw, 4.3rem)",
                  fontWeight: 500,
                }}
              >
                <span className="block" style={{ transform: "translateX(-49px)" }}>
                  your journey
                </span>
                <span className="block" style={{ transform: "translateX(-49px)" }}>
                  our commitment
                </span>
              </h1>
            </div>
          </div>

          {/* Middle-Right Headline: 2 lines ("Pick your destination / [Country]") */}
          <div
            id="hero-right-headline"
            className="pointer-events-auto absolute text-left"
            style={{
              top: "59.5vh",
              left: "calc(50% + 26.6vh + 10px)",
            }}
          >
            <div ref={rightHeadlineRef} className="will-change-transform">
              <h2
                className="font-clash text-white tracking-[-0.025em] leading-[0.98] drop-shadow-[0_2px_20px_rgba(0,0,0,0.65)] whitespace-nowrap flex flex-col"
                style={{
                  fontSize: "clamp(1.4rem, 3.2vw, 3.6rem)",
                  fontWeight: 500,
                }}
              >
                <span
                  className="block text-white/90 text-left"
                  style={{ transform: "translateX(6px)" }}
                >
                  Pick your destination
                </span>
                <span
                  className="w-full text-right block"
                  style={{ transform: "translateX(6px) translateY(1px)" }}
                >
                  <span
                    key={ROTATING[rotate]}
                    className="inline-block text-white rise"
                    style={{ fontWeight: 600, transform: "translateX(-53px)" }}
                  >
                    {ROTATING[rotate]}
                  </span>
                </span>
              </h2>
            </div>
          </div>

          {/* Bottom-Right Scroll Block: Full horizontal white line + SCROLL DOWN + TO START THE JOURNEY */}
          <div
            ref={scrollBlockRef}
            className="pointer-events-auto absolute right-6 sm:right-12 md:right-16 lg:right-20 xl:right-24 bottom-[6vh] sm:bottom-[7vh] md:bottom-[7.5vh] w-full max-w-[360px] sm:max-w-[440px] flex flex-col items-end text-right will-change-transform"
          >
            {/* Full horizontal line */}
            <div className="w-full h-[1.5px] bg-white/80 mb-3 sm:mb-3.5 shadow-sm" />

            {/* Action row with SCROLL DOWN button and TO START THE JOURNEY */}
            <div className="w-full flex items-center justify-between text-white font-clash tracking-[0.18em] uppercase text-[0.7rem] sm:text-[0.76rem]">
              <button
                type="button"
                onClick={() => {
                  const target =
                    document.getElementById("gallery") || document.getElementById("countries");
                  if (window.__lenis) {
                    window.__lenis.scrollTo(target || window.innerHeight * 1.5, { duration: 1.2 });
                  } else if (target) {
                    target.scrollIntoView();
                  } else {
                    window.scrollTo({
                      top: window.innerHeight * 1.5,
                    });
                  }
                }}
                className="group inline-flex items-center gap-2 cursor-pointer select-none text-white hover:text-white/80 transition-colors focus:outline-none"
                aria-label="Scroll down to explore"
              >
                <span className="inline-block animate-arrow-down">
                  <ChevronDown className="w-3.5 h-3.5 text-white stroke-[2.5]" />
                </span>
                <span className="font-semibold tracking-[0.18em]">SCROLL DOWN</span>
              </button>

              <span className="text-white/70 font-normal tracking-[0.16em]">
                TO START THE JOURNEY
              </span>
            </div>
          </div>
        </div>

        {/* Flying into the clouds */}
        <div
          ref={fullCloudRef}
          className="pointer-events-none absolute -inset-[10%] bg-cover bg-center opacity-0 scale-100 will-change-transform animate-[cloud-drift-gpu_6s_ease-in-out_infinite]"
          style={{
            backgroundImage: `url(${cloudSeaAsset})`,
            backfaceVisibility: "hidden",
            transform: "translate3d(0,0,0)",
          }}
        />

        {/* Transition into #F8F0E5 background for the next section */}
        <div
          ref={dimRef}
          className="pointer-events-none absolute inset-0 opacity-0 z-20"
          style={{ backgroundColor: "#F8F0E5" }}
        />
      </div>

      <style>{`
        @keyframes cloud-drift-gpu {
          0% { transform: translate3d(0%, 0%, 0) scale(1.05); }
          50% { transform: translate3d(-5%, -3%, 0) scale(1.12); }
          100% { transform: translate3d(0%, 0%, 0) scale(1.05); }
        }
      `}</style>
    </section>
  );
}
