import { cn } from "@/lib/utils";

const unifiedButtonStyle =
  "group relative overflow-hidden border border-primary bg-gradient-to-r from-primary to-primary-accent text-on-primary shadow-peony-cta hover:-translate-y-0.5 hover:text-primary hover:shadow-peony-md";

const variantStyles = {
  primary: unifiedButtonStyle,
  outline: unifiedButtonStyle,
  lavender: unifiedButtonStyle,
  soft: unifiedButtonStyle,
  white: unifiedButtonStyle,
};

const sizeStyles = {
  sm: "min-h-9 px-4 font-sans text-[11px] font-semibold uppercase tracking-wider",
  md: "min-h-11 px-5 font-sans text-label-md font-semibold uppercase tracking-wider",
  lg: "min-h-12 px-7 font-sans text-label-lg font-semibold uppercase tracking-wider",
};

export const Button = ({
  as: Component = "button",
  children,
  className = "",
  onClick,
  size = "md",
  type = "button",
  variant = "primary",
  ...props
}) => {
  return (
    <Component
      type={Component === "button" ? type : undefined}
      onClick={onClick}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded-full transition-all duration-300 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] disabled:pointer-events-none disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50",
        variantStyles[variant] || variantStyles.primary,
        sizeStyles[size] || sizeStyles.md,
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-surface-bright opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </Component>
  );
};
