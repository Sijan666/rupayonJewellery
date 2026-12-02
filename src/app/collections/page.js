import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FloralDivider } from "@/components/ui/FloralMotif";
import { Icon } from "@/components/ui/Icon";
import { collections, occasionHighlights } from "@/constants/shop";
import { createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata(
  "Collections",
  "Explore Rupayon Jewellery collections—from bridal kundan chokers and chandbali jhumkas to nakphuls, balas, payels, and festive gift sets.",
);

export default function CollectionsPage() {
  return (
    <div className="bg-surface py-10 sm:py-16">
      <div className="site-container">
        <div className="mb-10 max-w-2xl">
          <Badge className="mb-3 px-3.5 py-1 tracking-[0.2em]" variant="soft">
            <Icon className="size-3" name="sparkles" />
            <span>Curated Edits</span>
          </Badge>
          <h1 className="font-display text-display-md font-semibold text-on-surface">
            Collections to make your own
          </h1>
          <FloralDivider className="my-3 justify-start" />
          <p className="font-sans text-body-md leading-relaxed text-on-surface-variant">
            Browse our handcrafted categories and occasion edits designed for
            everyday elegance, Gaye Holud, Eid, and Biye celebrations across
            Bangladesh.
          </p>
        </div>

        <section aria-label="Jewellery categories" className="mb-14">
          <div className="grid grid-cols-2 gap-3 sm:gap-space-lg lg:grid-cols-3">
            {collections.map((collection) => (
              <Link
                className="group flex flex-col overflow-hidden rounded-2xl border border-outline-variant/80 bg-surface-container-lowest shadow-peony-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-peony-md sm:rounded-3xl"
                href={`/shop?category=${collection.slug}`}
                key={collection.slug}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-container-low sm:aspect-[5/4]">
                  <Image
                    alt={collection.alt || collection.title}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw"
                    src={collection.image}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-on-surface/50 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-45"
                  />
                  <Badge
                    className="absolute left-2.5 top-2.5 px-2.5 py-0.5 text-[9px] sm:left-4 sm:top-4 sm:px-3.5 sm:py-1 sm:text-[10px]"
                    variant="glass"
                  >
                    {collection.label || collection.count}
                  </Badge>
                </div>
                <div className="flex flex-1 flex-col justify-between p-3 sm:p-6">
                  <div>
                    <h2 className="font-display text-sm font-semibold leading-snug text-on-surface transition-colors group-hover:text-primary sm:text-headline-sm">
                      {collection.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 font-sans text-[11px] leading-relaxed text-on-surface-variant sm:mt-1.5 sm:text-body-sm">
                      {collection.description || collection.subtitle}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 font-sans text-[10px] font-semibold uppercase tracking-wider text-primary transition-all group-hover:gap-2 sm:mt-4 sm:text-label-md">
                    <span>Explore</span>
                    <Icon className="size-3.5 sm:size-4" name="arrowRight" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section
          aria-label="Shop by occasion"
          className="border-t border-outline-variant/60 pt-12"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Curated by Mood
              </p>
              <h2 className="mt-1 font-display text-headline-lg font-semibold text-on-surface">
                Shop by Occasion
              </h2>
            </div>
            <Button as={Link} href="/shop" size="sm">
              <span>View All Pieces</span>
              <Icon className="size-4" name="arrowRight" />
            </Button>
          </div>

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
        </section>
      </div>
    </div>
  );
}
