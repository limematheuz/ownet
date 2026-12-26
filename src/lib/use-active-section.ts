import { useEffect, useState } from "react";

const TRACKED_SECTIONS = [
  "top",
  "servicios",
  "antes-despues",
  "galeria",
  "como-trabajamos",
  "zonas",
  "opiniones",
  "faq",
] as const;

/**
 * Deterministic ScrollSpy hook:
 * - Tracks which section currently crosses the upper viewport probe line (`34vh`).
 * - Excludes `#reservar` and `<footer>` so no nav pill falsely stays active there.
 * - Starts empty (`""`) so subpages without those sections highlight nothing.
 */
export function useActiveSection(): string {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const probeY = window.innerHeight * 0.34;
      let current = "";
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          current = id;
          break;
        }
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScrollOrResize = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return active;
}
