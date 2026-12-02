import { cn } from "@/lib/utils";

export const labelClassName =
  "font-sans text-label-md font-semibold uppercase tracking-wider text-on-surface";

export const inputClassName =
  "mt-2 w-full rounded-xl border border-outline-variant/80 bg-surface px-4 py-3 font-sans text-body-md text-on-surface outline-none transition-colors placeholder:text-on-surface-variant/80 focus:border-primary focus:ring-2 focus:ring-primary/15";

export function FormField({
  children,
  className = "",
  error = "",
  htmlFor,
  label,
  optional = false,
}) {
  return (
    <div className={cn(className)}>
      <label className={labelClassName} htmlFor={htmlFor}>
        {label}
        {optional ? (
          <span className="ml-1 font-normal normal-case text-on-surface-variant">
            (optional)
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 font-sans text-label-sm font-medium text-primary" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
