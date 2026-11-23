import { useEffect, useRef, useState } from "react";

interface MagneticFlightButtonProps {
  text?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export function MagneticFlightButton({
  text = "Book the Flight",
  href = "#countries",
  onClick,
  className = "",
  style,
}: MagneticFlightButtonProps) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const [isGo, setIsGo] = useState(false);

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;

    let locked = false;
    let playing = false;
    let hovered = false;
    let playTimer: ReturnType<typeof setTimeout>;

    const clear = () => {
      setIsGo(false);
      locked = false;
    };

    const play = () => {
      if (locked) return;
      locked = true;
      playing = true;
      setIsGo(true);
      clearTimeout(playTimer);
      playTimer = setTimeout(() => {
        playing = false;
        if (!hovered) clear();
      }, 1000);
    };

    const onPointerEnter = () => {
      hovered = true;
      play();
    };

    const onPointerLeave = () => {
      hovered = false;
      if (!playing) clear();
    };

    const onFocus = () => {
      if (el.matches(":focus-visible")) play();
    };

    el.addEventListener("pointerenter", onPointerEnter);
    el.addEventListener("pointerleave", onPointerLeave);
    el.addEventListener("focus", onFocus);

    // Magnetic pull physics with spring return
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion:reduce)").matches;

    let removePointerMove: (() => void) | undefined;

    if (fine && !calm) {
      const RANGE = 90;
      const PULL = 0.32;
      const MAX = 30;
      let x = 0;
      let y = 0;
      let vx = 0;
      let vy = 0;
      let tx = 0;
      let ty = 0;
      let running = false;
      let rAF = 0;

      const clamp = (v: number) => Math.max(-MAX, Math.min(MAX, v));

      const tick = () => {
        vx += (tx - x) * 0.1;
        vy += (ty - y) * 0.1;
        vx *= 0.8;
        vy *= 0.8;
        x += vx;
        y += vy;

        el.style.setProperty("--x", `${x.toFixed(2)}px`);
        el.style.setProperty("--y", `${y.toFixed(2)}px`);

        const busy =
          Math.abs(vx) + Math.abs(vy) + Math.abs(tx - x) + Math.abs(ty - y) > 0.05;
        if (busy) {
          rAF = requestAnimationFrame(tick);
        } else {
          running = false;
        }
      };

      const kick = () => {
        if (!running) {
          running = true;
          rAF = requestAnimationFrame(tick);
        }
      };

      const release = () => {
        tx = 0;
        ty = 0;
        kick();
      };

      const onPointerMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2 - x;
        const cy = r.top + r.height / 2 - y;
        const dx = Math.max(Math.abs(e.clientX - cx) - r.width / 2, 0);
        const dy = Math.max(Math.abs(e.clientY - cy) - r.height / 2, 0);

        if (Math.hypot(dx, dy) < RANGE) {
          tx = clamp((e.clientX - cx) * PULL);
          ty = clamp((e.clientY - cy) * PULL);
        } else {
          tx = 0;
          ty = 0;
        }
        kick();
      };

      window.addEventListener("pointermove", onPointerMove);
      document.documentElement.addEventListener("pointerleave", release);
      window.addEventListener("blur", release);

      removePointerMove = () => {
        cancelAnimationFrame(rAF);
        window.removeEventListener("pointermove", onPointerMove);
        document.documentElement.removeEventListener("pointerleave", release);
        window.removeEventListener("blur", release);
      };
    }

    return () => {
      clearTimeout(playTimer);
      el.removeEventListener("pointerenter", onPointerEnter);
      el.removeEventListener("pointerleave", onPointerLeave);
      el.removeEventListener("focus", onFocus);
      if (removePointerMove) removePointerMove();
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick();
    }
    if (href && href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (window.__lenis) {
        window.__lenis.scrollTo(target as HTMLElement || href, { duration: 1.2 });
      } else if (target) {
        (target as HTMLElement).scrollIntoView();
      } else {
        window.scrollTo({ top: window.innerHeight * 1.5 });
      }
    }
  };

  const characters = Array.from(text);

  return (
    <a
      ref={btnRef}
      href={href}
      onClick={handleClick}
      aria-label={text}
      className={`flight-magnet-btn select-none ${isGo ? "go" : ""} ${className}`}
      style={style}
    >
      <span className="flight-magnet-pill">
        <span
          className="flight-magnet-label"
          aria-hidden="true"
          data-text={text}
        >
          {characters.map((char, i) => (
            <span
              key={i}
              className="flight-magnet-ch"
              style={{ ["--i" as any]: i }}
            >
              <i>{char === " " ? "\u00a0" : char}</i>
              <i>{char === " " ? "\u00a0" : char}</i>
            </span>
          ))}
        </span>
      </span>

      <span className="flight-magnet-orb" aria-hidden="true">
        <span className="flight-magnet-plane">
          <svg viewBox="0 0 24 24" width="18" height="18" className="w-[15px] h-[15px] sm:w-[18px] sm:h-[18px]">
            <path
              fill="currentColor"
              d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
            />
          </svg>
        </span>
      </span>
    </a>
  );
}
