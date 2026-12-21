import { useEffect, useId, useState } from "react";
import { MessageSquarePlus, Star } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { InfiniteReviewGrid } from "@/components/ui/infinite-cards";
import { BUSINESS, COVERAGE_ZONES } from "@/data/business";
import { fetchApprovedReviews, submitClientReview } from "@/lib/supabase";
import type { ClientReviewItem, Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

export function ReviewsSection({ dict }: { dict: Dictionary }) {
  const [reviews, setReviews] = useState<ClientReviewItem[]>(
    dict.reviewsSection.items
  );
  const [modalOpen, setModalOpen] = useState(false);
  const idPrefix = useId();

  const [authorName, setAuthorName] = useState("");
  const [town, setTown] = useState("L'Escala");
  const [serviceTag, setServiceTag] = useState(
    dict.servicesSection.items[0]?.title ?? ""
  );
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetchApprovedReviews(dict.reviewsSection.items).then((rows) => {
      if (!active) return;
      setReviews(rows);
    });
    return () => {
      active = false;
    };
  }, [dict.reviewsSection.items]);

  const openModal = () => {
    setFeedback(null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const handleReviewSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!authorName.trim() || !quote.trim()) return;

    setSubmitting(true);
    setFeedback(null);

    const res = await submitClientReview({
      author_name: authorName,
      town,
      service_tag: serviceTag,
      rating,
      quote,
    });

    setSubmitting(false);

    if (res.ok) {
      setFeedback({
        type: "success",
        text: dict.reviewsSection.reviewPendingSuccess,
      });
      setAuthorName("");
      setQuote("");
      setRating(5);
    } else {
      setFeedback({
        type: "error",
        text: res.error || "No se pudo guardar la reseña.",
      });
    }
  };

  const townItems = COVERAGE_ZONES.map((z) => ({ value: z.name, label: z.name }));
  const serviceItems = dict.servicesSection.items.map((srv) => ({
    value: srv.title,
    label: srv.title,
  }));

  return (
    <section
      id="opiniones"
      className="border-t border-wise-forest/10 bg-stone/50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright px-3 py-1 font-mono text-xs font-bold text-wise-forest">
              <Star
                className="size-3.5 fill-wise-forest text-wise-forest"
                aria-hidden="true"
              />
              <span>{dict.reviewsSection.eyebrow}</span>
            </span>
            <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-wise-forest sm:text-4xl">
              {dict.reviewsSection.title}
            </h2>
            <p className="text-base leading-relaxed text-muted">
              {dict.reviewsSection.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="ownet-card inline-flex items-center gap-3 rounded-2xl bg-surface px-4 py-2.5">
              <span className="font-display text-2xl font-extrabold text-wise-forest">
                {BUSINESS.stats.rating}/5
              </span>
              <div className="text-xs leading-tight font-semibold text-muted">
                <div className="flex items-center gap-0.5 text-wise-forest">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-3.5 fill-wise-forest"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span>Google Maps · Ownet</span>
              </div>
            </div>

            <button
              type="button"
              onClick={openModal}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-wise-forest px-5 py-2.5 text-sm font-bold text-wise-bright shadow-sm transition-colors hover:bg-wise-forest-soft"
            >
              <MessageSquarePlus className="size-4" aria-hidden="true" />
              <span>{dict.reviewsSection.writeReviewBtn}</span>
            </button>
          </div>
        </div>

        <div className="mt-8">
          <InfiniteReviewGrid
            items={reviews}
            pauseLabel={dict.reviewsSection.pauseLabel}
            playLabel={dict.reviewsSection.playLabel}
            onAddReview={openModal}
            addReviewLabel={dict.reviewsSection.writeReviewBtn}
            googleMapsUrl={BUSINESS.googleMapsUrl}
            googleMapsCta={dict.social.googleMapsCta}
            addReviewPrompt={dict.social.addReviewPrompt}
          />
        </div>
      </div>

      {/* Shadcn Dialog Modal for Submitting a New Review */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent closeLabel={dict.reviewsSection.closeBtn}>
          <DialogHeader>
            <DialogTitle>{dict.reviewsSection.modalTitle}</DialogTitle>
            <DialogDescription>
              {dict.reviewsSection.modalSubtitle}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4">
            {/* Star Picker */}
            <div className="space-y-1.5">
              <span className="block text-xs font-bold text-wise-forest">
                {dict.reviewsSection.ratingLabel}
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setRating(val)}
                    aria-label={`${val} / 5`}
                    aria-pressed={rating === val}
                    className={cn(
                      "flex size-10 cursor-pointer items-center justify-center rounded-xl transition-colors",
                      val <= rating
                        ? "bg-wise-bright text-wise-forest"
                        : "bg-stone text-muted"
                    )}
                  >
                    <Star
                      className={cn(
                        "size-5",
                        val <= rating ? "fill-wise-forest" : ""
                      )}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid items-end gap-3.5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor={`${idPrefix}-rev-name`}>
                  {dict.reviewsSection.nameLabel} *
                </Label>
                <Input
                  id={`${idPrefix}-rev-name`}
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="bg-canvas"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor={`${idPrefix}-rev-town`}>
                  {dict.reviewsSection.townLabel}
                </Label>
                <Select
                  value={town}
                  onValueChange={(val) => {
                    if (val) setTown(String(val));
                  }}
                  items={townItems}
                >
                  <SelectTrigger
                    id={`${idPrefix}-rev-town`}
                    className="bg-canvas text-sm font-medium text-ink"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {townItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`${idPrefix}-rev-service`}>
                {dict.reviewsSection.serviceLabel}
              </Label>
              <Select
                value={serviceTag}
                onValueChange={(val) => {
                  if (val) setServiceTag(String(val));
                }}
                items={serviceItems}
              >
                <SelectTrigger
                  id={`${idPrefix}-rev-service`}
                  className="bg-canvas text-sm font-medium text-ink"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {serviceItems.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`${idPrefix}-rev-quote`}>
                {dict.reviewsSection.commentLabel} *
              </Label>
              <Textarea
                id={`${idPrefix}-rev-quote`}
                required
                rows={4}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                className="bg-canvas"
              />
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={cn(
                  "rounded-2xl p-3.5 text-xs leading-relaxed font-semibold",
                  feedback.type === "success"
                    ? "bg-wise-bright/45 text-wise-forest"
                    : "bg-red-50 text-red-700"
                )}
              >
                {feedback.text}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={closeModal}
                className="min-h-[44px] cursor-pointer rounded-full bg-stone px-5 py-2 text-xs font-bold text-wise-forest hover:bg-stone-deep"
              >
                {dict.reviewsSection.closeBtn}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="min-h-[44px] cursor-pointer rounded-full bg-wise-bright px-6 py-2 text-xs font-bold text-wise-forest shadow-xs hover:bg-wise-bright-hover disabled:opacity-60"
              >
                {submitting
                  ? dict.reviewsSection.submittingBtn
                  : dict.reviewsSection.submitReviewBtn}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
