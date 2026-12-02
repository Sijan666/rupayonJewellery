import { SectionHeading } from "@/components/home/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { styleNotes } from "@/constants/shop";

export function StyleNotesSection() {
  return (
    <section className="border-t border-outline-variant/50 bg-gradient-to-b from-surface to-lavender-light/30 py-12 sm:py-space-xl">
      <div className="site-container">
        <SectionHeading
          description="A few effortless ways to make every piece feel unmistakably yours."
          eyebrow="A little inspiration"
          title="Wear it your way"
        />

        <div className="grid gap-4 sm:gap-space-lg md:grid-cols-3">
          {styleNotes.map((note, index) => (
            <article
              className="flex flex-col rounded-2xl border border-outline-variant/80 bg-surface-container-lowest p-5 shadow-lavender-sm transition hover:-translate-y-0.5 hover:border-primary/40 sm:rounded-3xl sm:p-space-lg"
              key={note.title}
            >
              <span
                className={`mb-4 flex size-11 items-center justify-center rounded-2xl sm:mb-space-md sm:size-12 ${
                  index % 2 === 0
                    ? "bg-primary-fixed text-primary"
                    : "bg-lavender-light text-lavender"
                }`}
              >
                <Icon className="size-5" name={note.icon} />
              </span>
              <h3 className="mb-2 font-display text-headline-sm font-semibold text-on-surface">
                {note.title}
              </h3>
              <p className="font-sans text-body-sm leading-relaxed text-on-surface-variant sm:text-body-md">
                {note.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
