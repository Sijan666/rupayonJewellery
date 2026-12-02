import { SectionHeading } from "@/components/home/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FloralWatermark } from "@/components/ui/FloralMotif";
import { Icon } from "@/components/ui/Icon";
import { orderSteps } from "@/constants/shop";

export function OrderSection() {
  return (
    <section className="bg-surface py-12 sm:py-space-xl" id="how-to-order">
      <div className="site-container">
        <SectionHeading
          description="Browse by category, save favourites to your wishlist, and enjoy flexible delivery across Bangladesh."
          eyebrow="Simple Shopping"
          title="How Rupayon works"
        />

        <div className="mb-8 grid gap-4 sm:mb-space-xl sm:gap-space-lg md:grid-cols-3">
          {orderSteps.map((step, index) => (
            <article
              className="flex flex-col justify-between rounded-2xl border border-outline-variant/70 bg-surface-container-lowest p-5 shadow-peony-sm sm:rounded-3xl sm:p-space-lg"
              key={step.title}
            >
              <div>
                <span className="mb-4 flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-primary-fixed to-lavender-light font-display text-headline-sm font-bold text-primary sm:mb-space-md sm:size-12 sm:text-headline-md">
                  {index + 1}
                </span>
                <h3 className="mb-2 font-display text-base font-semibold text-on-surface sm:text-headline-sm">
                  {step.title}
                </h3>
                <p className="font-sans text-body-sm leading-relaxed text-on-surface-variant">
                  {step.description}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-outline-variant/40 pt-3 font-sans text-label-sm font-semibold uppercase tracking-wider text-primary sm:mt-space-md sm:pt-space-sm">
                <Icon className="size-4" name={step.icon} />
                <span>{step.note}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-primary-accent to-lavender p-6 text-on-primary shadow-peony-cta sm:rounded-3xl sm:p-space-lg lg:p-space-xl">
          <FloralWatermark className="pointer-events-none absolute -right-12 -top-12 size-64 text-on-primary/15" />
          <div className="relative z-10 flex flex-col items-center justify-between gap-5 text-center sm:gap-space-lg md:flex-row md:text-left">
            <div>
              <span className="mb-1.5 inline-flex items-center gap-1.5 font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary-fixed">
                <Icon className="size-3.5" name="sparkles" />
                <span>Personal Assistance</span>
              </span>
              <h3 className="mb-2 font-display text-xl font-medium text-on-primary sm:text-3xl">
                Need help matching a piece to your outfit?
              </h3>
              <p className="max-w-xl font-sans text-body-sm text-on-primary/90 sm:text-body-md">
                Message our styling team for colour recommendations, gift
                wrapping advice, or custom order questions.
              </p>
            </div>
            <Button
              as="a"
              className="shrink-0"
              href="#contact"
              size="lg"
              variant="white"
            >
              <span>Contact us</span>
              <Icon className="size-5" name="arrowUpRight" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
