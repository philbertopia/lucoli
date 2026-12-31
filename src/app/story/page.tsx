import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, ExternalLink, Flame, Phone, Sparkles } from "lucide-react";
import { SITE } from "@/data/site";
import { SocialButtons } from "@/components/SocialButtons";
import { Reveal } from "@/components/Reveal";
import { PressCards } from "@/components/PressCards";
import { ZoomableFigure } from "@/components/ZoomableFigure";
import { OrnamentDivider } from "@/components/ArtisanOrnaments";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Our Story & Nobile's Custom Brick Ovens",
  description:
    "Meet Nobile Attie—nearly 40 years of custom brick-oven engineering (BrickOven.com) and old-world wood-fired pizza at Lucoli in Red Hook, NY.",
  alternates: {
    canonical: `${SITE.domain}/story`,
  },
  openGraph: {
    title: "Our Story & Nobile's Custom Brick Ovens | Lucoli — Red Hook, NY",
    description:
      "How Lucoli opened as a working showroom for Nobile Attie's custom BrickOven.com masonry ovens in Red Hook, NY.",
    url: `${SITE.domain}/story`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Story & Nobile's Custom Brick Ovens | Lucoli — Red Hook, NY",
    description:
      "How Lucoli opened as a working showroom for Nobile Attie's custom BrickOven.com masonry ovens in Red Hook, NY.",
  },
};

