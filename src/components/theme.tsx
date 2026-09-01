import { useCallback, useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

export type Theme = "light" | "dark";

const KEY = "theme";

let current: Theme = "light";
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

function setThemeGlobal(next: Theme) {
  current = next;
  document.documentElement.classList.toggle("dark", next === "dark");
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* ignore */
  }
  emit();
}

export function useTheme() {
  const theme = useSyncExternalStore(
    subscribe,
    () => current,
    () => "light" as Theme,
  );

  useEffect(() => {
    const stored =
      (typeof localStorage !== "undefined" && (localStorage.getItem(KEY) as Theme | null)) || null;
    const initial: Theme = stored === "dark" ? "dark" : "light";
    if (initial !== current || document.documentElement.classList.contains("dark")) {
      current = initial;
      document.documentElement.classList.toggle("dark", initial === "dark");
      emit();
    }
  }, []);

  const toggle = useCallback(() => {
    setThemeGlobal(current === "dark" ? "light" : "dark");
  }, []);

  return { theme, toggle };
}


export function ThemeToggle({
  theme,
  onToggle,
}: {
  theme: Theme;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-foreground/70 transition-colors duration-500 hover:bg-primary hover:text-primary-foreground"
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
