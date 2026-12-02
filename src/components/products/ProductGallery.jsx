"use client";

import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";

export function ProductGallery({ title, label, images }) {
  const gallery = images?.length ? images : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = gallery[activeIndex] || gallery[0];

  if (!activeImage) {
    return null;
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-outline-variant/70 bg-surface-container-low shadow-peony-sm">
        <Image
          alt={`${title} view ${activeIndex + 1}`}
          className="object-cover transition duration-500 hover:scale-105"
          fill
          loading="eager"
          sizes="(min-width: 1024px) 48vw, 100vw"
          src={activeImage}
        />
        {label ? (
          <Badge className="absolute left-4 top-4 px-3.5 py-1.5">
            {label}
          </Badge>
        ) : null}
      </div>

      {gallery.length > 1 ? (
        <div className="grid grid-cols-4 gap-3">
          {gallery.map((src, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                aria-label={`View image ${index + 1} of ${title}`}
                aria-pressed={isSelected}
                className={`relative aspect-square overflow-hidden rounded-xl border transition ${
                  isSelected
                    ? "border-primary ring-2 ring-primary/30"
                    : "border-outline-variant/60 opacity-80 hover:opacity-100"
                }`}
                key={`${src}-${index}`}
                onClick={() => setActiveIndex(index)}
                type="button"
              >
                <Image
                  alt={`${title} thumbnail ${index + 1}`}
                  className="object-cover"
                  fill
                  loading={index === 0 ? "eager" : undefined}
                  sizes="120px"
                  src={src}
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
