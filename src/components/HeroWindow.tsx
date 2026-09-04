import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";

import frameAsset from "@/assets/window-frame.webp";
import cloudSeaAsset from "@/assets/cloud-sea.webp";
import sceneUsa from "@/assets/scene-usa.jpg";
import sceneCanada from "@/assets/scene-canada.jpg";
import sceneUk from "@/assets/scene-uk.jpg";
import sceneJapan from "@/assets/scene-japan.jpg";
import sceneEurope from "@/assets/scene-europe.jpg";
import cloudWipe from "@/assets/cloud-wipe.jpg";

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
  const scrollCloudRef = useRef<HTMLDivElement>(null);
  const fullCloudRef = useRef<HTMLDivElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);
  const cap1Ref = useRef<HTMLDivElement>(null);
  const cap2Ref = useRef<HTMLDivElement>(null);
  const cap3Ref = useRef<HTMLDivElement>(null);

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

  /* Cinematic scroll: clouds fill the window, then we fly into them */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none", autoRound: false },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          fastScrollEnd: true,
        },
      });

      gsap.set([cap1Ref.current, cap2Ref.current, cap3Ref.current], {
        autoAlpha: 0,
      });

      tl.to(contentRef.current, { opacity: 0, y: -40, duration: 0.15 }, 0)
        .to(scrollCloudRef.current, { opacity: 1, duration: 0.2 }, 0.05)
        .to(
          scrollCloudRef.current,
          { xPercent: -15, yPercent: -8, scale: 1.25, duration: 0.95 },
          0.2,
        )
        .to(".scene-blur", { opacity: 0, duration: 0.15 }, 0.05)
        .to(
          wrapRef.current,
          { scale: 12.0, rotation: -3, xPercent: -2, yPercent: -1, duration: 0.95 },
          0.2,
        )
        .to(".scene-img", { scale: 0.18, duration: 0.95 }, 0.2)
        .to(frameRef.current, { opacity: 0, filter: "blur(6px)", duration: 0.5 }, 0.5)
        .to(wallRef.current, { opacity: 0, filter: "blur(4px)", duration: 0.5 }, 0.5)
        .to(
          fullCloudRef.current,
          { opacity: 1, scale: 1.35, xPercent: -18, yPercent: -10, duration: 0.6 },
          0.5,
        )
        // CAPTION 1: Fades in, holds steadily on screen, fades completely out
        .to(cap1Ref.current, { autoAlpha: 1, duration: 0.1 }, 1.0)
        .to(cap1Ref.current, { autoAlpha: 0, duration: 0.08 }, 1.45)
        // CLEAR PAUSE (1.53 - 1.85): Pure cloud drift, zero text on screen, impossible to overlap
        // CAPTION 2: Starts only after the pause has finished
        .to(cap2Ref.current, { autoAlpha: 1, duration: 0.1 }, 1.85)
        .to(cap2Ref.current, { autoAlpha: 0, duration: 0.08 }, 2.3)
        // CLEAR PAUSE (2.38 - 2.70): Pure cloud drift, zero text on screen, impossible to overlap
        // CAPTION 3: Starts only after the pause has finished
        .to(cap3Ref.current, { autoAlpha: 1, duration: 0.1 }, 2.7)
        .to(cap3Ref.current, { autoAlpha: 0, duration: 0.08 }, 3.15)
        // Smooth fade into next section background
        .to(dimRef.current, { opacity: 1, duration: 0.15 }, 3.25);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* Logo travels from the centre of the hero up into the navbar */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const el = document.getElementById("brand-logo");
    if (!el) return;

    const ctx = gsap.context(() => {
      // Ensure GSAP manages translate via percent so center is always the pivot
      gsap.set(el, { xPercent: -50, yPercent: -50, transformOrigin: "50% 50%" });

      gsap.to(el, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=420",
          scrub: true,
          invalidateOnRefresh: true,
        },
        ease: "power2.inOut",
        x: () => {
          const vw = window.innerWidth;
          const slot = document.getElementById("navbar-brand-slot");
          if (slot) {
            const rect = slot.getBoundingClientRect();
            if (rect.width > 0) {
              const targetCenterX = rect.left + rect.width / 2;
              return targetCenterX - vw * 0.5;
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
              const targetCenterY = rect.top + rect.height / 2;
              return targetCenterY - vh * 0.5;
            }
          }
          const navCenter = window.innerWidth >= 768 ? 46 : 28;
          return navCenter - vh * 0.5;
        },
        scale: () => {
          const vw = window.innerWidth;
          if (vw >= 768) {
            // Full original logo size (54px tall) on desktop
            return 54 / (el.offsetWidth * (174 / 416));
          }
          const slot = document.getElementById("navbar-brand-slot");
          const targetH = slot && slot.offsetHeight > 0 ? slot.offsetHeight : vw >= 640 ? 32 : 30;
          const initialH = el.offsetHeight || el.offsetWidth * (174 / 416) || 48;
          return targetH / initialH;
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={sectionRef} className="theme-dark relative h-[500vh] bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Cabin wall ambience */}
        <div ref={wallRef} className="absolute inset-0 cabin-wall" />

        {/* Window stage: responsive small on mobile, full edge-to-edge max(100vw,220vh) on desktop */}
        <div className="absolute inset-0">
          <div className="absolute left-1/2 top-1/2 w-[max(68vw,145vh)] -translate-x-[50.45%] -translate-y-[49.15%] md:w-[max(100vw,220vh)] md:-translate-x-1/2 md:-translate-y-[49.1%]">
            <div
              ref={wrapRef}
              className="relative aspect-[1487/703] w-[max(68vw,145vh)] will-change-transform md:w-[max(100vw,220vh)]"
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
                        decoding="async"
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
              <img
                ref={frameRef}
                src={frameAsset}
                alt=""
                aria-hidden
                className="pointer-events-none absolute inset-0 h-full w-full select-none"
                decoding="async"
              />
            </div>
          </div>
        </div>

        <div
          ref={contentRef}
          className="pointer-events-none absolute inset-0 flex flex-col justify-between px-4 sm:px-8 md:px-16 pt-[16.5vh] pb-[16vh] sm:pt-[17vh] sm:pb-[16.5vh] md:py-28"
        >
          <div className="pointer-events-auto mx-auto w-full max-w-[1350px] px-0 text-left">
            <h1 className="display-xl rise max-w-[16ch] text-[clamp(1.15rem,3.6vw,2.92rem)] md:text-[clamp(1.5rem,3.2vw,2.92rem)] leading-[1.18] md:leading-[1.22]">
              Your Journey,
              <br />
              Our Commitment to
              <br />
              Excellence
              <span className="mt-[0.45em] sm:mt-[0.55em] block text-[0.88em]">
                – <span style={{ color: "#4F46E5" }}>My Own Holidays</span>
              </span>
            </h1>
          </div>

          <div className="pointer-events-auto mx-auto flex w-full max-w-[1350px] px-0 items-end justify-between">
            {/* Scroll down indicator button (desktop & tablet) */}
            <div className="hidden sm:flex items-center">
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({
                    top: window.innerHeight * 1.5,
                    behavior: "smooth",
                  });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-white/90 hover:text-white hover:bg-white/20 transition-all cursor-pointer shadow-lg active:scale-95"
              >
                <span>Scroll to explore</span>
                <ChevronDown className="h-3.5 w-3.5 animate-bounce text-white" />
              </button>
            </div>

            {/* Destination Selector & CTA + Mobile Scroll Guide */}
            <div className="rise flex max-w-md flex-col items-end gap-2.5 sm:gap-4 md:gap-5 text-right ml-auto">
              <div>
                <p className="display-md text-[clamp(1rem,2.8vw,2.2rem)] md:text-[clamp(1.4rem,2.5vw,2.2rem)]">
                  Where do you wanna go?
                </p>
                <p className="display-md mt-0.5 sm:mt-1 h-[1.2em] text-[clamp(1.15rem,3.4vw,2.5rem)] md:text-[clamp(1.5rem,2.8vw,2.5rem)] text-primary font-semibold">
                  <span key={ROTATING[rotate]} className="inline-block rise">
                    {ROTATING[rotate]}
                  </span>
                </p>
              </div>

              <div className="flex flex-col items-end gap-1.5 w-full">
                <a
                  href="#countries"
                  className="max-w-full truncate rounded-full bg-primary px-4 sm:px-7 py-2 sm:py-3 text-[0.6rem] sm:text-[0.68rem] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-primary-foreground transition-opacity duration-500 hover:opacity-80 text-center"
                >
                  CHOOSE YOUR VISA DESTINATION
                </a>

                {/* Mobile scroll indicator attached inside window bounds */}
                <button
                  type="button"
                  onClick={() => {
                    window.scrollTo({
                      top: window.innerHeight * 1.5,
                      behavior: "smooth",
                    });
                  }}
                  className="inline-flex sm:hidden items-center gap-1 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-white/80 hover:text-white transition-colors cursor-pointer pt-0.5"
                  aria-label="Scroll to explore"
                >
                  <span>Scroll down</span>
                  <ChevronDown className="h-3 w-3 animate-bounce text-white" />
                </button>
              </div>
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

        {/* Copy revealed while drifting through the clouds */}
        <div className="pointer-events-none absolute inset-0">
          <div
            ref={cap1Ref}
            className="absolute inset-0 flex items-center justify-center px-4 sm:px-8 text-center opacity-0 will-change-[opacity]"
          >
            <p className="display-xl max-w-4xl text-[clamp(1.2rem,3.4vw,2.8rem)] md:text-[clamp(1.5rem,3.4vw,2.8rem)] font-bold leading-[1.4] text-[#082052] drop-shadow-sm">
              My Own Holidays is a trusted travel company, helping people explore the world since
              2006.
            </p>
          </div>
          <div
            ref={cap2Ref}
            className="absolute inset-0 flex items-center justify-center px-4 sm:px-8 text-center opacity-0 will-change-[opacity]"
          >
            <p className="display-xl max-w-4xl text-[clamp(1.2rem,3.4vw,2.8rem)] md:text-[clamp(1.5rem,3.4vw,2.8rem)] font-bold leading-[1.4] text-[#082052] drop-shadow-sm">
              With 100,000+ happy customers, 20+ destinations, and 3 global branches,
            </p>
          </div>
          <div
            ref={cap3Ref}
            className="absolute inset-0 flex items-center justify-center px-4 sm:px-8 text-center opacity-0 will-change-[opacity]"
          >
            <p className="display-xl max-w-4xl text-[clamp(1.2rem,3.4vw,2.8rem)] md:text-[clamp(1.5rem,3.4vw,2.8rem)] font-bold leading-[1.4] text-[#082052] drop-shadow-sm">
              we combine years of experience with passionate expertise to make every journey
              seamless, memorable, and stress-free.
            </p>
          </div>
        </div>

        {/* Return to the cabin dark for the rest of the page */}
        <div
          ref={dimRef}
          className="pointer-events-none absolute inset-0 opacity-0"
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
