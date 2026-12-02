import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const mergeTailwindClasses = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display-lg",
        "display-md",
        "headline-lg",
        "headline-md",
        "headline-sm",
        "body-lg",
        "body-md",
        "body-sm",
        "label-lg",
        "label-md",
        "label-sm",
      ],
    },
  },
});

/**
 * Merges multiple Tailwind and standard class names together safely without conflicts.
 * @param {...(string|boolean|undefined|null|Record<string, boolean>)} inputs
 * @returns {string}
 */
export function cn(...inputs) {
  return mergeTailwindClasses(clsx(inputs));
}

const takaFormatter = new Intl.NumberFormat("en-BD");

export function formatPrice(amount) {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError("Price must be a non-negative number.");
  }

  return `৳${takaFormatter.format(amount)}`;
}

export function getCartSubtotal(items) {
  return items.reduce((subtotal, item) => subtotal + item.price * item.quantity, 0);
}
