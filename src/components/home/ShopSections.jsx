import Image from "next/image";
import Link from "next/link";
import {
  bestSellers,
  collections,
  craftFeatures,
  craftImage,
  orderSteps,
  styleNotes,
  trustFeatures,
} from "@/constants/shop";
import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "@/components/home/ContactForm";
import { formatPrice } from "@/lib/utils";

const contentWidth = "site-container";

function SectionHeading({ eyebrow, title, description, align = "center" }) {
  return (
    <div
      className={`mb-space-xl max-w-2xl ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      <span className="mb-2 block font-sans text-label-md font-medium uppercase tracking-[0.2em] text-primary">
        {eyebrow}
      </span>
      <h2 className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={`my-3 block h-0.5 w-12 bg-primary ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
      {description ? (
        <p className="font-sans text-body-md text-on-surface-variant">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function HeroSection() {
  const heroTrust = [
    { icon: "verified", label: "Details with character" },
    { icon: "star", label: "Easy everyday styling" },
    { icon: "package", label: "Gift-ready finds" },
  ];

  return (
    <section
      className="relative overflow-hidden bg-surface py-space-xl lg:py-24"
      id="hero"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-primary-container/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 size-[30rem] rounded-full bg-primary-fixed-dim/15 blur-3xl"
      />

      <div className={`${contentWidth} relative z-10`}>
        <div className="grid items-center gap-space-xl lg:grid-cols-2">
          <div className="flex flex-col items-start">
            <div className="mb-space-md inline-flex items-center gap-space-sm">
              <span aria-hidden="true" className="h-px w-8 bg-primary" />
              <span className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Artisan-inspired jewellery
              </span>
            </div>

            <h1 className="mb-space-md font-display text-display-md leading-[1.12] text-on-surface lg:text-display-lg">
              A little colour,{" "}
              <span className="font-normal italic text-primary">a lot</span>{" "}
              of character.
            </h1>
            <p className="mb-space-lg max-w-xl font-sans text-body-lg leading-relaxed text-on-surface-variant">
              Discover expressive jewellery with playful colour, thoughtful
              details, and an artisan-inspired spirit. Find your new favourite
              for everyday wear, celebrations, and gifting.
            </p>

            <div className="mb-space-xl flex w-full flex-wrap items-center gap-space-md sm:w-auto">
              <a
                className="inline-flex items-center justify-center gap-2 rounded bg-primary-container px-6 py-3.5 font-sans text-label-lg font-semibold uppercase tracking-wider text-on-primary-container shadow-md transition duration-300 hover:bg-tertiary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                href="#collections"
              >
                <span>Explore the collection</span>
                <Icon className="size-4" name="arrowUpRight" />
              </a>
              <a
                className="inline-flex items-center justify-center gap-2 rounded border border-primary px-6 py-3.5 font-sans text-label-lg font-semibold uppercase tracking-wider text-primary transition duration-300 hover:bg-primary-container/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                href="#bestsellers"
              >
                <span>Shop sample designs</span>
                <Icon className="size-4" name="arrowUpRight" />
              </a>
            </div>

            <div className="flex w-full flex-wrap items-center gap-x-5 gap-y-3 border-t border-outline-variant/30 pt-space-md text-on-surface-variant">
              {heroTrust.map((item) => (
                <div className="inline-flex items-center gap-2" key={item.label}>
                  <Icon className="size-4 shrink-0 text-primary" name={item.icon} />
                  <span className="font-sans text-label-sm font-medium uppercase tracking-wider">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:ml-auto lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rotate-1 scale-[1.01] rounded-t-[14rem] rounded-b-xl border border-primary/30"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[14rem] rounded-b-xl border-2 border-primary-container/40 bg-surface-container-high shadow-2xl">
              <Image
                alt="Model in a traditional bridal look with layered jewellery"
                className="object-cover object-top"
                fill
                priority
                sizes="(min-width: 1024px) 48vw, (min-width: 640px) 80vw, 100vw"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAK1evd_15u8ug0Wl_UXAnSj_wNFbBEqIGfE6h2Zju6fnwAsyOWMYk6TcRnb22sAB013Xqg9OAPLTGrHSVmeWIUkv67U6ctMiD4Iy1fVsfsImzK8FiFiZmRWWLNWj6NvtegH71pIQfWpc67RCv0d9JwGl9mMH-W8pfunOjtSe1BEena8fMkQqyyIMWw3XRBOcBB1f2CPPCM8Sq6MMxAbA6KIxCPo6tEMmgQX0nQtgm"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-on-surface/40 via-transparent to-transparent"
              />
            </div>

            <div className="absolute -bottom-5 left-2 flex items-center gap-3 rounded border border-primary-container/50 bg-[#0B2B26] px-4 py-3 text-white shadow-xl sm:left-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary-container/40 bg-primary-container/20 text-primary-fixed">
                <Icon className="size-5" name="award" />
              </span>
              <span>
                <span className="block font-sans text-label-sm uppercase tracking-widest text-primary-fixed">
                  Made for your moments
                </span>
                <span className="font-display text-sm font-semibold tracking-wide">
                  Colourful finishing touches
                </span>
              </span>
            </div>

            <div className="absolute right-2 top-10 hidden items-center gap-2 rounded-full border border-outline-variant/60 bg-surface-bright/95 px-4 py-2 shadow-lg sm:flex">
              <span className="size-2 animate-pulse rounded-full bg-primary" />
              <span className="font-sans text-label-sm uppercase tracking-wider text-on-surface">
                Wearable little treasures
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustBar() {
  return (
    <section
      aria-label="Our service commitments"
      className="border-y border-primary-container/30 bg-surface-container-low py-space-lg"
    >
      <div className={`${contentWidth} grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-space-lg`}>
        {trustFeatures.map((feature) => (
          <div className="flex items-start gap-3 p-2" key={feature.title}>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon className="size-5" name={feature.icon} />
            </span>
            <span>
              <span className="block font-display text-base font-semibold text-on-surface">
                {feature.title}
              </span>
              <span className="font-sans text-body-sm text-on-surface-variant">
                {feature.description}
              </span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CollectionsSection() {
  return (
    <section className="bg-surface py-space-xl" id="collections">
      <div className={contentWidth}>
        <SectionHeading
          description="From everyday accents to celebration-ready statements, find the details that feel like you."
          eyebrow="Find your kind of detail"
          title="Collections to make your own"
        />

        <div className="grid gap-space-lg md:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <article
              className="group flex flex-col overflow-hidden rounded border border-outline-variant/50 bg-surface-container-lowest shadow-sm transition-all duration-300 hover:border-primary-container hover:shadow-xl"
              key={collection.title}
            >
              <div className="relative h-72 overflow-hidden bg-surface-container-low sm:h-80">
                <Image
                  alt={collection.alt}
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                  src={collection.image}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40"
                />
                <span className="absolute left-4 top-4 rounded bg-white/90 px-3 py-1 font-sans text-label-sm uppercase tracking-widest text-primary backdrop-blur-sm">
                  {collection.label}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between bg-surface-container-lowest p-space-lg">
                <div>
                  <h3 className="mb-1 font-display text-headline-sm font-semibold text-on-surface transition-colors group-hover:text-primary">
                    {collection.title}
                  </h3>
                  <p className="mb-space-md font-sans text-body-sm text-on-surface-variant">
                    {collection.description}
                  </p>
                </div>
                <Link
                  className="inline-flex items-center gap-1 self-start font-sans text-label-md font-semibold uppercase tracking-wider text-primary transition-all hover:gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  href="/#bestsellers"
                >
                  <span>View sample designs</span>
                  <Icon className="size-4" name="arrowRight" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BestSellersSection() {
  return (
    <section className="bg-surface py-space-xl" id="bestsellers">
      <div className={contentWidth}>
        <div className="mb-space-xl flex flex-col gap-space-md border-b border-outline-variant/30 pb-space-lg md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-1 inline-flex items-center gap-1 text-primary">
              <Icon className="size-4 fill-current" name="star" />
              <span className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em]">
                Handpicked favourites
              </span>
            </div>
            <h2 className="font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
              Jewellery with personality
            </h2>
            <p className="mt-1 font-sans text-body-md text-on-surface-variant">
              Colourful details, easy-to-wear pieces, and thoughtful gifts.
            </p>
          </div>
          <p className="font-sans text-label-sm uppercase tracking-wider text-on-surface-variant">
            Sample prices in BDT · Frontend preview only
          </p>
        </div>

        <div className="grid gap-space-lg sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <Link
              aria-label={`View details for ${product.title}`}
              className="group block cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              href={`/products/${product.slug}`}
              key={product.title}
            >
              <article className="flex h-full flex-col justify-between rounded-lg border border-outline-variant/50 bg-surface-container-lowest p-space-md shadow-sm transition-all duration-300 group-hover:border-primary group-hover:shadow-lg">
                <div>
                  <div className="relative mb-space-md aspect-square overflow-hidden rounded bg-surface-container-low">
                    <Image
                      alt={product.title}
                      className="object-cover"
                      fill
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
                      src={product.image}
                    />
                    <span className="absolute left-3 top-3 rounded bg-[#0B2B26] px-2.5 py-1 font-sans text-[10px] uppercase tracking-widest text-primary-fixed">
                      {product.label}
                    </span>
                  </div>
                  <h3 className="mb-1 font-display text-headline-sm font-semibold text-on-surface">
                    {product.title}
                  </h3>
                  <p className="mb-space-md font-sans text-body-sm text-on-surface-variant">
                    {product.details}
                  </p>
                  <p className="mb-space-md font-sans text-body-md font-semibold text-primary">
                    {formatPrice(product.price)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 border-t border-outline-variant/40 pt-3 font-sans text-label-md font-semibold uppercase tracking-wider text-primary">
                  View product details
                  <Icon className="size-4" name="arrowRight" />
                </span>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CraftSection() {
  return (
    <section className="bg-surface py-space-xl" id="craft">
      <div className={`${contentWidth} grid items-center gap-space-xl lg:grid-cols-2`}>
        <div className="rounded-lg border border-outline-variant/40 bg-surface-container-low p-2 shadow-xl">
          <div className="relative aspect-[4/3] overflow-hidden rounded">
            <Image
              alt="Colourful beads arranged as materials for fashion jewellery"
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              src={craftImage}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 px-2 py-3">
            <span className="inline-flex items-center gap-2 font-sans text-label-sm font-medium text-on-surface-variant">
              <Icon className="size-4 text-primary" name="verified" />
              Inspired by colour, craft, and everyday style
            </span>
            <span className="font-sans text-label-sm uppercase tracking-widest text-primary">
              Colourful by design
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="mb-space-sm inline-flex items-center gap-space-sm">
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
            <span className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Made to express you
            </span>
          </div>
          <h2 className="mb-space-md font-display text-headline-lg font-semibold leading-tight text-on-surface sm:text-display-md">
            Little details. Lots of personality.
          </h2>
          <p className="mb-space-lg font-sans text-body-md leading-relaxed text-on-surface-variant">
            Jewellery should feel personal, playful, and easy to wear. Our
            collection brings together expressive shapes, colourful details,
            and artisan-inspired designs for everyday and occasion styling.
          </p>

          <div className="space-y-space-md">
            {craftFeatures.map((point) => (
              <div className="flex items-start gap-space-md" key={point.title}>
                <span className="flex size-10 shrink-0 items-center justify-center rounded border border-primary-container/40 bg-primary-container/20 text-primary">
                  <Icon className="size-5" name={point.icon} />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-on-surface">
                    {point.title}
                  </h3>
                  <p className="font-sans text-body-sm leading-relaxed text-on-surface-variant">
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

export function StyleNotesSection() {
  return (
    <section className="border-t border-outline-variant/30 bg-surface py-space-xl">
      <div className={contentWidth}>
        <SectionHeading
          description="A few simple ways to make a favourite piece feel completely your own."
          eyebrow="A little inspiration"
          title="Wear it your way"
        />

        <div className="grid gap-space-lg md:grid-cols-3">
          {styleNotes.map((note) => (
            <article
              className="flex flex-col rounded-lg border border-primary-container/40 bg-surface-container-low p-space-lg shadow-sm"
              key={note.title}
            >
              <span className="mb-space-md flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="size-5" name={note.icon} />
              </span>
              <h3 className="mb-2 font-display text-headline-sm font-semibold text-on-surface">
                {note.title}
              </h3>
              <p className="font-sans text-body-md leading-relaxed text-on-surface-variant">
                {note.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OrderSection() {
  return (
    <section className="bg-surface py-space-xl" id="how-to-order">
      <div className={contentWidth}>
        <SectionHeading
          description="Browse the sample collection, try the shopping bag, and preview checkout. No orders or payments are processed."
          eyebrow="Frontend Preview"
          title="Explore the shopping experience"
        />

        <div className="mb-space-xl grid gap-space-lg md:grid-cols-3">
          {orderSteps.map((step, index) => (
            <article
              className="flex flex-col justify-between rounded-lg border border-outline-variant/40 bg-surface-container-lowest p-space-lg shadow-sm"
              key={step.title}
            >
              <div>
                <span className="mb-space-md flex size-12 items-center justify-center rounded-full bg-primary/10 font-display text-headline-md font-bold text-primary">
                  {index + 1}
                </span>
                <h3 className="mb-2 font-display text-base font-semibold text-on-surface">
                  {step.title}
                </h3>
                <p className="font-sans text-body-sm leading-relaxed text-on-surface-variant">
                  {step.description}
                </p>
              </div>
              <div className="mt-space-md flex items-center gap-2 border-t border-outline-variant/30 pt-space-sm font-sans text-label-sm font-semibold uppercase tracking-wider text-primary">
                <Icon className="size-4" name={step.icon} />
                <span>{step.note}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="relative overflow-hidden rounded-xl border border-primary-container/40 bg-[#0B2B26] p-space-lg text-surface-bright lg:p-space-xl">
          <div className="relative z-10 flex flex-col items-center justify-between gap-space-lg text-center md:flex-row md:text-left">
            <div>
              <span className="mb-1 block font-sans text-label-sm uppercase tracking-[0.2em] text-primary-fixed">
                Personal Assistance
              </span>
              <h3 className="mb-2 font-display text-2xl font-medium text-white">
                Have a question about a design?
              </h3>
              <p className="max-w-xl font-sans text-body-md text-surface-dim/80">
                Use our contact form for help with product details, current
                pricing, and delivery information.
              </p>
            </div>
            <a
              className="inline-flex shrink-0 items-center gap-2 rounded bg-primary-container px-6 py-3.5 font-sans text-label-lg font-semibold uppercase tracking-wider text-on-primary-container shadow-lg transition hover:bg-tertiary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed"
              href="#contact"
            >
              <span>Contact us</span>
              <Icon className="size-5" name="arrowUpRight" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section
      className="border-t border-outline-variant/40 bg-surface-container-low py-space-xl sm:py-20"
      id="contact"
    >
      <div className={`${contentWidth} grid gap-space-xl lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
        <div className="flex flex-col justify-center">
          <span className="mb-space-sm inline-flex items-center gap-2 font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
            Get in Touch
          </span>
          <h2 className="font-display text-headline-lg font-semibold leading-tight text-on-surface sm:text-display-md">
            Let’s find a piece that feels like yours.
          </h2>
          <p className="mt-4 max-w-lg font-sans text-body-md leading-relaxed text-on-surface-variant">
            Tell us what you have in mind. Whether you’re styling a celebration
            or looking for a thoughtful gift, we’d love to hear from you.
          </p>

          <div className="mt-space-xl space-y-5 border-t border-outline-variant/50 pt-space-lg">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary-container/40 bg-surface text-primary">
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
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary-container/40 bg-surface text-primary">
                <Icon className="size-5" name="package" />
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

        <div className="rounded-sm border border-primary-container/30 bg-surface-container-lowest p-5 shadow-[0_16px_50px_rgba(35,29,17,0.07)] sm:p-8 lg:p-10">
          <div className="mb-7 border-b border-outline-variant/40 pb-5">
            <h3 className="font-display text-headline-md font-semibold text-on-surface">
              Send us an enquiry
            </h3>
            <p className="mt-2 font-sans text-body-sm text-on-surface-variant">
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
