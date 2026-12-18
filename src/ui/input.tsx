// Adapted from shadcn/ui (New York), styled in style.css
import * as React from "react";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input type={type} data-slot="input" className={className} {...props} />
  );
}

export { Input };
