import { cn } from "@/lib/utils";

const badgeVariants = {
  primary:
    "bg-gradient-to-r from-primary to-primary-accent text-on-primary shadow-xs",
  soft: "border border-primary/20 bg-primary-fixed/75 text-primary",
  lavender: "border border-lavender/30 bg-lavender-light text-on-surface",
  glass: "border border-outline-variant/60 bg-surface-bright/90 text-primary shadow-xs backdrop-blur-sm",
  craft: "border border-gold/50 bg-surface-container-low text-on-surface",
};

export function Badge({
  children,
  className = "",
  variant = "primary",
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-widest",
        badgeVariants[variant] || badgeVariants.primary,
        className,
      )}
    >
      {children}
    </span>
  );
}
