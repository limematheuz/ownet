import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    data-slot="input"
    className={cn(
      "flex h-11 w-full min-w-0 rounded-xl border border-wise-forest/18 bg-surface px-3.5 py-2 text-sm font-medium text-ink shadow-2xs transition-colors outline-none placeholder:text-muted/70 focus-visible:border-wise-forest focus-visible:ring-2 focus-visible:ring-wise-forest/20 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-600 aria-[invalid=true]:bg-red-50/70 file:mr-2.5 file:cursor-pointer file:rounded-lg file:border-0 file:bg-wise-forest file:px-3 file:py-1 file:text-xs file:font-bold file:text-wise-bright",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
