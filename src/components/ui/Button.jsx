import { cn } from "@/lib/utils";

const variantStyles = {
  primary:
    "border border-primary bg-primary text-on-primary shadow-peony-cta hover:bg-primary-accent hover:shadow-peony-md",
  secondary:
    "border border-outline-variant bg-surface-bright text-on-surface hover:border-primary hover:text-primary hover:shadow-peony-sm",
  outline:
    "border border-outline-variant bg-transparent text-primary hover:border-primary hover:bg-primary-fixed/50",
  lavender:
    "border border-lavender bg-lavender text-on-primary shadow-lavender-sm hover:shadow-lavender-md",
  soft:
    "border border-primary-fixed-dim bg-primary-fixed text-primary hover:bg-primary-fixed-dim",
  white:
    "border border-outline-variant bg-surface-bright text-primary hover:shadow-peony-sm",
  ghost:
    "border border-transparent bg-transparent text-on-surface-variant hover:bg-surface-container-low hover:text-primary",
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
        "inline-flex cursor-pointer items-center justify-center rounded-full transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] disabled:pointer-events-none disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50",
        variantStyles[variant] || variantStyles.primary,
        sizeStyles[size] || sizeStyles.md,
        className,
      )}
      {...props}
    >
      <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </Component>
  );
};
