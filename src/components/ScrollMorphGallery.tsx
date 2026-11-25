import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useNavigate } from "@tanstack/react-router";
import { VISAS, Visa } from "@/data/visas";

export type AnimationPhase = "scatter" | "line" | "circle" | "bottom-strip";

const IMG_WIDTH = 68;
const IMG_HEIGHT = 96;
const TOTAL_IMAGES = 20;

const DESTINATION_SLUG_MAP: Record<string, string> = {
  USA: "usa",
  "United Kingdom": "uk",
  Canada: "canada",
  Australia: "australia",
  China: "china",
  Japan: "japan",
  Turkey: "turkey",
  Brazil: "brazil",
  Philippines: "philippines",
  Vietnam: "vietnam",
  Bangladesh: "bangladesh",
  Cyprus: "cyprus",
  Ireland: "ireland",
  Taiwan: "taiwan",
  "Europe (Schengen)": "europe",
  "New Zealand": "new-zealand",
  Dubai: "dubai",
  Singapore: "singapore",
  Malaysia: "malaysia",
  Thailand: "thailand",
  Indonesia: "indonesia",
  Russia: "russia",
  Egypt: "egypt",
  "Saudi Arabia": "saudi-arabia",
  "South Africa": "south-africa",
  "Sri Lanka": "sri-lanka",
};

interface FlipCardProps {
  visa: Visa;
  onSelect: (visa: Visa) => void;
  innerRef: (el: HTMLDivElement | null) => void;
}

function FlipCard({ visa, onSelect, innerRef }: FlipCardProps) {
  return (
    <div
      ref={innerRef}
      style={{
        position: "absolute",
        width: IMG_WIDTH,
        height: IMG_HEIGHT,
        top: "50%",
        left: "50%",
        marginTop: -IMG_HEIGHT / 2,
        marginLeft: -IMG_WIDTH / 2,
        willChange: "transform, opacity",
      }}
      className="cursor-pointer group select-none"
      onClick={() => onSelect(visa)}
      role="button"
      tabIndex={0}
      aria-label={visa.name}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(visa);
        }
      }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-xl shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl">
        <img
          src={visa.img}
          alt={visa.name}
          className="h-full w-full object-cover object-center pointer-events-none"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}

// Linear interpolation
const lerp = (start: number, end: number, t: number) => start * (1 - t) + end * t;
const clamp = (val: number, min: number, max: number) => Math.min(Math.max(val, min), max);

