import { Icon } from "@/components/ui/Icon";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { trustFeatures } from "@/constants/shop";

export function TrustBar() {
  return (
    <section
      aria-label="Product information notes"
      className="border-y border-outline-variant/70 bg-surface-container-low/80 py-6 sm:py-space-lg"
    >
      <StaggerGroup
        className="site-container grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-space-lg"
        staggerDelay={0.1}
      >
        {trustFeatures.map((feature, index) => (
          <StaggerItem className="flex" key={feature.title}>
            <div className="flex w-full min-w-0 items-start gap-2.5 rounded-2xl border border-outline-variant/50 bg-surface-bright/80 p-3 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-bright hover:shadow-peony-sm sm:gap-3 sm:p-3.5">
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
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}