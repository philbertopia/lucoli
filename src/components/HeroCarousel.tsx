"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

const HERO_SLIDES = [
  {
    src: "/images/lucoli-margherita-wooden-peel-red-hook.jpg",
    alt: "Wood-fired thin-crust Margherita pizza with daily hand-pressed mozzarella and slow-roasted tomato sauce on a wooden peel at Lucoli in Red Hook, NY",
    caption: "Daily Fresh Mozzarella & Slow-Roasted Sauce",
  },
  {
    src: "/images/lucoli-artisan-herb-ricotta-pie.jpg",
    alt: "Artisanal brick-oven oval pie with ricotta, tomato sauce, and herb drizzle at Lucoli",
    caption: "Blistered Thin Crust · Herb & Ricotta",
  },
  {
    src: "/images/lucoli-vegan-cavolo-tahini-pizza.jpg",
    alt: "Vegan Cavolo wood-fired pizza with roasted red cabbage, artichokes, and tahini sauce at Lucoli",
    caption: "Dedicated Vegan Tahini Pies",
  },
  {
    src: "/images/lucoli-brick-oven-red-hook.jpg",
    alt: "Two wood-fired pizzas baking beside live flames inside Lucoli's brick oven in Red Hook, NY",
    caption: "Live Fire · Owner-Built Masonry Oven",
  },
  {
    src: "/images/lucoli-18-inch-wood-fired-pizza.jpg",
    alt: "Large 18-inch wood-fired thin-crust pizza fresh from the brick oven at Lucoli in Red Hook, NY",
    caption: '18" Wood-Fired Pies · Baked to Order',
  },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const isPaused = hoverPaused || userPaused;

  useEffect(() => {
    if (isPaused) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.src}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-80" : "opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className={`object-cover object-center sepia-[.15] contrast-[1.05] transition-transform duration-[6000ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />
          </div>
        );
      })}

      {/* Warm Espresso Scrims for High-Contrast Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#17120f] via-[#17120f]/85 to-[#17120f]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#17120f] via-transparent to-[#17120f]/55"
      />

      {/* Classic Brass-Bordered Slide Indicator (Desktop) */}
      <div className="hidden md:flex absolute right-6 bottom-28 z-10 items-center gap-2.5 border border-[#c8a96e]/40 bg-[#17120f]/80 px-3.5 py-1.5">
        <span className="mr-1 text-[11px] italic text-[#e7dccb]">
          {HERO_SLIDES[activeIndex].caption}
        </span>
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
            aria-current={idx === activeIndex ? "true" : undefined}
            className={`h-1.5 transition-all cursor-pointer ${
              idx === activeIndex
                ? "w-6 bg-[#c8a96e]"
                : "w-2 bg-[#c8a96e]/35 hover:bg-[#c8a96e]/70"
            }`}
          />
        ))}
        <button
          type="button"
          onClick={() => setUserPaused((prev) => !prev)}
          aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
          className="ml-1 inline-flex h-5 w-5 items-center justify-center text-[#c8a96e] hover:text-[#faf5eb] transition-colors cursor-pointer"
        >
          {userPaused ? (
            <Play className="h-3 w-3" aria-hidden="true" />
          ) : (
            <Pause className="h-3 w-3" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