export function ScrollMorphGallery() {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const introTitleRef = useRef<HTMLHeadingElement>(null);
  const arcContentRef = useRef<HTMLDivElement>(null);

  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [introPhase, setIntroPhase] = useState<AnimationPhase>("scatter");

  // Take the first 20 countries from the visas database
  const visaItems = useMemo(() => VISAS.slice(0, TOTAL_IMAGES), []);

  // Scatter positions
  const scatterPositions = useMemo(() => {
    return visaItems.map(() => ({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 900,
      rotation: (Math.random() - 0.5) * 180,
      scale: 0.6,
      opacity: 0,
    }));
  }, [visaItems]);

  // Keep latest mutable animation states
  const animState = useRef({
    smoothProgress: 0,
    parallaxX: 0,
    introPhase: "scatter" as AnimationPhase,
    containerWidth: 0,
    containerHeight: 0,
  });

  // Navigate to country page or scroll to directory
  const handleSelectVisa = useCallback(
    (visa: Visa) => {
      const slug = DESTINATION_SLUG_MAP[visa.name];
      if (slug) {
        navigate({ to: `/visa/${slug}` });
      } else {
        const el = document.getElementById("countries");
        if (el) {
          const lenis = (
            window as unknown as {
              __lenis?: {
                scrollTo: (target: HTMLElement, options?: { duration?: number }) => void;
              };
            }
          ).__lenis;
          if (lenis) {
            lenis.scrollTo(el, { duration: 1.2 });
          } else {
            el.scrollIntoView();
          }
        }
      }
    },
    [navigate],
  );

  // Trigger intro animation sequence when section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasEnteredView) {
          setHasEnteredView(true);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEnteredView]);

  // Execute frame calculation and direct transform updates
  const renderCards = useCallback(() => {
    const {
      introPhase: phase,
      containerWidth,
      containerHeight,
      smoothProgress,
      parallaxX,
    } = animState.current;
    const cards = cardElementsRef.current;
    if (!cards || cards.length === 0 || containerWidth === 0) return;

    // 1. Scatter Phase
    if (phase === "scatter") {
      cards.forEach((card, i) => {
        if (!card) return;
        const s = scatterPositions[i] || { x: 0, y: 0, rotation: 0, scale: 0.6, opacity: 0 };
        card.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.rotation}deg) scale(${s.scale})`;
        card.style.opacity = `${s.opacity}`;
      });
      if (introTitleRef.current) introTitleRef.current.style.opacity = "0";
      if (arcContentRef.current) arcContentRef.current.style.opacity = "0";
      return;
    }

    // 2. Line Phase
    if (phase === "line") {
      const lineSpacing = 82;
      const lineTotalWidth = TOTAL_IMAGES * lineSpacing;
      cards.forEach((card, i) => {
        if (!card) return;
        const lineX = i * lineSpacing - lineTotalWidth / 2;
        card.style.transform = `translate3d(${lineX}px, 0px, 0) rotate(0deg) scale(1)`;
        card.style.opacity = "1";
      });
      if (introTitleRef.current) introTitleRef.current.style.opacity = "0";
      if (arcContentRef.current) arcContentRef.current.style.opacity = "0";
      return;
    }

    // 3. Circle Phase & Morph into Bottom Arc
    const isMobile = containerWidth < 768;
    const minDimension = Math.min(containerWidth, containerHeight);

    // Mappings from progress
    // circleRotate: [0, 0.25] -> [0, 50]
    const circleProgress = clamp(smoothProgress / 0.25, 0, 1);
    const circleRotValue = circleProgress * 50;

    // morphProgress: [0.20, 0.75] -> [0, 1]
    const morphProgress = clamp((smoothProgress - 0.2) / 0.55, 0, 1);

    // scrollRotate: [0.70, 1.00] -> [0, 360]
    const scrollRotateProgress = clamp((smoothProgress - 0.7) / 0.3, 0, 1);
    const rotateValue = scrollRotateProgress * 360;

    // Circle calculation
    const circleRadius = Math.min(minDimension * 0.4, 390);

    // Rainbow Arch calculation
    const baseRadius = Math.min(containerWidth, containerHeight * 1.5);
    const arcRadius = baseRadius * (isMobile ? 1.4 : 1.15);
    const arcApexY = containerHeight * (isMobile ? 0.35 : 0.25);
    const arcCenterY = arcApexY + arcRadius;

    const spreadAngle = isMobile ? 110 : 140;
    const startAngle = -90 - spreadAngle / 2;
    const step = spreadAngle / (TOTAL_IMAGES - 1);
    const maxRotation = spreadAngle * 0.8;
    const boundedRotation = -(rotateValue / 360) * maxRotation;

    cards.forEach((card, i) => {
      if (!card) return;
      // Circle pos
      const circleAngle = (i / TOTAL_IMAGES) * 360 + circleRotValue;
      const circleRad = (circleAngle * Math.PI) / 180;
      const circleX = Math.cos(circleRad) * circleRadius;
      const circleY = Math.sin(circleRad) * circleRadius;
      const circleRotation = circleAngle + 90;

      // Arc pos
      const currentArcAngle = startAngle + i * step + boundedRotation;
      const arcRad = (currentArcAngle * Math.PI) / 180;
      const arcX = Math.cos(arcRad) * arcRadius + parallaxX;
      const arcY = Math.sin(arcRad) * arcRadius + arcCenterY;
      const arcRotation = currentArcAngle + 90;
      const arcScale = isMobile ? 1.25 : 1.35;

      // Interpolate
      const x = lerp(circleX, arcX, morphProgress);
      const y = lerp(circleY, arcY, morphProgress);
      const rotation = lerp(circleRotation, arcRotation, morphProgress);
      const scale = lerp(1, arcScale, morphProgress);

      card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg) scale(${scale})`;
      card.style.opacity = "1";
    });

    // Intro Title Opacity & Scale
    if (introTitleRef.current) {
      if (phase === "circle" && morphProgress < 0.6) {
        const titleOpacity = Math.max(0, 1 - morphProgress * 1.8);
        introTitleRef.current.style.opacity = `${titleOpacity}`;
        introTitleRef.current.style.transform = `scale(1)`;
      } else {
        introTitleRef.current.style.opacity = "0";
      }
    }

    // Arc Content Opacity & translateY
    if (arcContentRef.current) {
      if (morphProgress >= 0.65) {
        const t = (morphProgress - 0.65) / 0.35;
        arcContentRef.current.style.opacity = `${t}`;
        arcContentRef.current.style.transform = `translateY(${25 * (1 - t)}px)`;
      } else {
        arcContentRef.current.style.opacity = "0";
        arcContentRef.current.style.transform = `translateY(25px)`;
      }
    }
  }, [scatterPositions]);

  // Measure container dimensions
  useEffect(() => {
    if (!containerRef.current) return;

    const updateSize = () => {
      if (!containerRef.current) return;
      animState.current.containerWidth = containerRef.current.offsetWidth;
      animState.current.containerHeight = containerRef.current.offsetHeight;
      renderCards();
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [renderCards]);

  // Intro sequence timers and spring animation: deferred until section enters viewport
  useEffect(() => {
    if (!hasEnteredView) {
      renderCards();
      return;
    }

    let isCancelled = false;
    let timer1: ReturnType<typeof setTimeout>;
    let timer2: ReturnType<typeof setTimeout>;
    let ctx: { revert: () => void } | null = null;

    import("gsap").then(({ gsap }) => {
      if (isCancelled) return;

      ctx = gsap.context(() => {
        const cards = cardElementsRef.current;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) {
          animState.current.introPhase = "circle";
          setIntroPhase("circle");
          renderCards();
          return;
        }

        // Transition from scatter to line
        timer1 = setTimeout(() => {
          if (isCancelled) return;
          animState.current.introPhase = "line";
          setIntroPhase("line");

          const lineSpacing = 82;
          const lineTotalWidth = TOTAL_IMAGES * lineSpacing;
          cards.forEach((card, i) => {
            if (!card) return;
            const lineX = i * lineSpacing - lineTotalWidth / 2;
            gsap.to(card, {
              x: lineX,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 0.7,
              ease: "power2.out",
              overwrite: "auto",
            });
          });
        }, 150);

        // Transition from line to circle
        timer2 = setTimeout(() => {
          if (isCancelled) return;
          animState.current.introPhase = "circle";
          setIntroPhase("circle");

          const width = animState.current.containerWidth || window.innerWidth;
          const height = animState.current.containerHeight || window.innerHeight;
          const minDimension = Math.min(width, height);
          const circleRadius = Math.min(minDimension * 0.4, 390);

          cards.forEach((card, i) => {
            if (!card) return;
            const circleAngle = (i / TOTAL_IMAGES) * 360;
            const circleRad = (circleAngle * Math.PI) / 180;
            const targetX = Math.cos(circleRad) * circleRadius;
            const targetY = Math.sin(circleRad) * circleRadius;

            gsap.to(card, {
              x: targetX,
              y: targetY,
              rotation: circleAngle + 90,
              scale: 1,
              opacity: 1,
              duration: 0.9,
              ease: "power2.out",
              overwrite: "auto",
            });
          });

          if (introTitleRef.current) {
            gsap.to(introTitleRef.current, {
              opacity: 1,
              scale: 1,
              duration: 0.8,
              ease: "power2.out",
            });
          }
        }, 650);
      }, containerRef);
    });

    return () => {
      isCancelled = true;
      clearTimeout(timer1);
      clearTimeout(timer2);
      if (ctx) ctx.revert();
    };
  }, [hasEnteredView, renderCards]);

  // Setup GSAP ScrollTrigger for smooth scrub morphing across 400vh
  useEffect(() => {
    if (!sectionRef.current || !hasEnteredView) return;

    let isCancelled = false;
    let ctx: { revert: () => void } | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (isCancelled || !sectionRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
            onUpdate: (self) => {
              if (animState.current.introPhase === "circle") {
                animState.current.smoothProgress = self.progress;
                renderCards();
              }
            },
          });
        }, sectionRef);
      },
    );

    return () => {
      isCancelled = true;
      if (ctx) ctx.revert();
    };
  }, [hasEnteredView, renderCards]);

  // Mouse Parallax across container
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !hasEnteredView) return;

    let isCancelled = false;
    let ctx: { revert: () => void } | null = null;
    let mouseHandler: ((e: MouseEvent) => void) | null = null;

    import("gsap").then(({ gsap }) => {
      if (isCancelled || !containerRef.current) return;

      ctx = gsap.context(() => {
        mouseHandler = (e: MouseEvent) => {
          if (animState.current.introPhase !== "circle") return;
          const rect = container.getBoundingClientRect();
          const relativeX = e.clientX - rect.left;
          const normalizedX = (relativeX / rect.width) * 2 - 1;
          const targetParallax = normalizedX * 80;

          gsap.to(animState.current, {
            parallaxX: targetParallax,
            duration: 0.5,
            ease: "power2.out",
            overwrite: "auto",
            onUpdate: () => {
              if (animState.current.smoothProgress > 0.1) {
                renderCards();
              }
            },
          });
        };

        container.addEventListener("mousemove", mouseHandler);
      }, containerRef);
    });

    return () => {
      isCancelled = true;
      if (container && mouseHandler) {
        container.removeEventListener("mousemove", mouseHandler);
      }
      if (ctx) ctx.revert();
    };
  }, [hasEnteredView, renderCards]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative min-h-[400vh] h-[400vh] bg-[#F8F0E5]"
      data-nav-theme="light"
    >
      <div
        ref={containerRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-[#F8F0E5]"
        style={{ perspective: "1000px" }}
      >
        {/* Subtle decorative background glow */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(circle_at_50%_35%,rgba(8,32,82,0.06),transparent_70%)]"
          aria-hidden="true"
        />

        {/* Phase 1 & 2 Intro Text (Fades out when morphing to arc) */}
        <div className="absolute z-0 flex flex-col items-center justify-center text-center pointer-events-none top-1/2 -translate-y-1/2 px-4">
          <h2
            ref={introTitleRef}
            style={{ opacity: 0, transform: "scale(0.95)", willChange: "opacity, transform" }}
            className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#082052] font-display uppercase"
          >
            40+ Global Destinations
          </h2>
        </div>

        {/* Phase 3 Arc Active Content (Fades in over the rainbow arch) */}
        <div
          ref={arcContentRef}
          style={{ opacity: 0, transform: "translateY(25px)", willChange: "opacity, transform" }}
          className="absolute top-[38%] md:top-[40%] -translate-y-1/2 z-10 flex flex-col items-center justify-center text-center px-4 max-w-xl pointer-events-none"
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#082052] tracking-tight font-display mb-2">
            Explore Visa Destinations
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#082052]/75 max-w-lg leading-relaxed">
            Scroll through our curated destinations or click any card to explore visa requirements.
          </p>
        </div>

        {/* Cards Scene Canvas */}
        <div className="relative flex items-center justify-center w-full h-full pointer-events-auto">
          {visaItems.map((visa, i) => (
            <FlipCard
              key={visa.name}
              visa={visa}
              onSelect={handleSelectVisa}
              innerRef={(el) => {
                cardElementsRef.current[i] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
