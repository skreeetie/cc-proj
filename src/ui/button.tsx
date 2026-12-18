// Adapted from shadcn/ui (New York), styled in style.css
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import * as Slot from "@radix-ui/react-slot";

const buttonVariants = cva("button", {
  variants: {
    variant: {
      default: "primary",
      outline: "outline",
      secondary: "secondary",
      ghost: "ghost",
    },
    size: { default: "regular", icon: "icon" },
  },
});
function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}

export { Button, buttonVariants };
