import { cn } from "@/lib/utils";

export const Button = ({
  as: Component = "button",
  children,
  className = "",
  onClick,
  type = "button",
  ...props
}) => {
  return (
    <Component
      type={Component === "button" ? type : undefined}
      onClick={onClick}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded bg-primary-container px-4 py-2 font-medium text-on-primary-container transition hover:bg-tertiary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
};