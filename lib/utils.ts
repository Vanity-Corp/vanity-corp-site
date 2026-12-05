import { ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Custom font sizes from tailwind.config.ts: without this, tailwind-merge reads
// `text-headline-lg` & co. as text colors and drops them next to a real color class.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-lg",
            "display-lg-mobile",
            "headline-lg",
            "headline-lg-mobile",
            "headline-md",
            "headline-sm",
            "title-lg",
            "body-lg",
            "body-md",
            "label-lg",
            "label-md",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
