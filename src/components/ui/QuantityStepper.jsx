"use client";

import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const sizeConfig = {
  sm: {
    container: "h-8",
    button: "w-8",
    icon: "size-3.5",
    count: "min-w-6 text-body-sm",
  },
  md: {
    container: "h-11",
    button: "w-11",
    icon: "size-4",
    count: "min-w-9 text-body-md",
  },
};

export function QuantityStepper({
  ariaLabel = "Quantity",
  decreaseLabel = "Decrease quantity",
  increaseLabel = "Increase quantity",
  max = 10,
  min = 1,
  onChange,
  size = "md",
  value,
}) {
  const styles = sizeConfig[size] || sizeConfig.md;

  return (
    <div
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center rounded-full border border-outline-variant bg-surface-bright",
        styles.container,
      )}
      role="group"
    >
      <button
        aria-label={decreaseLabel}
        className={cn(
          "flex h-full items-center justify-center text-primary transition-colors hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-40",
          styles.button,
        )}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        type="button"
      >
        <Icon className={styles.icon} name="minus" />
      </button>
      <span
        aria-live="polite"
        className={cn(
          "text-center font-sans font-medium text-on-surface",
          styles.count,
        )}
      >
        {value}
      </span>
      <button
        aria-label={increaseLabel}
        className={cn(
          "flex h-full items-center justify-center text-primary transition-colors hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-40",
          styles.button,
        )}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        type="button"
      >
        <Icon className={styles.icon} name="plus" />
      </button>
    </div>
  );
}
