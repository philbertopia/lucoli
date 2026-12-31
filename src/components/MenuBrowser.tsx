"use client";

import { useState } from "react";
import Image from "next/image";
import { Flame, Leaf, Sparkles, ZoomIn } from "lucide-react";
import { MENU_ITEMS, type MenuCategory } from "@/data/menu";
import { Reveal } from "@/components/Reveal";
import { PhotoLightbox, type LightboxPhoto } from "@/components/PhotoLightbox";
import { PizzaPeelIcon } from "@/components/ArtisanOrnaments";

const MENU_SECTIONS: {
  id: MenuCategory;
  eyebrow: string;
  title: string;
  subtitle: string;
}[] = [
  {
    id: "folded",
    eyebrow: "— ✦ I Piegati · House Specialty ✦ —",
    title: "Signature Folded Lucolis",
    subtitle:
      "Crisp wood-fired personal pizzas folded like an artisanal sandwich with daily fresh mozzarella and slow-roasted tomato sauce.",
  },
  {
    id: "pies",
    eyebrow: "— ✦ Le Pizze · Dal Forno a Legna ✦ —",
    title: '18" & Personal Pies',
    subtitle:
      "Ultra-thin, blistered crusts baked on handcrafted masonry stone—available as whole 18-inch pies or personal sizes.",
  },
  {
    id: "vegan",
    eyebrow: "— ✦ Cucina Vegana · Plant-Based ✦ —",
    title: "Vegan & Tahini Pies",
    subtitle:
      "Roasted vegetables and rich Mediterranean tahini sauce on wood-fired crust—100% plant-based with no imitation cheese.",
  },
  {
    id: "sides",
    eyebrow: "— ✦ Contorni & Zuppe ✦ —",
    title: "Sides & Soups",
    subtitle:
      "Oven-roasted vegetable sides, seasonal soups, and fresh house accompaniments.",
  },
];

const SECTION_ICONS: Record<
  MenuCategory,
  typeof Flame | typeof PizzaPeelIcon
> = {
  folded: PizzaPeelIcon,
  pies: Flame,
  vegan: Leaf,
  sides: Sparkles,
};

const PHOTO_GALLERY_ITEMS: LightboxPhoto[] = MENU_ITEMS.filter(
  (item) => Boolean(item.image)
).map((item) => ({
  src: item.image!,
  alt: item.imageAlt ?? item.name,
  title: item.name,
  subtitle: item.price,
  caption: item.description,
}));

