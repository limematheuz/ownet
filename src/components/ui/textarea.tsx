import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    data-slot="textarea"
    className={cn(
      "flex min-h-[96px] w-full rounded-xl border border-wise-forest/18 bg-surface px-3.5 py-2.5 text-sm font-medium text-ink shadow-2xs transition-colors outline-none placeholder:text-muted/70 focus-visible:border-wise-forest focus-visible:ring-2 focus-visible:ring-wise-forest/20 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-600 aria-[invalid=true]:bg-red-50/70",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
