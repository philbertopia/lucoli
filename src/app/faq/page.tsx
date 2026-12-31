import type { Metadata } from "next";
import Image from "next/image";
import { ChevronDown, Clock, MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site";
import { FAQ_ITEMS, type FaqCategory } from "@/data/faq";
import { FaqJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { PickupMapCard } from "@/components/PickupMapCard";
import { OrnamentDivider } from "@/components/ArtisanOrnaments";

export const metadata: Metadata = {
  title: "FAQ, Hours & Pickup",
  description:
    "Hours (Thu–Sun 3–8 PM), takeout-only pickup at 7476 S Broadway in Red Hook, NY, parking behind Misto Eats, vegan tahini pizzas, gluten-free inquiries, and directions from Bard College.",
  alternates: {
    canonical: `${SITE.domain}/faq`,
  },
  openGraph: {
    title: "FAQ, Hours & Pickup | Lucoli — Red Hook, NY",
    description:
      "Hours, phone pickup vs. Slice delivery, daily dough policy, courtyard parking off US Route 9, and vegan options in Red Hook, NY.",
    url: `${SITE.domain}/faq`,
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ, Hours & Pickup | Lucoli — Red Hook, NY",
    description:
      "Hours, phone pickup vs. Slice delivery, daily dough policy, courtyard parking off US Route 9, and vegan options in Red Hook, NY.",
  },
};

const FAQ_GROUPS: { id: FaqCategory; eyebrow: string; title: string }[] = [
  {
    id: "ordering",
    eyebrow: "— ✦ Orari & Ritiro ✦ —",
    title: "Ordering, Hours & Parking",
  },
  {
    id: "food",
    eyebrow: "— ✦ La Cucina & Zona ✦ —",
    title: "Food, Dietary & Local Directions",
  },
];

export default function FaqPage() {
  return (
    <>
      <FaqJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "FAQ & Pickup", path: "/faq" },
        ]}
      />

      {/* Compact Full-Bleed Dark Espresso Banner */}
      <section className="relative isolate overflow-hidden border-b-4 border-double border-[#9a7b3e]/60 bg-[#17120f] text-[#faf5eb]">
        <Image
          src="/images/lucoli-brick-oven-red-hook.jpg"
          alt="Wood-fired pizzas baking beside live flames inside Nobile Attie's brick oven at Lucoli"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sepia-[.12] contrast-[1.06] opacity-65"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#17120f] via-[#17120f]/85 to-[#17120f]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#17120f] via-transparent to-[#17120f]/55"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 pt-12 pb-10 sm:px-6 md:pt-16 md:pb-12">
          <div className="hero-enter max-w-2xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#c8a96e]">
              Hours, Pickup &amp; Ordering Guide
            </p>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-[#faf5eb] sm:text-5xl">
              Frequently Asked{" "}
              <span className="italic font-normal text-[#e28569]">
                Questions
              </span>
            </h1>
            <p className="text-base italic leading-relaxed text-[#dfd5c7]">
              Everything you need to know before ordering wood-fired pizza for
              pickup or delivery in Red Hook, NY.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 space-y-12">
        {/* 3-Card Pickup at a Glance Strip */}
        <section aria-label="Pickup at a glance" className="grid gap-4 md:grid-cols-3">
          <Reveal delay={0} className="h-full">
            <div className="flex h-full flex-col justify-between border border-[#cbbba0] bg-[#faf5eb] p-5 shadow-2xs">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9c3219]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hours</span>
                </p>
                <h2 className="mt-2 font-serif text-xl font-bold text-[#1e1814]">
                  {SITE.hours.summary}
                </h2>
              </div>
              <p className="mt-2 text-xs italic leading-relaxed text-[#574c43]">
                Closed Mon–Wed for fresh mozzarella, dough, and slow-roasted
                sauce prep.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80} className="h-full">
            <div className="flex h-full flex-col justify-between border border-[#cbbba0] bg-[#faf5eb] p-5 shadow-2xs">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9c3219]">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>How to Order · First Come, First Served</span>
                </p>
                <h2 className="mt-2 font-serif text-xl font-bold text-[#1e1814]">
                  Pickup vs. Delivery
                </h2>
              </div>
              <p className="mt-2 text-xs italic leading-relaxed text-[#574c43]">
                Call{" "}
                <a
                  href={SITE.phone.href}
                  className="font-semibold not-italic text-[#9c3219] underline underline-offset-2"
                >
                  {SITE.phone.display}
                </a>{" "}
                for takeout pickup (lowest direct prices; no delivery by phone),
                or order delivery on{" "}
                <a
                  href={SITE.links.slice}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold not-italic text-[#9c3219] underline underline-offset-2"
                >
                  Slice
                </a>
                . Limited daily dough—first come, first served.
              </p>
            </div>
          </Reveal>

          <Reveal delay={160} className="h-full">
            <div className="flex h-full flex-col justify-between border border-[#cbbba0] bg-[#faf5eb] p-5 shadow-2xs">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9c3219]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Finding Us</span>
                </p>
                <h2 className="mt-2 font-serif text-xl font-bold text-[#1e1814]">
                  7476 S Broadway
                </h2>
              </div>
              <p className="mt-2 text-xs italic leading-relaxed text-[#574c43]">
                Turn off US Route 9 right past Misto Eats into the courtyard
                parking lot.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Framed Parchment FAQ Ledger */}
        <Reveal>
          <section
            aria-labelledby="faq-list-heading"
            className="border-4 border-double border-[#9a7b3e]/55 bg-[#faf5eb] p-6 sm:p-10 shadow-xs space-y-10"
          >
            <h2 id="faq-list-heading" className="sr-only">
              Common Questions
            </h2>

            {FAQ_GROUPS.map((group) => {
              const items = FAQ_ITEMS.filter(
                (item) => item.category === group.id
              );
              return (
                <div key={group.id} className="space-y-4">
                  <div className="border-b border-[#cbbba0] pb-3">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9c3219]">
                      {group.eyebrow}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#1e1814]">
                      {group.title}
                    </h3>
                  </div>

                  <div className="divide-y divide-dotted divide-[#cbbba0]">
                    {items.map((item) => (
                      <details
                        key={item.id}
                        open={item.id === "hours"}
                        className="group py-1"
                      >
                        <summary className="flex cursor-pointer items-center justify-between gap-4 py-3.5 text-left font-serif text-lg font-bold text-[#1e1814] hover:text-[#9c3219] transition-colors">
                          <span>{item.question}</span>
                          <ChevronDown
                            className="h-5 w-5 shrink-0 text-[#9a7b3e] transition-transform duration-300 group-open:rotate-180 group-open:text-[#9c3219]"
                            aria-hidden="true"
                          />
                        </summary>
                        <div className="pb-4 pr-6 text-sm leading-relaxed text-[#4a3f37]">
                          {item.answer}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              );
            })}
          </section>
        </Reveal>
      </div>

      {/* Unified Dark Espresso Contact & Map Section */}
      <section
        aria-labelledby="faq-map-heading"
        className="border-t border-[#cbbba0] bg-[#211a15] py-14 sm:py-16 text-[#faf5eb]"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
          <Reveal>
            <div className="flex flex-col gap-4 border-b border-[#4a3f37] pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl space-y-1.5">
                <OrnamentDivider variant="dark" className="mb-2 !justify-start" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c8a96e]">
                  Arriving in Red Hook
                </p>
                <h2
                  id="faq-map-heading"
                  className="font-serif text-3xl font-bold text-[#faf5eb] sm:text-4xl"
                >
                  Still Have a Question?
                </h2>
                <p className="text-sm italic leading-relaxed text-[#d6cbbd]">
                  Call us Thursday–Sunday, 3:00 PM – 8:00 PM at{" "}
                  {SITE.phone.display}, or explore the map below to find our
                  courtyard entrance off US Route 9.
                </p>
              </div>
              <a
                href={SITE.phone.href}
                className="btn-terracotta inline-flex w-fit shrink-0 items-center gap-2 border border-[#7d2611] bg-[#9c3219] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#faf5eb] hover:bg-[#7d2611]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call for Pickup · {SITE.phone.display}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <PickupMapCard />
          </Reveal>
        </div>
      </section>
    </>
  );
}
