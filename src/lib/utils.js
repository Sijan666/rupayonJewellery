import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges multiple Tailwind and standard class names together safely without conflicts.
 * @param {...(string|boolean|undefined|null|Record<string, boolean>)} inputs
 * @returns {string}
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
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
