"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function ProductInfoAccordion({ specifications = [] }) {
  const [openSection, setOpenSection] = useState("specs");
  const specificationList = Array.isArray(specifications) ? specifications : [];

  const sections = [
    {
      id: "specs",
      title: "Materials & Specifications",
      icon: "verified",
      content: (
        <dl className="divide-y divide-outline-variant/40">
          {specificationList.map((specification) => (
            <div
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-4 py-2.5 font-sans text-body-sm"
              key={specification.label}
            >
              <dt className="text-on-surface-variant">{specification.label}</dt>
              <dd className="font-medium text-on-surface">
                {specification.value}
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: "sizing",
      title: "Fit & Styling Notes",
      icon: "sparkles",
      content: (
        <ul className="space-y-2 font-sans text-body-sm leading-relaxed text-on-surface-variant">
          <li>
            • Necklaces &amp; chokers include adjustable clasps or soft dori
            ties so you can layer them easily over kurtis, sarees, or western
            necklines.
          </li>
          <li>
            • Earrings &amp; jhumkas are balanced for lightweight comfort during
            long celebrations.
          </li>
          <li>
            • Rings and stretch bracelets are crafted for flexible everyday
            sizing.
          </li>
        </ul>
      ),
    },
    {
      id: "delivery",
      title: "Delivery, Packaging & Exchanges",
      icon: "truck",
      content: (
        <ul className="space-y-2 font-sans text-body-sm leading-relaxed text-on-surface-variant">
          <li>
            • <strong className="text-on-surface">Inside Dhaka:</strong> 24–48
            hours (৳70, or Free on orders ৳2,000+).
          </li>
          <li>
            • <strong className="text-on-surface">Outside Dhaka:</strong> 2–4
            business days nationwide (৳120, or Free on orders ৳2,000+).
          </li>
          <li>
            • <strong className="text-on-surface">Packaging:</strong> Every
            piece ships in a cushioned keepsake pouch; ribbon gift boxes are
            complimentary over ৳2,000.
          </li>
          <li>
            • <strong className="text-on-surface">Easy Exchange:</strong>{" "}
            7-day exchange support if an item arrives damaged in transit.
          </li>
        </ul>
      ),
    },
    {
      id: "care",
      title: "Jewellery Care Guide",
      icon: "package",
      content: (
        <p className="font-sans text-body-sm leading-relaxed text-on-surface-variant">
          Keep your jewellery dry, apply perfume or hairspray before putting on
          your pieces, wipe gently with a soft dry cloth after wear, and store
          each item separately in its keepsake pouch to preserve its shine.
        </p>
      ),
    },
  ];

  return (
    <div className="mt-8 divide-y divide-outline-variant/60 rounded-2xl border border-outline-variant/70 bg-surface-container-lowest">
      {sections.map((section) => {
        const isOpen = openSection === section.id;
        return (
          <div key={section.id}>
            <button
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-surface-container-low/50"
              onClick={() =>
                setOpenSection(isOpen ? "" : section.id)
              }
              type="button"
            >
              <span className="inline-flex items-center gap-2.5 font-display text-base font-semibold text-on-surface">
                <Icon className="size-4 text-primary" name={section.icon} />
                <span>{section.title}</span>
              </span>
              <Icon
                className={`size-4 shrink-0 text-primary transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                name="chevronDown"
              />
            </button>
            {isOpen ? (
              <div className="border-t border-outline-variant/30 px-5 pb-4 pt-3">
                {section.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
