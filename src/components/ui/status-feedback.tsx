import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Info, X } from "lucide-react";
import { getUiStrings } from "@/i18n/ui-strings";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

export const OWNET_DRAFT_KEY = "ownet_booking_draft_v1";
export const OWNET_MOTION_KEY = "ownet_motion_paused";

export interface OwnetStatusEventDetail {
  message: string;
  tone?: "ok" | "info" | "warn";
  undoLabel?: string;
  onUndo?: () => void;
  duration?: number;
}

interface SavedDraftSummary {
  step: number;
  serviceTitle?: string;
  town?: string;
}

export function emitOwnetStatus(detail: OwnetStatusEventDetail) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("ownet:status", { detail }));
}

export function readOwnetDraft(): SavedDraftSummary | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(OWNET_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.hasProgress) return null;
    return {
      step: Number(parsed.step) || 1,
      serviceTitle: parsed.serviceTitle || "",
      town: parsed.town || "",
    };
  } catch {
    return null;
  }
}

/**
 * Global Status Feedback & Zeigarnik Resume System:
 * - Top Scroll-Driven Reading Progress Bar
 * - Accessible Toast / Snackbar (`role="status"`, `aria-live="polite"`) with optional Undo
 * - Gentle Floating Resume Pill when a booking draft is mid-way (L11 Zeigarnik)
 */
export function StatusFeedbackBar({
  homePrefix = "",
  locale = "es",
}: {
  homePrefix?: string;
  locale?: Locale;
}) {
  const ui = getUiStrings(locale).draftBar;
  const [toast, setToast] = useState<OwnetStatusEventDetail | null>(null);
  const [draft, setDraft] = useState<SavedDraftSummary | null>(null);
  const [bookingInView, setBookingInView] = useState(false);
  const [heroInView, setHeroInView] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    // Ensure animations are never stuck paused
    document.documentElement.classList.remove("ownet-motion-paused");
    try {
      window.localStorage.removeItem(OWNET_MOTION_KEY);
    } catch {
      // ignore storage errors
    }

    const syncDraft = () => setDraft(readOwnetDraft());
    syncDraft();

    const onStatus = (event: Event) => {
      const detail = (event as CustomEvent<OwnetStatusEventDetail>).detail;
      if (!detail?.message) return;
      setToast(detail);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setToast(null);
      }, detail.duration ?? 4200);
    };

    window.addEventListener("ownet:status", onStatus);
    window.addEventListener("ownet:draft-change", syncDraft);

    // Hide Zeigarnik pill while the user is actively looking at #reservar or #top (Hero quick-start bar)
    const target = document.getElementById("reservar");
    const heroTarget = document.getElementById("top");
    let observer: IntersectionObserver | null = null;
    let heroObserver: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      if (target) {
        observer = new IntersectionObserver(
          (entries) => {
            setBookingInView(entries.some((entry) => entry.isIntersecting));
          },
          { threshold: 0.1 }
        );
        observer.observe(target);
      }
      if (heroTarget) {
        heroObserver = new IntersectionObserver(
          (entries) => {
            setHeroInView(entries.some((entry) => entry.isIntersecting));
          },
          { threshold: 0.15 }
        );
        heroObserver.observe(heroTarget);
      }
    }

    return () => {
      window.removeEventListener("ownet:status", onStatus);
      window.removeEventListener("ownet:draft-change", syncDraft);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      observer?.disconnect();
      heroObserver?.disconnect();
    };
  }, []);

  const dismissDraft = () => {
    try {
      window.localStorage.removeItem(OWNET_DRAFT_KEY);
    } catch {
      // ignore
    }
    setDraft(null);
    emitOwnetStatus({ message: ui.dismissToast, tone: "info" });
  };

  const handleResume = () => {
    const el = document.getElementById("reservar");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `${homePrefix}#reservar`;
    }
  };

  return (
    <>
      {/* Scroll progress indicator */}
      <div className="ownet-scroll-progress" aria-hidden="true">
        <div className="ownet-scroll-progress__bar" />
      </div>

      {/* Live Toast / Snackbar (N1 Feedback + N3 Undo) */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "fixed bottom-20 left-1/2 z-50 flex w-[min(92vw,32rem)] -translate-x-1/2 items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-medium shadow-xl lg:bottom-6",
            toast.tone === "warn"
              ? "border border-alert-border bg-alert-soft text-alert"
              : "bg-wise-forest text-white"
          )}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {toast.tone === "ok" ? (
              <CheckCircle2 className="size-4 shrink-0 text-wise-bright" aria-hidden="true" />
            ) : (
              <Info className={cn("size-4 shrink-0", toast.tone === "warn" ? "text-alert" : "text-wise-bright")} aria-hidden="true" />
            )}
            <span className="leading-snug">{toast.message}</span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {toast.undoLabel && toast.onUndo && (
              <button
                type="button"
                onClick={() => {
                  toast.onUndo?.();
                  setToast(null);
                  if (timerRef.current) window.clearTimeout(timerRef.current);
                }}
                className="min-h-[34px] cursor-pointer rounded-full bg-wise-bright px-3 text-xs font-bold text-wise-forest hover:bg-wise-lime"
              >
                {toast.undoLabel}
              </button>
            )}
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label={ui.closeToastAria}
              className="flex size-8 cursor-pointer items-center justify-center rounded-full opacity-75 hover:bg-white/15 hover:opacity-100"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Zeigarnik Resume Pill (shows only when draft exists and neither #reservar nor #top is visible) */}
      {draft && !bookingInView && !heroInView && !toast && (
        <div className="fixed bottom-20 left-1/2 z-40 flex w-[min(92vw,30rem)] -translate-x-1/2 items-center justify-between gap-2 rounded-full border border-wise-forest/15 bg-surface/96 py-1.5 pr-1.5 pl-4 text-xs font-semibold text-wise-forest shadow-lg backdrop-blur-md lg:right-6 lg:bottom-6 lg:left-auto lg:translate-x-0">
          <span className="truncate">
            {ui.inProgressPrefix} {draft.step} {ui.of3}
            {draft.town ? ` · ${draft.town.split("&")[0].trim()}` : ""}
          </span>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={handleResume}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full bg-wise-forest px-3.5 text-xs font-bold text-wise-bright transition-colors hover:bg-wise-forest-soft"
            >
              <span>{ui.resumeBtn}</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={dismissDraft}
              aria-label={ui.dismissAria}
              className="flex size-8 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-stone hover:text-wise-forest"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