export default function StoryPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Our Story", path: "/story" },
        ]}
      />
      {/* Full-Bleed Dark Espresso Story Hero */}
      <section className="relative isolate overflow-hidden border-b-4 border-double border-[#9a7b3e]/60 bg-[#17120f] text-[#faf5eb]">
        <Image
          src="/images/lucoli-brick-oven-red-hook-2.jpg"
          alt="Riveted steel and brick wood-fired oven with open doors and roaring fire inside Lucoli in Red Hook, NY"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sepia-[.12] contrast-[1.05] opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#17120f] via-[#17120f]/85 to-[#17120f]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#17120f] via-transparent to-[#17120f]/55"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 md:pt-24 md:pb-16">
          <div className="hero-enter max-w-2xl space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#c8a96e]">
              Est. {SITE.foundedYear} · {SITE.address.street} · Red Hook, NY
            </p>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-[#faf5eb] sm:text-6xl lg:leading-[1.06]">
              Built Around{" "}
              <span className="italic font-normal text-[#e28569]">
                the Brick Oven.
              </span>
            </h1>
            <p className="text-base leading-relaxed text-[#dfd5c7] sm:text-lg">
              Lucoli wasn&apos;t planned as a typical pizzeria—it began as a
              working showroom for custom masonry brick ovens crafted by owner{" "}
              <strong className="font-semibold text-white">{SITE.owner}</strong>
              .
            </p>
          </div>

          <div
            className="hero-enter mt-10 grid gap-4 border border-[#c8a96e]/40 bg-[#17120f]/85 p-5 sm:grid-cols-3 sm:gap-6 sm:px-7"
            style={{ animationDelay: "160ms" }}
          >
            <div>
              <p className="font-serif text-xl font-bold text-[#c8a96e]">
                Nearly 40 Years
              </p>
              <p className="mt-0.5 text-xs italic text-[#b4a798]">
                Custom masonry &amp; thermodynamic oven design
              </p>
            </div>
            <div>
              <p className="font-serif text-xl font-bold text-[#c8a96e]">
                Est. {SITE.foundedYear} in Red Hook
              </p>
              <p className="mt-0.5 text-xs italic text-[#b4a798]">
                Opened as a living brick-oven showroom
              </p>
            </div>
            <div>
              <p className="font-serif text-xl font-bold text-[#c8a96e]">
                {SITE.ratings.google.score}★ Google · {SITE.ratings.slice.score}★
                Slice
              </p>
              <p className="mt-0.5 text-xs italic text-[#b4a798]">
                Acclaimed across the Hudson Valley
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter I: Meet Nobile Attie (Asymmetric Portrait Split) */}
      <section className="border-b border-[#cbbba0] bg-[#f4ede0] py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <figure className="group border border-[#cbbba0] bg-[#faf5eb] p-2.5 shadow-xs transition-colors duration-300 hover:border-[#9a7b3e]">
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#cbbba0]/70 bg-[#efe5d3]">
                  <Image
                    src="/images/lucoli-making-fresh-mozzarella.jpg"
                    alt="Nobile Attie stretching fresh house-made mozzarella by hand at Lucoli in Red Hook, NY"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center sepia-[.08] contrast-[1.04] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="pt-3 pb-1 text-center text-xs italic text-[#574c43]">
                  Nobile Attie stretching daily house-made mozzarella from
                  dairy-farm curds in Red Hook.
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9c3219]">
                Il Maestro · The Story
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#1e1814] sm:text-4xl">
                From Custom Ovens for Top Chefs to South Broadway
              </h2>
              <div className="mt-3 w-14 border-t border-[#9a7b3e]" />
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#3d332c]">
              <p>
                Before opening Lucoli in {SITE.foundedYear}, Nobile Attie spent
                decades building a national reputation through{" "}
                <a
                  href={SITE.links.brickOven}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#9c3219] underline underline-offset-4 hover:text-[#7d2611]"
                >
                  BrickOven.com
                </a>{" "}
                as a master designer and engineer of bespoke commercial brick
                ovens—crafting specialized ovens for acclaimed chefs including
                Bobby Flay, Jean-Georges Vongerichten, and Todd English.
              </p>
              <p>
                Unlike a traditional sit-down pizzeria, Lucoli was designed
                primarily as a <strong>working masonry oven showroom</strong>.
                Our compact South Broadway space puts the twin handcrafted ovens
                front and center—so chefs, restaurateurs, and Hudson Valley
                neighbors can see the fire, feel the heat retention, and taste
                firsthand what Nobile&apos;s custom-engineered ovens produce in
                real service.
              </p>
            </div>

            {/* Artisan Craft Ledger */}
            <dl className="border-y border-[#9a7b3e]/50 bg-[#faf5eb]/75 px-5 divide-y divide-dotted divide-[#cbbba0]">
              <div className="flex items-start gap-3.5 py-4">
                <Flame
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9c3219]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-serif text-base font-bold text-[#1e1814]">
                    Hybrid Wood &amp; Gas Fire
                  </dt>
                  <dd className="mt-0.5 text-sm italic leading-relaxed text-[#574c43]">
                    Calibrated wood-and-gas heat pushes aromatic smoke down onto
                    the blistered thin crust.
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7b3e]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-serif text-base font-bold text-[#1e1814]">
                    Daily Hand-Pressed Mozzarella
                  </dt>
                  <dd className="mt-0.5 text-sm italic leading-relaxed text-[#574c43]">
                    Fresh dairy-farm curds salted and blended with basil or
                    rosemary every morning.
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#3d4f2f]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-serif text-base font-bold text-[#1e1814]">
                    1.5-Hour Brick-Oven Sauce
                  </dt>
                  <dd className="mt-0.5 text-sm italic leading-relaxed text-[#574c43]">
                    Never from a can—fresh tomatoes slow-roasted in the brick
                    oven and blended with extra-virgin olive oil.
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Chapter II: Dark Espresso BrickOven.com Showcase */}
      <section className="relative isolate overflow-hidden border-b border-[#cbbba0] bg-[#211a15] py-16 sm:py-20 text-[#faf5eb]">
        <div
          aria-hidden="true"
          className="ember-glow pointer-events-none absolute -top-24 right-1/4 -z-10 h-80 w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(226,133,105,0.18)_0%,rgba(156,50,25,0.07)_45%,transparent_75%)] blur-2xl"
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center border-b border-[#4a3f37] pb-6">
              <OrnamentDivider variant="dark" className="mb-2" />
              <p className="inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c8a96e]">
                <Flame
                  className="flame-sway h-3.5 w-3.5 text-[#e28569]"
                  aria-hidden="true"
                />
                <span>Il Forno · Nobile&apos;s Brick Ovens</span>
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold sm:text-4xl">
                Nearly 40 Years of Masonry &amp; Thermodynamic Craft
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal delay={0}>
              <ZoomableFigure
                src="/images/lucoli-fresh-pesto.jpg"
                alt="Wood-fired sausage and fresh pesto pizza in front of Lucoli's custom BrickOven.com steel oven door"
                title="Custom BrickOven.com Showroom Oven"
                captionText="A fresh pesto pie in front of Lucoli's custom BrickOven.com oven."
                caption={
                  <>
                    A fresh pesto pie in front of Lucoli&apos;s custom{" "}
                    <span className="text-[#c8a96e]">BrickOven.com</span> oven.
                  </>
                }
              />
            </Reveal>

            <Reveal delay={90}>
              <ZoomableFigure
                src="/images/lucoli-brick-oven-red-hook.jpg"
                alt="Two wood-fired thin-crust pizzas baking beside live flames inside Lucoli's brick oven"
                title="Live Wood Fire on Masonry Stone"
                captionText="Live wood fire baking two pies directly on the masonry deck."
                caption="Live wood fire baking two pies directly on the masonry deck."
              />
            </Reveal>
          </div>

          <div className="grid gap-5 md:grid-cols-3 text-sm leading-relaxed text-[#d6cbbd]">
            <div className="border border-[#9a7b3e]/40 bg-[#17120f] p-6">
              <h3 className="font-serif text-lg font-bold text-[#c8a96e]">
                Ancient Masonry + Thermodynamics
              </h3>
              <p className="mt-2">
                Nobile&apos;s builds fuse traditional brick-and-stone masonry
                with patented thermodynamic airflow manipulation—locking in
                intense deck heat while guiding flame and smoke evenly across
                the chamber.
              </p>
            </div>

            <div className="border border-[#9a7b3e]/40 bg-[#17120f] p-6">
              <h3 className="font-serif text-lg font-bold text-[#c8a96e]">
                Wood-Fired, Hybrid &amp; Rotary
              </h3>
              <p className="mt-2">
                From classic wood-fired and hybrid wood-and-gas ovens (like the
                ones inside Lucoli) to custom revolving/rotary pizza ovens,
                every oven is engineered for its kitchen.
              </p>
            </div>

            <div className="border border-[#9a7b3e]/40 bg-[#17120f] p-6">
              <h3 className="font-serif text-lg font-bold text-[#c8a96e]">
                Chefs &amp; Bakeries Worldwide
              </h3>
              <p className="mt-2">
                Beyond Red Hook, Nobile&apos;s custom brick ovens are used by
                restaurateurs, pizzerias, and artisan bakeries across the United
                States, Europe, Asia, and the Middle East.
              </p>
            </div>
          </div>

          {/* Ordering & Showroom Callout */}
          <div className="border-2 border-double border-[#9a7b3e]/55 bg-[#17120f] p-6 sm:p-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#c8a96e]">
                Custom Commissions · Commercial &amp; Residential
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#faf5eb]">
                Interested in Ordering a Custom Brick Oven?
              </h3>
              <p className="text-sm leading-relaxed text-[#d6cbbd]">
                Whether you&apos;re outfitting a restaurant, artisan bakery, or
                dedicated outdoor kitchen, Nobile builds custom wood-fired,
                hybrid wood-and-gas, and rotary ovens tailored to your space.
                Visit our Red Hook showroom Thu–Sun (3–8 PM) to see the ovens
                in action, or explore specs and custom orders at BrickOven.com.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE.links.brickOven}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-terracotta inline-flex items-center gap-2 border border-[#7d2611] bg-[#9c3219] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#faf5eb] hover:bg-[#7d2611]"
              >
                <span>Order via BrickOven.com</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter III: In the Press & Next Actions */}
      <section className="bg-[#efe5d3] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <OrnamentDivider className="mb-2" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9c3219]">
                In the Press
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#1e1814] sm:text-4xl">
                Featured Across the Hudson Valley
              </h2>
            </div>
          </Reveal>

          <PressCards />

          <div className="flex flex-col gap-4 border-t border-[#cbbba0] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 border border-[#7d2611] bg-[#9c3219] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#faf5eb] hover:bg-[#7d2611] transition-colors"
              >
                <span>See What&apos;s Baking Today</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE.phone.href}
                className="inline-flex items-center gap-2 border border-[#9a7b3e] bg-[#faf5eb] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#1e1814] hover:bg-white transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#9c3219]" aria-hidden="true" />
                <span>Call {SITE.phone.display}</span>
              </a>
            </div>
            <SocialButtons variant="light" showHandle />
          </div>
        </div>
      </section>
    </>
  );
}
