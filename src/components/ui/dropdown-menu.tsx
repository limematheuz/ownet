import * as React from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn } from "@/lib/utils";

export function DropdownMenu({
  modal = false,
  ...props
}: React.ComponentPropsWithoutRef<typeof MenuPrimitive.Root>) {
  return <MenuPrimitive.Root modal={modal} {...props} />;
}

export const DropdownMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <MenuPrimitive.Trigger
    ref={ref}
    data-slot="dropdown-menu-trigger"
    className={cn("outline-none", className)}
    {...props}
  />
));
DropdownMenuTrigger.displayName = "DropdownMenuTrigger";

export function DropdownMenuContent({
  className,
  side = "bottom",
  align = "end",
  sideOffset = 8,
  variant = "light",
  ...props
}: React.ComponentPropsWithoutRef<typeof MenuPrimitive.Popup> & {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  variant?: "light" | "forest";
}) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-[75] outline-none"
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(
            "min-w-[12rem] overflow-hidden rounded-2xl border p-1.5 shadow-xl outline-none",
            variant === "forest"
              ? "rounded-3xl border-white/22 bg-[#163300]/72 text-white shadow-[0_14px_38px_rgba(15,32,4,0.22)] backdrop-blur-2xl backdrop-saturate-180"
              : "border-wise-forest/15 bg-surface text-ink",
            className
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

export const DropdownMenuItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.Item>
>(({ className, ...props }, ref) => (
  <MenuPrimitive.Item
    ref={ref}
    data-slot="dropdown-menu-item"
    className={cn(
      "flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold outline-none select-none transition-colors data-[highlighted]:bg-white/12 data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    {...props}
  />
));
DropdownMenuItem.displayName = "DropdownMenuItem";

export const DropdownMenuLinkItem = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.LinkItem>
>(({ className, ...props }, ref) => (
  <MenuPrimitive.LinkItem
    ref={ref}
    data-slot="dropdown-menu-link-item"
    className={cn(
      "flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold outline-none select-none transition-colors data-[highlighted]:bg-white/12",
      className
    )}
    {...props}
  />
));
DropdownMenuLinkItem.displayName = "DropdownMenuLinkItem";

export function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof MenuPrimitive.Separator>) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("my-1.5 h-px bg-wise-forest/10", className)}
      {...props}
    />
  );
}
