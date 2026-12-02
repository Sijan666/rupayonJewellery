import { Icon } from "@/components/ui/Icon";
import { trustFeatures } from "@/constants/shop";

export function TrustBar() {
  return (
    <section
      aria-label="Our service commitments"
      className="border-y border-outline-variant/70 bg-surface-container-low/80 py-6 sm:py-space-lg"
    >
      <div className="site-container grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-space-lg">
        {trustFeatures.map((feature, index) => (
          <div
            className="flex flex-col items-start gap-2.5 rounded-2xl border border-outline-variant/50 bg-surface-bright/80 p-3 transition hover:border-primary/40 hover:bg-surface-bright sm:flex-row sm:items-start sm:gap-3 sm:p-3.5"
            key={feature.title}
          >
            <span
              className={`flex size-9 shrink-0 items-center justify-center rounded-full sm:size-11 ${
                index % 2 === 0
                  ? "bg-primary-fixed text-primary"
                  : "bg-lavender-light text-lavender"
              }`}
            >
              <Icon className="size-4 sm:size-5" name={feature.icon} />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-sm font-semibold leading-snug text-on-surface sm:text-base">
                {feature.title}
              </span>
              <span className="mt-0.5 block font-sans text-[11px] leading-relaxed text-on-surface-variant sm:text-body-sm">
                {feature.description}
              </span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
