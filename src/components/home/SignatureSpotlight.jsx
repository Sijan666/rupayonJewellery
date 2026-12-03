import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";

export function SignatureSpotlight() {
  return (
    <section className="py-8 sm:py-12">
      <div className="site-container">
        <div className="grid overflow-hidden rounded-3xl border border-outline-variant bg-lavender-light md:grid-cols-2">
          <ImageReveal className="relative min-h-64 md:min-h-80" delay={0.1}>
            <Image
              alt="Editorial jewellery styling"
              className="object-cover"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              src="/images/hero-editorial.jpg"
            />
          </ImageReveal>

          <div className="flex flex-col items-start justify-center p-7 sm:p-10 lg:p-14">
            <Reveal delay={0.15} yOffset={14}>
              <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
                The signature edit
              </p>
            </Reveal>

            <Reveal delay={0.25} yOffset={18}>
              <h2 className="mt-3 font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
                Thoughtful details, lasting style.
              </h2>
            </Reveal>

            <Reveal delay={0.35} yOffset={16}>
              <p className="mt-4 max-w-lg font-sans text-body-md leading-relaxed text-on-surface-variant">
                Discover jewellery and watches with clear product details, customer ratings, and source-listed policies.
              </p>
            </Reveal>

            <Reveal delay={0.45} yOffset={14}>
              <Button as={Link} className="mt-6" href="/shop">
                Explore the edit
                <Icon className="size-4" name="arrowRight" />
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}