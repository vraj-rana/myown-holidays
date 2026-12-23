export function scrollToTarget(target: HTMLElement | number) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top =
    typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY;
  const distance = Math.abs(top - window.scrollY);

  if (window.__lenis) {
    window.__lenis.scrollTo(target, {
      immediate: reducedMotion,
      duration: Math.min(3.5, Math.max(0.45, distance / 1800)),
      easing: (t) => t * t * (3 - 2 * t),
    });
  } else {
    window.scrollTo({ top, behavior: reducedMotion ? "instant" : "smooth" });
  }
}
