import { cn } from "@/lib/utils";

const variantStyles = {
  default:
    "border-outline-variant/80 bg-surface-bright/85 text-primary hover:border-primary hover:bg-primary-fixed/50",
  glass:
    "border-surface-bright/70 bg-surface-bright/90 text-on-surface shadow-sm backdrop-blur-sm hover:border-primary hover:text-primary",
  active: "border-primary bg-primary-fixed text-primary shadow-xs",
  surface:
    "border-outline-variant bg-surface-bright text-on-surface shadow-sm hover:border-primary hover:text-primary",
};

const sizeStyles = {
  sm: "size-10",
  md: "size-11",
  lg: "size-12",
};

export function IconButton({
  as: Component = "button",
  children,
  className = "",
  size = "md",
  type = "button",
  variant = "default",
  ...props
}) {
  return (
    <Component
      type={Component === "button" ? type : undefined}
      className={cn(
        "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50",
        variantStyles[variant] || variantStyles.default,
        sizeStyles[size] || sizeStyles.md,
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
