export function yieldToMain(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

/**
 * Defer non-critical animation setup until after `load` + idle (or first user interaction),
 * ensuring LCP and initial paint complete without main-thread contention.
 */
export function scheduleAfterLcp(cb: () => void): () => void {
  let cancelled = false;
  let idleId: number | null = null;
  let timerId: ReturnType<typeof setTimeout> | null = null;
  let triggered = false;

  const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;

  const cleanup = () => {
    window.removeEventListener("load", onLoad);
    for (const ev of events) {
      window.removeEventListener(ev, runNow);
    }
    if (idleId !== null && typeof window.cancelIdleCallback === "function") {
      window.cancelIdleCallback(idleId);
    }
    if (timerId !== null) {
      clearTimeout(timerId);
    }
  };

  const runNow = () => {
    if (cancelled || triggered) return;
    triggered = true;
    cleanup();
    cb();
  };

  const scheduleIdle = () => {
    if (cancelled || triggered) return;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(() => runNow(), { timeout: 1500 });
    } else {
      timerId = setTimeout(runNow, 200);
    }
  };

  const onLoad = () => {
    // Allow LCP/paint to settle after load before scheduling idle work
    timerId = setTimeout(scheduleIdle, 50);
  };

  for (const ev of events) {
    window.addEventListener(ev, runNow, { passive: true, once: true });
  }

  if (document.readyState === "complete") {
    onLoad();
  } else {
    window.addEventListener("load", onLoad, { once: true });
  }

  return () => {
    cancelled = true;
    cleanup();
  };
}
