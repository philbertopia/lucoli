"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export interface CardSlide {
  src: string;
  alt: string;
  label: string;
}

interface CardImageCarouselProps {
  slides: CardSlide[];
  intervalMs?: number;
}

export function CardImageCarousel({
  slides,
  intervalMs = 3800,
}: CardImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [paused, slides.length, intervalMs]);

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border border-[#cbbba0] bg-[#efe5d3]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.src}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className={`object-cover sepia-[.1] contrast-[1.04] transition-transform duration-[4500ms] ease-out ${
                isActive ? "scale-[1.04]" : "scale-100"
              }`}
            />
          </div>
        );
      })}
    </div>
  );
}
