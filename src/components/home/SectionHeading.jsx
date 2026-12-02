import { Badge } from "@/components/ui/Badge";
import { FloralDivider } from "@/components/ui/FloralMotif";
import { Icon } from "@/components/ui/Icon";

export function SectionHeading({ eyebrow, title, description, align = "center" }) {
  return (
    <div
      className={`mb-space-xl max-w-2xl ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      <Badge className="mb-2.5 px-3.5 py-1 tracking-[0.2em]" variant="soft">
        <Icon className="size-3" name="sparkles" />
        <span>{eyebrow}</span>
      </Badge>
      <h2 className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
        {title}
      </h2>
      {align === "center" ? (
        <FloralDivider className="my-2" />
      ) : (
        <span
          aria-hidden="true"
          className="my-3 block h-0.5 w-14 rounded-full bg-gradient-to-r from-primary to-lavender"
        />
      )}
      {description ? (
        <p className="font-sans text-body-md text-on-surface-variant">
          {description}
        </p>
      ) : null}
    </div>
  );
}
