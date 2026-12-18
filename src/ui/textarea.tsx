// Adapted from shadcn/ui (New York), styled in style.css
import * as React from "react";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={className} {...props} />;
}

export { Textarea };
