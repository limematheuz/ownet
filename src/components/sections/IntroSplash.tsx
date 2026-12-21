import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { OwnetLogo } from "@/components/ui/logo";
import type { Dictionary } from "@/i18n/types";

gsap.registerPlugin(useGSAP);

const SESSION_KEY = "ownet_intro_seen_v3";

/**
 * Opening Brand Animation ("animación al principio al abrir"):
 * - Liquid Wise-bright (#9FE870) droplet fill + horizontal squeegee wipe across a Wise-forest (#163300) split curtain
 * - Non-blocking for SEO crawlers (renders as fixed overlay that unmounts cleanly; underlying SSR HTML is 100% present)
 * - Remembers session & respects prefers-reduced-motion
 */
export function IntroSplash({ copy }: { copy: Dictionary["intro"] }) {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const topPanelRef = useRef<HTMLDivElement | null>(null);
  const bottomPanelRef = useRef<HTMLDivElement | null>(null);
  const squeegeeRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    if (reduced || alreadySeen) {
      setVisible(false);
    }
  }, []);

  useGSAP(
    () => {
      if (!visible || !rootRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setVisible(false);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          try {
            window.sessionStorage.setItem(SESSION_KEY, "1");
          } catch {
            // ignore private mode restrictions
          }
          setVisible(false);
        },
      });

      tl.fromTo(
        contentRef.current,
        { y: 18, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.42, ease: "power3.out" }
      )
        .fromTo(
          squeegeeRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.44, ease: "expo.inOut" },
          "-=0.18"
        )
        .to(
          contentRef.current,
          { y: -12, opacity: 0, duration: 0.24, ease: "power2.in" },
          "+=0.06"
        )
        .to(
          squeegeeRef.current,
          { opacity: 0, duration: 0.18 },
          "<"
        )
        .to(
          topPanelRef.current,
          { yPercent: -103, duration: 0.56, ease: "expo.inOut" },
          "-=0.06"
        )
        .to(
          bottomPanelRef.current,
          { yPercent: 103, duration: 0.56, ease: "expo.inOut" },
          "<"
        );
    },
    { dependencies: [visible], scope: rootRef }
  );

  const handleSkip = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-label="Ownet intro"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
    >
      {/* Top & Bottom Wise Forest Shutters */}
      <div
        ref={topPanelRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1/2 bg-wise-forest will-change-transform"
      />
      <div
        ref={bottomPanelRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-wise-forest will-change-transform"
      />

      {/* Horizontal Wise-Lime Squeegee Wipe Line */}
      <div
        ref={squeegeeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-[3px] -translate-y-1/2 bg-wise-bright shadow-[0_0_24px_#9FE870] will-change-transform"
      />

      {/* Center Animated Brand Emblem */}
      <div
        ref={contentRef}
        className="relative z-20 flex flex-col items-center gap-3 px-6 text-center text-white"
      >
        <div className="flex flex-col items-center gap-3 rounded-3xl border-[1.5px] border-wise-bright/40 bg-white/6 px-8 py-6 backdrop-blur-xs">
          <OwnetLogo variant="vertical" inverted />
          <p className="font-mono text-[11px] font-bold tracking-wider text-wise-bright uppercase">
            {copy.location}
          </p>
        </div>

        <p className="max-w-sm text-sm font-medium text-white/85">
          {copy.tagline}
        </p>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-4 bottom-5 z-30 cursor-pointer rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-mono text-xs font-bold text-white/90 transition-colors hover:bg-wise-bright hover:text-wise-forest"
      >
        {copy.skip}
      </button>
    </div>
  );
}
