"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { motion, useTransform, useSpring, useMotionValue, useScroll } from "framer-motion";
import { useNavigate } from "@tanstack/react-router";
import { VISAS, Visa } from "@/data/visas";

export type AnimationPhase = "scatter" | "line" | "circle" | "bottom-strip";

const IMG_WIDTH = 68;
const IMG_HEIGHT = 96;
const TOTAL_IMAGES = 20;
const MAX_SCROLL = 3000;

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
  index: number;
  total: number;
  phase: AnimationPhase;
  target: { x: number; y: number; rotation: number; scale: number; opacity: number };
  onSelect: (visa: Visa) => void;
}

function FlipCard({ visa, phase, target, onSelect }: FlipCardProps) {
  return (
    <motion.div
      animate={{
        x: target.x,
        y: target.y,
        rotate: target.rotation,
        scale: target.scale,
        opacity: target.opacity,
      }}
      transition={
        phase === "circle"
          ? {
              duration: 0,
            }
          : {
              type: "spring",
              stiffness: 42,
              damping: 16,
            }
      }
      style={{
        position: "absolute",
        width: IMG_WIDTH,
        height: IMG_HEIGHT,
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
    </motion.div>
  );
}

// Linear interpolation
const lerp = (start: number, end: number, t: number) => start * (1 - t) + end * t;

export function ScrollMorphGallery() {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [introPhase, setIntroPhase] = useState<AnimationPhase>("scatter");
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [hasEnteredView, setHasEnteredView] = useState(false);

  // Take the first 20 countries from the visas database
  const visaItems = useMemo(() => VISAS.slice(0, TOTAL_IMAGES), []);

  // Measure container dimensions
  useEffect(() => {
    if (!containerRef.current) return;

    const handleResize = (entries: ResizeObserverEntry[]) => {
      for (const entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    };

    const observer = new ResizeObserver(handleResize);
    observer.observe(containerRef.current);

    setContainerSize({
      width: containerRef.current.offsetWidth,
      height: containerRef.current.offsetHeight,
    });

    return () => observer.disconnect();
  }, []);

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

  useEffect(() => {
    if (!hasEnteredView) return;

    const timer1 = setTimeout(() => setIntroPhase("line"), 150);
    const timer2 = setTimeout(() => setIntroPhase("circle"), 500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [hasEnteredView]);

  // Track page scroll through the tall sticky section across the 400vh container
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smooth damping/lerping (equivalent to scrub: 1.5 in GSAP / useSpring in Framer Motion)
  // Ensures fast scrolling smoothly interpolates through the entire animation without skipping
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 20,
    mass: 0.5,
    restDelta: 0.0001,
  });

  // 1. Circle rotation while in circle phase (scroll 0.0 to 0.25)
  // Ensures the circular constellation of 40+ destinations is fully visible and interactive
  const circleRotate = useTransform(smoothProgress, [0, 0.25], [0, 50]);

  // 2. Morph Progress: 0 (Circle) -> 1 (Rainbow Bottom Arc) mapped across 0.20 to 0.75 of scroll
  // Generous travel ensures the full morph unfolds smoothly at a comfortable reading pace
  const morphProgress = useTransform(smoothProgress, [0.20, 0.75], [0, 1]);

  // 3. Arc Rotation (Shuffle): Starts after morph completes (0.70 to 1.0 of scroll)
  const scrollRotate = useTransform(smoothProgress, [0.70, 1.0], [0, 360]);

  // Mouse Parallax across container
  const mouseX = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 30, damping: 20 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const relativeX = e.clientX - rect.left;
      const normalizedX = (relativeX / rect.width) * 2 - 1;
      mouseX.set(normalizedX * 80);
    };

    container.addEventListener("mousemove", handleMouseMove);
    return () => container.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX]);

  // Random scatter initial positions
  const scatterPositions = useMemo(() => {
    return visaItems.map(() => ({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 900,
      rotation: (Math.random() - 0.5) * 180,
      scale: 0.6,
      opacity: 0,
    }));
  }, [visaItems]);

  const [circleRotValue, setCircleRotValue] = useState(0);
  const [morphValue, setMorphValue] = useState(0);
  const [rotateValue, setRotateValue] = useState(0);
  const [parallaxValue, setParallaxValue] = useState(0);

  useEffect(() => {
    const unsubMorph = morphProgress.on("change", setMorphValue);
    const unsubRotate = scrollRotate.on("change", setRotateValue);
    const unsubCircleRot = circleRotate.on("change", setCircleRotValue);
    const unsubParallax = smoothMouseX.on("change", setParallaxValue);

    return () => {
      unsubMorph();
      unsubRotate();
      unsubCircleRot();
      unsubParallax();
    };
  }, [morphProgress, scrollRotate, circleRotate, smoothMouseX]);

  // Text fades: Arc text enters gracefully in the second half of morph
  const contentOpacity = useTransform(morphProgress, [0.65, 1], [0, 1]);
  const contentY = useTransform(morphProgress, [0.65, 1], [25, 0]);

  // Navigate to country page or scroll to directory
  const handleSelectVisa = useCallback(
    (visa: Visa) => {
      const slug = DESTINATION_SLUG_MAP[visa.name];
      if (slug) {
        navigate({ to: `/visa/${slug}` });
      } else {
        const el = document.getElementById("countries");
        if (el) {
          if (window.__lenis) {
            window.__lenis.scrollTo(el, { duration: 1.2 });
          } else {
            el.scrollIntoView();
          }
        }
      }
    },
    [navigate],
  );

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
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            animate={
              introPhase === "circle" && morphValue < 0.6
                ? { opacity: Math.max(0, 1 - morphValue * 1.8), scale: 1 }
                : { opacity: 0 }
            }
            transition={{ duration: 0.8 }}
            className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#082052] font-display uppercase"
          >
            40+ Global Destinations
          </motion.h2>
        </div>

        {/* Phase 3 Arc Active Content (Fades in over the rainbow arch) */}
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="absolute top-[38%] md:top-[40%] -translate-y-1/2 z-10 flex flex-col items-center justify-center text-center px-4 max-w-xl pointer-events-none"
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#082052] tracking-tight font-display mb-2">
            Explore Visa Destinations
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#082052]/75 max-w-lg leading-relaxed">
            Scroll through our curated destinations or click any card to explore visa requirements.
          </p>
        </motion.div>

        {/* Cards Scene Canvas */}
        <div className="relative flex items-center justify-center w-full h-full pointer-events-auto">
          {visaItems.map((visa, i) => {
            let target = { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 };

            // 1. Scatter Phase
            if (introPhase === "scatter") {
              target = scatterPositions[i] || { x: 0, y: 0, rotation: 0, scale: 0.6, opacity: 0 };
            }
            // 2. Line Phase
            else if (introPhase === "line") {
              const lineSpacing = 82;
              const lineTotalWidth = TOTAL_IMAGES * lineSpacing;
              const lineX = i * lineSpacing - lineTotalWidth / 2;
              target = { x: lineX, y: 0, rotation: 0, scale: 1, opacity: 1 };
            }
            // 3. Circle Phase & Morph into Bottom Arc
            else {
              const isMobile = containerSize.width < 768;
              const minDimension = Math.min(containerSize.width, containerSize.height);

              // A. Circle calculation: comfortable radius leaving clear breathing space between cards
              const circleRadius = Math.min(minDimension * 0.40, 390);
              const circleAngle = (i / TOTAL_IMAGES) * 360 + circleRotValue;
              const circleRad = (circleAngle * Math.PI) / 180;
              const circlePos = {
                x: Math.cos(circleRad) * circleRadius,
                y: Math.sin(circleRad) * circleRadius,
                rotation: circleAngle + 90,
              };

              // B. Rainbow Arch (Convex upward, apex at center top-of-arc)
              const baseRadius = Math.min(containerSize.width, containerSize.height * 1.5);
              const arcRadius = baseRadius * (isMobile ? 1.4 : 1.15);

              // Original elevation: keeps the semicircle arch fully visible in view across the lower portion
              const arcApexY = containerSize.height * (isMobile ? 0.35 : 0.25);
              const arcCenterY = arcApexY + arcRadius;

              // Generous spread angle ensures cards never touch or overlap along the semicircle
              const spreadAngle = isMobile ? 110 : 140;
              const startAngle = -90 - spreadAngle / 2;
              const step = spreadAngle / (TOTAL_IMAGES - 1);

              const scrollProgress = Math.min(Math.max(rotateValue / 360, 0), 1);
              const maxRotation = spreadAngle * 0.8;
              const boundedRotation = -scrollProgress * maxRotation;

              const currentArcAngle = startAngle + i * step + boundedRotation;
              const arcRad = (currentArcAngle * Math.PI) / 180;

              const arcPos = {
                x: Math.cos(arcRad) * arcRadius + parallaxValue,
                y: Math.sin(arcRad) * arcRadius + arcCenterY,
                rotation: currentArcAngle + 90,
                scale: isMobile ? 1.25 : 1.35,
              };

              // C. Morph between Circle and Rainbow Arch
              target = {
                x: lerp(circlePos.x, arcPos.x, morphValue),
                y: lerp(circlePos.y, arcPos.y, morphValue),
                rotation: lerp(circlePos.rotation, arcPos.rotation, morphValue),
                scale: lerp(1, arcPos.scale, morphValue),
                opacity: 1,
              };
            }

            return (
              <FlipCard
                key={visa.name}
                visa={visa}
                index={i}
                total={TOTAL_IMAGES}
                phase={introPhase}
                target={target}
                onSelect={handleSelectVisa}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
