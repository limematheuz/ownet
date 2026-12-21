import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Coss UI PreviewCard built on @base-ui/react/preview-card
 * Soft modern elevation matching normalized design system.
 */
export interface PreviewCardProps {
  trigger: ReactNode;
  children: ReactNode;
  href?: string;
  triggerClassName?: string;
  contentClassName?: string;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
}

export function PreviewCard({
  trigger,
  children,
  href = "#reservar",
  triggerClassName,
  contentClassName,
  side = "top",
  align = "center",
}: PreviewCardProps) {
  return (
    <BasePreviewCard.Root>
      <BasePreviewCard.Trigger
        href={href}
        delay={140}
        closeDelay={120}
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 transition-colors",
          triggerClassName
        )}
      >
        {trigger}
      </BasePreviewCard.Trigger>
      <BasePreviewCard.Portal>
        <BasePreviewCard.Positioner
          side={side}
          align={align}
          sideOffset={10}
          className="z-50 outline-none"
        >
          <BasePreviewCard.Popup
            className={cn(
              "w-[290px] max-w-[calc(100vw-2rem)] origin-[var(--transform-origin)] rounded-2xl border border-wise-forest/12 bg-surface p-4 text-ink shadow-xl transition-[transform,opacity] duration-150 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
              contentClassName
            )}
          >
            {children}
          </BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  );
}
