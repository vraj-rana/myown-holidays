import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useNavigate } from "@tanstack/react-router";
import { VISAS, Visa } from "@/data/visas";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { scrollToTarget } from "@/lib/scrollTo";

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
  const reducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const introTitleRef = useRef<HTMLHeadingElement>(null);
  const arcContentRef = useRef<HTMLDivElement>(null);

  const [hasEnteredView, setHasEnteredView] = useState(false);

  // Take the first 20 countries from the visas database
  const visaItems = useMemo(() => VISAS.slice(0, TOTAL_IMAGES), []);

  // Keep latest mutable animation states
  const animState = useRef({
    smoothProgress: 0,
    parallaxX: 0,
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
          scrollToTarget(el);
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
      { rootMargin: "100% 0px", threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEnteredView]);

  // Execute frame calculation and direct transform updates
  const renderCards = useCallback(() => {
    const { containerWidth, containerHeight, smoothProgress, parallaxX } = animState.current;
    const cards = cardElementsRef.current;
    if (!cards || cards.length === 0 || containerWidth === 0) return;

    // Circle Phase & Morph into Bottom Arc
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
      if (morphProgress < 0.6) {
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
  }, []);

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
  }, [renderCards, reducedMotion]);

  // Setup GSAP ScrollTrigger for smooth scrub morphing across 400vh
  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    let isCancelled = false;
    let ctx: { revert: () => void } | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (isCancelled || !sectionRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const progress = { value: 0 };
          gsap.to(progress, {
            value: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
            onUpdate: () => {
              animState.current.smoothProgress = progress.value;
              renderCards();
            },
          });
        }, sectionRef);
      },
    );

    return () => {
      isCancelled = true;
      if (ctx) ctx.revert();
    };
  }, [renderCards, reducedMotion]);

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

  if (reducedMotion) {
    return (
      <section
        id="gallery"
        className="bg-[#F8F0E5] px-6 py-16 text-[#082052]"
        data-nav-theme="light"
      >
        <h2 className="mb-8 text-3xl font-bold font-display">Explore Visa Destinations</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {visaItems.map((visa) => (
            <button
              key={visa.name}
              type="button"
              onClick={() => handleSelectVisa(visa)}
              className="overflow-hidden rounded-xl bg-white text-left font-semibold"
            >
              <img
                src={visa.img}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="block p-3">{visa.name}</span>
            </button>
          ))}
        </div>
      </section>
    );
  }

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

        {/* Circle Phase Intro Text (Fades out when morphing to arc) */}
        <div className="absolute z-0 flex flex-col items-center justify-center text-center pointer-events-none top-1/2 -translate-y-1/2 px-4">
          <h2
            ref={introTitleRef}
            style={{ opacity: 1, transform: "scale(1)", willChange: "opacity, transform" }}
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
