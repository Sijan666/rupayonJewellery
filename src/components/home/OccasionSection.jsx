import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/home/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { occasionHighlights } from "@/constants/shop";

export function OccasionSection() {
  return (
    <section
      className="border-y border-outline-variant/50 bg-gradient-to-b from-primary-fixed/30 via-surface to-lavender-light/35 py-12 sm:py-space-xl"
      id="occasions"
    >
      <div className="site-container">
        <SectionHeading
          description="Pick your mood and let us match the sparkle—from subtle everyday stacks to festive showstoppers."
          eyebrow="Curated by Mood"
          title="Shop by occasion & aesthetic"
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-space-lg lg:grid-cols-4">
          {occasionHighlights.map((item) => {
            const isPeony = item.tone === "peony";
            return (
              <Link
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-outline-variant/80 bg-surface-container-lowest shadow-peony-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-peony-md sm:rounded-3xl"
                href={`/shop?occasion=${encodeURIComponent(item.occasion)}`}
                key={item.occasion}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-container-low">
                  <Image
                    alt={item.title}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 50vw"
                    src={item.image}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-on-surface/55 via-on-surface/10 to-transparent"
                  />
                  <Badge
                    className="absolute left-2.5 top-2.5 px-2.5 py-0.5 text-[9px] sm:left-3.5 sm:top-3.5 sm:px-3 sm:py-1 sm:text-[10px]"
                    variant={isPeony ? "soft" : "lavender"}
                  >
                    {item.subtitle}
                  </Badge>
                </div>

                <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
                  <div>
                    <h3 className="font-display text-sm font-semibold leading-snug text-on-surface transition-colors group-hover:text-primary sm:text-headline-sm">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 font-sans text-[11px] leading-relaxed text-on-surface-variant sm:mt-1.5 sm:text-body-sm">
                      {item.description || item.caption}
                    </p>
                  </div>
                  <span className="mt-2.5 inline-flex items-center gap-1 font-sans text-[10px] font-semibold uppercase tracking-wider text-primary transition-all group-hover:gap-2 sm:mt-4 sm:text-label-md">
                    <span>Shop Edit</span>
                    <Icon className="size-3.5 sm:size-4" name="arrowRight" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
