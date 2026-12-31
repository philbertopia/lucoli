import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MapPin,
  Leaf,
  Star,
  ArrowRight,
  ExternalLink,
  Flame,
  Sparkles,
  UtensilsCrossed,
  Gift,
} from "lucide-react";
import { SITE } from "@/data/site";
import { MENU_ITEMS } from "@/data/menu";
import { LiveHoursBadge } from "@/components/LiveHoursBadge";
import { HeroCarousel } from "@/components/HeroCarousel";
import { SocialButtons } from "@/components/SocialButtons";
import { PickupMapCard } from "@/components/PickupMapCard";
import { Reveal } from "@/components/Reveal";
import { PressCards } from "@/components/PressCards";
import { PraiseStrip } from "@/components/PraiseStrip";
import { OrderingComparison } from "@/components/OrderingComparison";
import {
  HeritageStamp,
  OrnamentDivider,
} from "@/components/ArtisanOrnaments";
import {
  CardImageCarousel,
  type CardSlide,
} from "@/components/CardImageCarousel";

const SAUCE_SLIDES: CardSlide[] = [
  {
    src: "/images/lucoli-sauce-3.jpg",
    alt: "Fresh halved ripe tomatoes packed into a roasting pan for Lucoli's brick oven",
    label: "Fresh Halved Tomatoes",
  },
  {
    src: "/images/lucoli-sauce-2.jpg",
    alt: "Blistered, slow-roasted tomatoes and roasted garlic caramelized in Lucoli's brick oven",
    label: "Brick-Oven Roasted",
  },
  {
    src: "/images/lucoli-sauce.jpg",
    alt: "Slow-roasted tomatoes layered with red onions, shallots, and peppers before blending with basil and EVOO",
    label: "Roasted with Aromatics",
  },
];

