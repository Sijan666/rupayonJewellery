import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/home/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { collections } from "@/constants/shop";

export function CollectionsSection() {
  return (
    <section className="bg-surface py-12 sm:py-space-xl" id="collections">
      <div className="site-container">
        <SectionHeading
          description="From everyday pastels to festive statement pieces, find the sparkle that feels effortlessly yours."
          eyebrow="Find your kind of detail"
          title="Collections to make your own"
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-space-lg md:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <Link
              className="group flex flex-col overflow-hidden rounded-2xl border border-outline-variant/80 bg-surface-container-lowest shadow-peony-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-peony-md sm:rounded-3xl"
              href={`/shop?category=${collection.slug}`}
              key={collection.title}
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
                  <h3 className="font-display text-sm font-semibold leading-snug text-on-surface transition-colors group-hover:text-primary sm:text-headline-sm">
                    {collection.title}
                  </h3>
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
      </div>
    </section>
  );
}
