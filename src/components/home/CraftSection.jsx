import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { craftFeatures, craftImage } from "@/constants/shop";

export function CraftSection() {
  return (
    <section className="bg-surface py-12 sm:py-space-xl" id="craft">
      <div className="site-container grid items-center gap-8 sm:gap-space-xl lg:grid-cols-2">
        <div className="rounded-2xl border border-outline-variant/70 bg-surface-container-lowest p-2.5 shadow-lavender-md sm:rounded-3xl sm:p-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl">
            <Image
              alt="Colourful beads and artisan materials for Rupayon Jewellery"
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              src={craftImage}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 px-2 py-2.5 sm:px-3 sm:py-3">
            <span className="inline-flex items-center gap-1.5 font-sans text-label-sm font-medium text-on-surface-variant">
              <Icon className="size-4 shrink-0 text-primary" name="verified" />
              <span>6-Month Anti-Tarnish Warranty</span>
            </span>
            <Badge variant="lavender">Small-Batch Studio</Badge>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="mb-space-sm inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-0.5 w-8 rounded-full bg-gradient-to-r from-primary to-lavender"
            />
            <span className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Made to express you
            </span>
          </div>
          <h2 className="mb-space-md font-display text-headline-lg font-semibold leading-tight text-on-surface sm:text-display-md">
            Little details. Lots of personality.
          </h2>
          <p className="mb-space-lg font-sans text-body-md leading-relaxed text-on-surface-variant">
            Jewellery should feel joyful, delicate, and effortless to wear. Our
            collection brings together expressive shapes, pastel hues, and
            artisan-inspired details for everyday and occasion styling.
          </p>

          <div className="space-y-3 sm:space-y-space-md">
            {craftFeatures.map((point, index) => (
              <div
                className="flex items-start gap-3 rounded-2xl border border-outline-variant/50 bg-surface-container-low/50 p-3.5 sm:gap-space-md sm:p-4"
                key={point.title}
              >
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl border sm:size-11 sm:rounded-2xl ${
                    index % 2 === 0
                      ? "border-primary/25 bg-primary-fixed text-primary"
                      : "border-lavender/30 bg-lavender-light text-lavender"
                  }`}
                >
                  <Icon className="size-5" name={point.icon} />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-on-surface">
                    {point.title}
                  </h3>
                  <p className="mt-0.5 font-sans text-body-sm leading-relaxed text-on-surface-variant">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
