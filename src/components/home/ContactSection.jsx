import { ContactForm } from "@/components/home/ContactForm";
import { Icon } from "@/components/ui/Icon";

export function ContactSection() {
  return (
    <section
      className="border-t border-outline-variant/60 bg-gradient-to-b from-surface-container-low/70 to-lavender-light/45 py-12 sm:py-20"
      id="contact"
    >
      <div className="site-container grid gap-8 sm:gap-space-xl lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="flex flex-col justify-center">
          <span className="mb-space-sm inline-flex items-center gap-2 font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
            <span
              aria-hidden="true"
              className="h-0.5 w-8 rounded-full bg-gradient-to-r from-primary to-lavender"
            />
            Get in Touch
          </span>
          <h2 className="font-display text-headline-lg font-semibold leading-tight text-on-surface sm:text-display-md">
            Let’s find a piece that feels like yours.
          </h2>
          <p className="mt-4 max-w-lg font-sans text-body-md leading-relaxed text-on-surface-variant">
            Tell us what you have in mind. Whether you’re styling a celebration
            or looking for a thoughtful gift, we’d love to hear from you.
          </p>

          <div className="mt-8 space-y-4 border-t border-outline-variant/60 pt-6 sm:mt-space-xl sm:space-y-5 sm:pt-space-lg">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-surface-bright text-primary shadow-xs sm:size-11">
                <Icon className="size-5" name="verified" />
              </span>
              <span>
                <span className="block font-display text-base font-semibold text-on-surface">
                  Personal attention
                </span>
                <span className="font-sans text-body-sm text-on-surface-variant">
                  Every question is welcome. We’ll help you explore the details.
                </span>
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-lavender/35 bg-surface-bright text-lavender shadow-xs sm:size-11">
                <Icon className="size-5" name="gift" />
              </span>
              <span>
                <span className="block font-display text-base font-semibold text-on-surface">
                  Made for your occasion
                </span>
                <span className="font-sans text-body-sm text-on-surface-variant">
                  Share your preferences and we’ll help narrow down the curation.
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-outline-variant/80 bg-surface-container-lowest p-4 shadow-peony-sm sm:rounded-3xl sm:p-8 lg:p-10">
          <div className="mb-6 border-b border-outline-variant/50 pb-4 sm:mb-7 sm:pb-5">
            <h3 className="font-display text-headline-sm font-semibold text-on-surface sm:text-headline-md">
              Send us an enquiry
            </h3>
            <p className="mt-1.5 font-sans text-body-sm text-on-surface-variant sm:mt-2">
              Fill in the details below and tell us a little about what you’re
              looking for.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