export default function HomePage() {
  const featuredItems = MENU_ITEMS.filter((item) => item.featured);

  return (
    <>
      {/* Full-Bleed Old-World Hero Section */}
      <section className="relative isolate overflow-hidden border-b-4 border-double border-[#9a7b3e]/60 bg-[#17120f] text-[#faf5eb]">
        <HeroCarousel />

        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-14 pb-12 sm:px-6 md:pt-24 md:pb-16">
          <div className="max-w-2xl space-y-6">
            <LiveHoursBadge />

            <div className="hero-enter space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#c8a96e]">
                Est. {SITE.foundedYear} · {SITE.address.street} · Red Hook, NY
              </p>

              <h1 className="font-serif text-4xl font-bold tracking-tight text-[#faf5eb] sm:text-6xl lg:leading-[1.06]">
                Old-World Brick Oven Pizza,{" "}
                <span className="italic font-normal text-[#e28569]">
                  Fired on Handcrafted Stone.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#dfd5c7] sm:text-lg">
                Paper-thin crusts, daily hand-pressed mozzarella, slow-roasted
                tomato sauce, and signature folded &ldquo;Lucolis&rdquo;—baked
                inside owner{" "}
                <strong className="font-semibold text-white">
                  {SITE.owner}&apos;s
                </strong>{" "}
                custom masonry brick ovens.
              </p>
            </div>

            <div
              className="hero-enter flex flex-wrap items-center gap-3.5 pt-2"
              style={{ animationDelay: "120ms" }}
            >
              <a
                href={SITE.phone.href}
                className="btn-terracotta inline-flex items-center gap-2.5 border border-[#7d2611] bg-[#9c3219] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#faf5eb] shadow-md hover:bg-[#7d2611]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call for Pickup · {SITE.phone.display}</span>
              </a>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 border border-[#c8a96e]/60 bg-[#17120f]/75 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#faf5eb] hover:bg-[#c8a96e]/15 transition-colors"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE.links.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#dfd5c7] hover:text-[#c8a96e] transition-colors"
              >
                <MapPin className="h-4 w-4 text-[#c8a96e]" aria-hidden="true" />
                <span>Directions</span>
              </a>
            </div>
            <p
              className="hero-enter text-xs italic text-[#d6cbbd]"
              style={{ animationDelay: "180ms" }}
            >
              Takeout pickup by phone only (lowest direct prices) · Local
              delivery via Slice
            </p>
          </div>

          {/* Brass-Ruled Heritage Ledger */}
          <div
            className="hero-enter mt-12 grid grid-cols-2 gap-4 border border-[#c8a96e]/40 bg-[#17120f]/85 p-5 sm:grid-cols-4 sm:gap-6 sm:px-7"
            style={{ animationDelay: "220ms" }}
          >
            <div>
              <div className="flex items-center gap-1.5 text-sm font-bold text-[#faf5eb]">
                <Star
                  className="h-4 w-4 fill-[#c8a96e] text-[#c8a96e]"
                  aria-hidden="true"
                />
                <span>{SITE.ratings.google.score} / 5 Google</span>
              </div>
              <p className="mt-1 text-xs italic text-[#b4a798]">
                {SITE.ratings.google.count} local reviews
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-bold text-[#faf5eb]">
                <Star
                  className="h-4 w-4 fill-[#c8a96e] text-[#c8a96e]"
                  aria-hidden="true"
                />
                <span>{SITE.ratings.slice.score} / 5 Slice</span>
              </div>
              <p className="mt-1 text-xs italic text-[#b4a798]">
                {SITE.ratings.slice.count} verified orders
              </p>
            </div>
            <div>
              <div className="text-sm font-bold text-[#faf5eb]">
                Daily Fresh Mozzarella
              </div>
              <p className="mt-1 text-xs italic text-[#b4a798]">
                Hand-pressed every morning
              </p>
            </div>
            <div>
              <div className="text-sm font-bold text-[#faf5eb]">
                8–10 Min from Bard
              </div>
              <p className="mt-1 text-xs italic text-[#b4a798]">
                Direct pickup saves ~$3/pie
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two Ways to Order — Prominent Right Below Hero */}
      <section className="border-b border-[#cbbba0] bg-[#f4ede0] py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
          <Reveal>
            <div className="flex flex-col gap-2 text-center max-w-2xl mx-auto">
              <OrnamentDivider className="mb-1" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9c3219]">
                How to Order
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#1e1814] sm:text-3xl">
                Pickup by Phone or Delivery on Slice
              </h2>
              <p className="text-sm italic text-[#574c43]">
                First come, first served while each day&apos;s fresh dough
                lasts.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <OrderingComparison variant="light" />
          </Reveal>
        </div>
      </section>

      {/* La Tradizione — Editorial Magazine Spread */}
      <section className="border-b border-[#cbbba0] bg-[#efe5d3] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <OrnamentDivider className="mb-2" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9c3219]">
                La Tradizione
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#1e1814] sm:text-4xl">
                Crafted the Old-World Way
              </h2>
              <p className="mt-2 text-sm italic text-[#574c43] sm:text-base">
                Forty years of masonry craft, daily hand-pressed mozzarella, and
                wood-fired flavor.
              </p>
            </div>
          </Reveal>

          {/* Row 1: Lead Featurette (I. Il Forno) */}
          <Reveal delay={80}>
            <article className="group border border-[#cbbba0] bg-[#faf5eb] p-2 shadow-2xs transition-colors duration-300 hover:border-[#9a7b3e]">
              <div className="grid items-center gap-6 border border-[#9a7b3e]/35 p-4 sm:p-6 lg:grid-cols-12 lg:gap-8">
                <figure className="lg:col-span-7">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#cbbba0] bg-[#efe5d3]">
                    <Image
                      src="/images/lucoli-brick-oven-red-hook.jpg"
                      alt="Two wood-fired pizzas baking beside live flames inside Nobile Attie's custom brick oven at Lucoli in Red Hook, NY"
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover sepia-[.1] contrast-[1.04] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.03]"
                    />
                    <HeritageStamp className="absolute right-3 bottom-3 z-20" />
                  </div>
                <figcaption className="mt-2.5 text-center text-xs italic text-[#574c43]">
                  Live fire inside Nobile Attie&apos;s custom brick oven · 7476
                  S Broadway, Red Hook.
                </figcaption>
              </figure>

              <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9a7b3e]">
                    <Flame className="h-3.5 w-3.5 text-[#9c3219]" aria-hidden="true" />
                    <span>Il Forno · Est. {SITE.foundedYear}</span>
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-[#1e1814] sm:text-3xl">
                    Owner-Built Brick Ovens
                  </h3>
                  <div className="my-3.5 w-14 border-t border-[#9a7b3e]" />
                  <p className="text-sm leading-relaxed text-[#574c43] sm:text-base">
                    Lucoli began as a working showroom for owner{" "}
                    <strong className="font-semibold text-[#1e1814]">
                      {SITE.owner}&apos;s
                    </strong>{" "}
                    custom masonry ovens—engineered to push wood smoke down onto
                    an ultra-thin, crisp crust.
                  </p>
                </div>

                <blockquote className="border-l-2 border-[#9c3219] bg-[#efe5d3]/80 px-4 py-3 text-xs italic leading-relaxed text-[#4a3f37]">
                  Nearly 40 years of ancient masonry &amp; patented
                  thermodynamic airflow—crafting wood-fired and rotary ovens for
                  chefs worldwide via{" "}
                  <strong className="font-semibold not-italic text-[#1e1814]">
                    BrickOven.com
                  </strong>
                  .
                </blockquote>

                <div className="flex flex-wrap items-center gap-5 border-t border-dotted border-[#cbbba0] pt-4 text-xs font-semibold uppercase tracking-[0.15em]">
                  <Link
                    href="/story"
                    className="inline-flex items-center gap-1.5 text-[#9c3219] hover:text-[#7d2611]"
                  >
                    <span>About the Ovens</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={SITE.links.brickOven}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#574c43] hover:text-[#1e1814]"
                  >
                    <span>Visit BrickOven.com</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>

          </Reveal>

          {/* Row 2: Three-Column Companion Spread */}
          <div className="grid gap-6 md:grid-cols-3">
            <Reveal delay={0} className="h-full">
              <article className="group h-full border border-[#cbbba0] bg-[#faf5eb] p-2 shadow-2xs hover:border-[#9a7b3e] transition-colors duration-300">
                <div className="flex h-full flex-col justify-between border border-[#9a7b3e]/35 p-4 sm:p-5">
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#cbbba0] bg-[#efe5d3]">
                      <Image
                        src="/images/lucoli-making-fresh-mozzarella.jpg"
                        alt="Nobile Attie stretching fresh daily house-made mozzarella by hand at Lucoli in Red Hook, NY"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-[50%_55%] sepia-[.1] contrast-[1.04] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9a7b3e]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mozzarella Fresca</span>
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-[#1e1814]">
                    Daily Fresh Mozzarella
                  </h3>
                  <div className="my-3 w-12 border-t border-[#9a7b3e]" />
                  <p className="text-sm leading-relaxed text-[#574c43]">
                    Crafted fresh every morning from dairy-farm curds salted and
                    blended with herbs like basil or rosemary—paired with
                    slow-roasted tomato sauce and extra-virgin olive oil.
                  </p>
                </div>
                <div className="mt-5 border-t border-dotted border-[#cbbba0] pt-4 text-xs font-semibold uppercase tracking-[0.15em]">
                  <Link
                    href="/menu"
                    className="inline-flex items-center gap-1.5 text-[#9c3219] hover:text-[#7d2611]"
                  >
                    <span>See Fresh Pies</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
            </Reveal>

            <Reveal delay={90} className="h-full">
              <article className="h-full border border-[#cbbba0] bg-[#faf5eb] p-2 shadow-2xs hover:border-[#9a7b3e] transition-colors duration-300">
                <div className="flex h-full flex-col justify-between border border-[#9a7b3e]/35 p-4 sm:p-5">
                  <div>
                    <CardImageCarousel slides={SAUCE_SLIDES} />
                    <p className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9c3219]">
                      <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Salsa di Pomodoro</span>
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-bold text-[#1e1814]">
                      Slow-Roasted Tomato Sauce
                    </h3>
                    <div className="my-3 w-12 border-t border-[#9a7b3e]" />
                    <p className="text-sm leading-relaxed text-[#574c43]">
                      Never from a can—fresh tomatoes, garlic, onions, and peppers
                      are slow-roasted inside our brick oven for 1 to 1.5 hours,
                      then blended fresh with basil and extra-virgin olive oil.
                    </p>
                  </div>
                  <div className="mt-5 border-t border-dotted border-[#cbbba0] pt-4 text-xs font-semibold uppercase tracking-[0.15em]">
                    <Link
                      href="/menu"
                      className="inline-flex items-center gap-1.5 text-[#9c3219] hover:text-[#7d2611]"
                    >
                      <span>Explore Signature Pies</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={180} className="h-full">
              <article className="group h-full border border-[#cbbba0] bg-[#faf5eb] p-2 shadow-2xs hover:border-[#9a7b3e] transition-colors duration-300">
                <div className="flex h-full flex-col justify-between border border-[#9a7b3e]/35 p-4 sm:p-5">
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#cbbba0] bg-[#efe5d3]">
                      <Image
                        src="/images/lucoli-vegan-cavolo-tahini-pizza.jpg"
                        alt="Vegan Cavolo wood-fired pizza with roasted red cabbage, artichokes, and Mediterranean tahini sauce at Lucoli"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover sepia-[.1] contrast-[1.04] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3d4f2f]">
                    <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Cucina Vegana</span>
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-[#1e1814]">
                    Dedicated Vegan Favorites
                  </h3>
                  <div className="my-3 w-12 border-t border-[#9a7b3e]" />
                  <p className="text-sm leading-relaxed text-[#574c43]">
                    Our vegan folded Lucolis—Cavolo, Verdura, and
                    Mulaniana—pair roasted vegetables with rich Mediterranean
                    tahini sauce instead of imitation cheese.
                  </p>
                </div>
                <div className="mt-5 border-t border-dotted border-[#cbbba0] pt-4 text-xs font-semibold uppercase tracking-[0.15em]">
                  <Link
                    href="/menu"
                    className="inline-flex items-center gap-1.5 text-[#3d4f2f] hover:text-[#1e1814]"
                  >
                    <span>Explore Vegan Lucolis</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#cbbba0] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9c3219]">
                <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dal Forno a Legna</span>
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#1e1814] sm:text-4xl">
                Signature Pies &amp; Folded Lucolis
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#9c3219] hover:text-[#7d2611]"
            >
              <span>See full trattoria menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredItems.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 75} className="h-full">
                <article className="group relative flex h-full flex-col justify-between border border-[#cbbba0] bg-[#faf5eb] p-2.5 shadow-2xs transition-colors duration-300 hover:border-[#9a7b3e]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1 left-1 h-2.5 w-2.5 border-t border-l border-[#9a7b3e] opacity-35 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1 bottom-1 h-2.5 w-2.5 border-r border-b border-[#9a7b3e] opacity-35 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div>
                    {item.image && (
                      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#cbbba0]/70 bg-[#efe5d3]">
                        <Image
                          src={item.image}
                          alt={item.imageAlt ?? item.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover sepia-[.1] contrast-[1.04] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                  <div className="px-2.5 pt-4 pb-2">
                    <div className="flex items-baseline justify-between gap-2 border-b border-dotted border-[#cbbba0] pb-1.5">
                      <h3 className="font-serif text-lg font-bold text-[#1e1814]">
                        {item.name}
                      </h3>
                      <span className="font-serif text-sm font-bold text-[#9c3219]">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm italic leading-relaxed text-[#574c43]">
                      {item.description}
                    </p>
                    {item.dietary?.includes("Vegan") && (
                      <span className="mt-3 inline-flex w-fit items-center gap-1 border border-[#3d4f2f]/40 bg-[#e7efe1] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#3d4f2f]">
                        <Leaf className="h-3 w-3" aria-hidden="true" />
                        Vegan
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
            ))}
          </div>

          {/* Vintage-Framed Gallery */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Reveal delay={0} className="h-full">
              <figure className="group h-full border border-[#cbbba0] bg-[#faf5eb] p-3 ring-1 ring-inset ring-[#9a7b3e]/20 motion-safe:transition-[border-color,box-shadow,transform] motion-safe:duration-300 hover:border-[#9a7b3e] hover:shadow-md motion-safe:hover:-translate-y-0.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#cbbba0]/70">
                  <Image
                    src="/images/lucoli-artisan-herb-ricotta-pie.jpg"
                    alt="Artisanal wood-fired thin-crust pizza with fresh ricotta, tomato sauce, and herb drizzle at Lucoli Red Hook"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover sepia-[.1] contrast-[1.04] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="pt-3 text-center">
                  <p className="font-serif text-base font-bold text-[#1e1814]">
                    Blistered Thin-Crust Craft
                  </p>
                  <p className="mt-1 text-xs italic text-[#574c43]">
                    Crisp, light dough baked at high heat with fresh ricotta and
                    bright herb finishes.
                  </p>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={90} className="h-full">
              <figure className="group h-full border border-[#cbbba0] bg-[#faf5eb] p-3 ring-1 ring-inset ring-[#9a7b3e]/20 motion-safe:transition-[border-color,box-shadow,transform] motion-safe:duration-300 hover:border-[#9a7b3e] hover:shadow-md motion-safe:hover:-translate-y-0.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#cbbba0]/70">
                  <Image
                    src="/images/lucoli-vegan-cavolo-tahini-pizza.jpg"
                    alt="Vegan Cavolo wood-fired pizza topped with roasted red cabbage, artichokes, and tahini sauce at Lucoli"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover sepia-[.1] contrast-[1.04] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="pt-3 text-center">
                  <p className="font-serif text-base font-bold text-[#1e1814]">
                    Vegan Cavolo &amp; Tahini Pies
                  </p>
                  <p className="mt-1 text-xs italic text-[#574c43]">
                    Roasted red cabbage, artichokes, and rich Mediterranean tahini
                    sauce—100% plant-based.
                  </p>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={180} className="h-full">
              <figure className="group h-full border border-[#cbbba0] bg-[#faf5eb] p-3 ring-1 ring-inset ring-[#9a7b3e]/20 motion-safe:transition-[border-color,box-shadow,transform] motion-safe:duration-300 hover:border-[#9a7b3e] hover:shadow-md motion-safe:hover:-translate-y-0.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#cbbba0]/70">
                  <Image
                    src="/images/lucoli-pepperoni-brick-oven-pizza.jpg"
                    alt="Wood-fired pepperoni pizza with fresh mozzarella and slow-roasted tomato sauce at Lucoli Red Hook"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover sepia-[.1] contrast-[1.04] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="pt-3 text-center">
                  <p className="font-serif text-base font-bold text-[#1e1814]">
                    Classic Wood-Fired Favorites
                  </p>
                  <p className="mt-1 text-xs italic text-[#574c43]">
                    From crisp pepperoni pies to our signature folded Lucolis.
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Gift Cards Featurette */}
          <Reveal>
            <div className="mt-12 border-4 border-double border-[#9a7b3e]/60 bg-[#efe5d3] p-6 sm:p-8">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <div className="border border-[#cbbba0] bg-[#faf5eb] p-2 shadow-2xs">
                  <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#cbbba0]/70">
                    <Image
                      src="/images/lucoli-gift-cards.png"
                      alt="Lucoli Brick Oven gift cards in front of the wood-fired oven in Red Hook, NY"
                      fill
                      sizes="(max-width: 768px) 100vw, 30vw"
                      className="object-cover object-center sepia-[.08] contrast-[1.04]"
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-8 space-y-4">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9c3219]">
                  <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Buoni Regalo · Gift a Taste of the Brick Oven</span>
                </p>
                <h3 className="font-serif text-2xl font-bold text-[#1e1814] sm:text-3xl">
                  Lucoli Gift Cards Available
                </h3>
                <div className="w-12 border-t border-[#9a7b3e]" />
                <p className="text-sm leading-relaxed text-[#574c43] sm:text-base">
                  Share wood-fired thin-crust pies, daily fresh mozzarella, and
                  vegan folded Lucolis with friends, family, or Bard College
                  students. Pick up a physical Lucoli gift card in-shop Thursday
                  through Sunday or call ahead to reserve one.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={SITE.phone.href}
                    className="btn-terracotta inline-flex items-center gap-2 border border-[#7d2611] bg-[#9c3219] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#faf5eb] hover:bg-[#7d2611]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call for Gift Cards · {SITE.phone.display}</span>
                  </a>
                  <a
                    href={SITE.links.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#9a7b3e] bg-[#faf5eb] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#1e1814] hover:bg-white transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#9c3219]" aria-hidden="true" />
                    <span>Pick Up at {SITE.address.street}</span>
                  </a>
                </div>
              </div>
            </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Word Around Red Hook & Bard */}
      <PraiseStrip />

      {/* Press, Social & Location CTA */}
      <section className="relative isolate overflow-hidden border-t border-[#cbbba0] bg-[#211a15] py-16 text-[#faf5eb]">
        <div
          aria-hidden="true"
          className="ember-glow pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(226,133,105,0.16)_0%,rgba(156,50,25,0.06)_45%,transparent_75%)] blur-2xl"
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c8a96e]">
                In the Press · Hudson Valley One &amp; Chronogram
              </p>
              <h2 className="font-serif text-3xl font-bold sm:text-4xl">
                Order Direct for Pickup in Red Hook
              </h2>
              <p className="text-sm leading-relaxed text-[#d6cbbd] sm:text-base">
                As profiled in{" "}
                <a
                  href={SITE.links.hudsonValleyOne}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#c8a96e] underline underline-offset-4 hover:text-white"
                >
                  Hudson Valley One
                </a>
                , Nobile&apos;s South Broadway shop pairs custom brick-oven
                craft with daily herb-salted mozzarella. Call for takeout pickup
                at{" "}
                <strong className="font-semibold text-white">
                  {SITE.address.full}
                </strong>
                , or use Slice when you need local delivery.
              </p>
            </div>

            <div className="lg:col-span-5 border-4 border-double border-[#9a7b3e]/50 bg-[#17120f] p-6 space-y-3">
              <h3 className="font-serif text-xl font-bold text-[#c8a96e]">
                Hours &amp; Pickup Ledger
              </h3>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-4 border-b border-dotted border-[#4a3f37] pb-2">
                  <dt className="text-[#9d8f80]">Address</dt>
                  <dd className="text-right font-medium text-[#faf5eb]">
                    {SITE.address.full}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-dotted border-[#4a3f37] pb-2">
                  <dt className="text-[#9d8f80]">Hours</dt>
                  <dd className="text-right font-medium text-[#faf5eb]">
                    {SITE.hours.summary}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#9d8f80]">Closed</dt>
                  <dd className="text-right italic text-[#b4a798]">
                    Monday – Wednesday
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Full-Width 3D Map & Interactive Google Map Showcase */}
          <PickupMapCard />

          {/* Follow the Oven Strip */}
          <div className="flex flex-col gap-4 border-t border-[#4a3f37] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c8a96e]">
                Follow the Oven · @lucoli.brickoven
              </p>
              <p className="mt-1 text-xs italic text-[#b4a798]">
                Daily pie specials, brick-oven shots, and neighborhood updates.
              </p>
            </div>
            <SocialButtons variant="dark" />
          </div>

          {/* Dedicated Press Features (Below Social Links) */}
          <div className="border-t border-[#4a3f37] pt-8 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c8a96e]">
              As Featured In Local Press
            </p>
            <PressCards />
          </div>
        </div>
      </section>
    </>
  );
}