export function MenuBrowser() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPhoto =
    selectedIndex !== null ? PHOTO_GALLERY_ITEMS[selectedIndex] : null;

  return (
    <>
      <div className="border-4 border-double border-[#9a7b3e]/55 bg-[#faf5eb] p-6 sm:p-10 lg:p-12 shadow-xs space-y-14">
        {MENU_SECTIONS.map((section) => {
          const items = MENU_ITEMS.filter(
            (item) => item.category === section.id
          );
          const SectionIcon = SECTION_ICONS[section.id];
          return (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="space-y-8"
            >
              <Reveal>
                <header className="mx-auto max-w-2xl text-center">
                  <p className="inline-flex items-center justify-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#9c3219]">
                    <SectionIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{section.eyebrow}</span>
                  </p>
                  <h2
                    id={`${section.id}-heading`}
                    className="mt-1.5 font-serif text-2xl font-bold text-[#1e1814] sm:text-3xl"
                  >
                    {section.title}
                  </h2>
                  <div className="mx-auto my-3 w-14 border-t border-[#9a7b3e]" />
                  <p className="text-sm italic leading-relaxed text-[#574c43]">
                    {section.subtitle}
                  </p>
                </header>
              </Reveal>

              <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
                {items.map((item, idx) => (
                  <Reveal key={item.id} delay={(idx % 2) * 70}>
                    <article className="group flex h-full items-start gap-4 border-b border-dotted border-[#cbbba0] pb-5">
                      {item.image ? (
                        <button
                          type="button"
                          onClick={() => {
                            const idxInGallery = PHOTO_GALLERY_ITEMS.findIndex(
                              (p) => p.title === item.name
                            );
                            if (idxInGallery !== -1) {
                              setSelectedIndex(idxInGallery);
                            }
                          }}
                          aria-label={`Enlarge photo of ${item.name}`}
                          className="shrink-0 border border-[#cbbba0] bg-[#efe5d3] p-0.5 transition-colors duration-300 hover:border-[#9a7b3e] cursor-zoom-in"
                        >
                          <div className="relative h-20 w-20 sm:h-[88px] sm:w-[88px] overflow-hidden">
                            <Image
                              src={item.image}
                              alt={item.imageAlt ?? item.name}
                              fill
                              sizes="88px"
                              className="object-cover sepia-[.1] contrast-[1.04] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out group-hover:scale-105"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute right-1 bottom-1 inline-flex h-5 w-5 items-center justify-center bg-[#17120f]/75 text-[#faf5eb] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                            >
                              <ZoomIn className="h-3 w-3" />
                            </span>
                          </div>
                        </button>
                      ) : (
                        <div
                          aria-hidden="true"
                          className="shrink-0 border border-[#cbbba0]/80 bg-[#efe5d3]/70 p-0.5"
                        >
                          <div className="flex h-20 w-20 sm:h-[88px] sm:w-[88px] flex-col items-center justify-center border border-[#cbbba0]/50 bg-[#f4ede0] text-center">
                            <Flame className="h-4 w-4 text-[#9a7b3e]" />
                            <span className="mt-1 font-serif text-[9px] font-bold uppercase tracking-[0.18em] text-[#7c6a58]">
                              Lucoli
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2.5">
                          <h3 className="font-serif text-lg font-bold text-[#1e1814] group-hover:text-[#9c3219] transition-colors">
                            {item.name}
                          </h3>
                          <span
                            aria-hidden="true"
                            className="flex-1 border-b border-dotted border-[#b5a48b]"
                          />
                          <span className="shrink-0 font-serif text-base font-bold text-[#9c3219]">
                            {item.price}
                          </span>
                        </div>

                        <p className="mt-1.5 text-sm italic leading-relaxed text-[#574c43]">
                          {item.description}
                        </p>

                        {item.dietary && item.dietary.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {item.dietary.map((tag) => {
                              const isVegan = tag === "Vegan";
                              const isSignature = tag === "Signature";
                              return (
                                <span
                                  key={tag}
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                                    isVegan
                                      ? "border border-[#3d4f2f]/40 bg-[#e7efe1] text-[#3d4f2f]"
                                      : isSignature
                                        ? "border border-[#9c3219]/30 bg-[#9c3219]/10 text-[#9c3219]"
                                        : "border border-[#cbbba0] bg-[#efe5d3] text-[#4a3f37]"
                                  }`}
                                >
                                  {isVegan && (
                                    <Leaf
                                      className="h-2.5 w-2.5"
                                      aria-hidden="true"
                                    />
                                  )}
                                  {isSignature && (
                                    <Sparkles
                                      className="h-2.5 w-2.5"
                                      aria-hidden="true"
                                    />
                                  )}
                                  {tag}
                                </span>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <PhotoLightbox
        photo={selectedPhoto}
        onClose={() => setSelectedIndex(null)}
        onPrev={() =>
          setSelectedIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + PHOTO_GALLERY_ITEMS.length) %
                PHOTO_GALLERY_ITEMS.length
          )
        }
        onNext={() =>
          setSelectedIndex((prev) =>
            prev === null ? null : (prev + 1) % PHOTO_GALLERY_ITEMS.length
          )
        }
        counter={
          selectedIndex !== null
            ? `${selectedIndex + 1} / ${PHOTO_GALLERY_ITEMS.length}`
            : undefined
        }
      />
    </>
  );
}
