import { BadgeCheck, MapPin, Sparkles, Star } from "lucide-react";
import type { ClientReviewItem } from "@/i18n/types";
import { cn } from "@/lib/utils";

const avatarPastels = [
  "bg-pastel-sage/85",
  "bg-pastel-rose/85",
  "bg-pastel-amber/85",
  "bg-pastel-coral/85",
  "bg-pastel-olive/85",
  "bg-pastel-taupe/85",
] as const;

function GoogleGMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5 shrink-0">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

/**
 * Clean Client Review Card (Magic UI TweetCard-inspired):
 * - Fixed overflow bug: `overflow-hidden` on card + `min-w-0 flex-1` on author info so the star pill stays cleanly inside!
 * - Shows authentic Google G mark for Google reviews or verified badge for web reviews.
 */
export function VerifiedReviewCard({
  review,
  index = 0,
  className,
}: {
  review: ClientReviewItem;
  index?: number;
  className?: string;
}) {
  const initials = review.name
    .trim()
    .split(/\s+/)
    .filter((part) => part !== "&")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  const avatarTone = avatarPastels[index % avatarPastels.length];
  const ratingValue = Math.min(5, Math.max(1, Math.round(review.rating ?? 5)));
  const isGoogle = review.source === "google";

  return (
    <article
      className={cn(
        "ownet-card flex w-[300px] shrink-0 snap-start flex-col justify-between gap-3 overflow-hidden rounded-[20px] bg-surface p-4 sm:w-[350px]",
        className
      )}
    >
      <div className="space-y-2.5">
        {/* Author Header with guaranteed interior star containment */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div
              aria-hidden="true"
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-wise-forest",
                avatarTone
              )}
            >
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="truncate font-display text-sm font-bold text-wise-forest">
                  {review.name.trim()}
                </h3>
                {isGoogle ? (
                  <GoogleGMark />
                ) : (
                  <BadgeCheck
                    className="size-4 shrink-0 fill-wise-bright text-wise-forest"
                    aria-label={review.verifiedLabel}
                  />
                )}
              </div>
              <p className="truncate text-xs font-medium text-muted">
                {review.role}
                {review.handle ? ` · ${review.handle}` : ""}
              </p>
            </div>
          </div>

          {/* Stars strictly contained inside parent */}
          <div
            className="flex shrink-0 items-center gap-0.5 rounded-full bg-wise-bright/30 px-2 py-1"
            aria-label={`${ratingValue} / 5`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                aria-hidden="true"
                className={cn(
                  "size-3 shrink-0",
                  i < ratingValue
                    ? "fill-wise-forest text-wise-forest"
                    : "text-wise-forest/25"
                )}
              />
            ))}
          </div>
        </div>

        <blockquote
          title={review.quote}
          className="line-clamp-3 text-sm leading-relaxed text-ink"
        >
          “{review.quote}”
        </blockquote>
      </div>

      {/* Footer */}
      <div className="space-y-2 border-t border-stone pt-2.5">
        {review.highlight && (
          <div className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-wise-lime/40 px-2.5 py-1 text-[11px] font-semibold text-wise-forest">
            <Sparkles className="size-3 shrink-0" aria-hidden="true" />
            <span className="truncate">{review.highlight}</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-muted">
          <span className="inline-flex min-w-0 items-center gap-1 text-wise-forest">
            <MapPin className="size-3.5 shrink-0 text-wise-leaf" aria-hidden="true" />
            <span className="truncate">{review.town}</span>
          </span>
          <span className="shrink-0 truncate">{review.serviceTag}</span>
        </div>
      </div>
    </article>
  );
}
