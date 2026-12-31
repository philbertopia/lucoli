import type { Metadata } from "next";
import Image from "next/image";
import { Phone, ExternalLink, Info, FileDown, Sparkles } from "lucide-react";
import { SITE } from "@/data/site";
import { PIZZA_TOPPINGS } from "@/data/menu";
import { MenuBrowser } from "@/components/MenuBrowser";
import { OrderingComparison } from "@/components/OrderingComparison";
import { LucoliAnatomy } from "@/components/LucoliAnatomy";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Menu & Vegan Brick Oven Pizzas",
  description:
    "Browse Lucoli's full wood-fired menu in Red Hook, NY: folded Lucolis (Peppino, Zulcoli, Luganega, Agniello, Capricciosa, Puttanesca, Caprina, Giuliermo, Melanzana), 18-inch pies, vegan tahini pizzas, and custom toppings.",
  alternates: {
    canonical: `${SITE.domain}/menu`,
  },
  openGraph: {
    title: "Menu & Vegan Brick Oven Pizzas | Lucoli — Red Hook, NY",
    description:
      "Signature folded Lucolis, 18-inch wood-fired pies, daily fresh mozzarella, and dedicated vegan tahini pizzas in Red Hook, NY.",
    url: `${SITE.domain}/menu`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Menu & Vegan Brick Oven Pizzas | Lucoli — Red Hook, NY",
    description:
      "Signature folded Lucolis, 18-inch wood-fired pies, daily fresh mozzarella, and dedicated vegan tahini pizzas in Red Hook, NY.",
  },
};

export default function MenuPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Menu", path: "/menu" },
        ]}
      />
      {/* Compact Full-Bleed Dark Espresso Menu Banner */}
      <section className="relative isolate overflow-hidden border-b-4 border-double border-[#9a7b3e]/60 bg-[#17120f] text-[#faf5eb]">
        <Image
          src="/images/lucoli-margherita-wooden-peel-red-hook.jpg"
          alt="Wood-fired thin-crust Margherita pizza with fresh mozzarella and slow-roasted tomato sauce on a wooden peel at Lucoli"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sepia-[.12] contrast-[1.06] opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#17120f] via-[#17120f]/85 to-[#17120f]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#17120f] via-transparent to-[#17120f]/55"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 md:pt-16 md:pb-12">
          <div className="hero-enter flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#c8a96e]">
                {SITE.hours.summary}
              </p>
              <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#faf5eb] sm:text-5xl">
                La Carta{" "}
                <span className="italic font-normal text-[#e28569]">
                  del Forno
                </span>
              </h1>
              <p className="mt-3 text-base italic leading-relaxed text-[#dfd5c7]">
                Baked to order on handcrafted masonry stone with daily
                hand-pressed mozzarella and slow-roasted tomato sauce.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE.phone.href}
                className="btn-terracotta inline-flex items-center gap-2 border border-[#7d2611] bg-[#9c3219] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#faf5eb] shadow-md hover:bg-[#7d2611]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call for Pickup · {SITE.phone.display}</span>
              </a>
              <a
                href={SITE.links.slice}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#c8a96e]/60 bg-[#17120f]/75 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#faf5eb] hover:bg-[#c8a96e]/15 transition-colors"
              >
                <span>Order Delivery on Slice</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="/lucoli-menu.pdf"
                download="Lucoli-Red-Hook-Menu.pdf"
                className="inline-flex items-center gap-1.5 border border-[#c8a96e]/60 bg-[#17120f]/75 px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#faf5eb] hover:bg-[#c8a96e]/15 transition-colors"
              >
                <FileDown className="h-3.5 w-3.5 text-[#c8a96e]" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 space-y-8">
        <LucoliAnatomy />
        <MenuBrowser />

      {/* Custom Toppings Ledger */}
      <section className="mt-12 border-4 border-double border-[#9a7b3e]/60 bg-[#faf5eb] p-6 sm:p-8 space-y-6">
        <div className="border-b border-[#cbbba0] pb-4">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9c3219]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Personalize Your Pie or Lucoli</span>
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-[#1e1814]">
            Available Brick-Oven Toppings
          </h2>
          <p className="mt-1 text-sm italic text-[#574c43]">
            Customize any 18&rdquo; pizza, personal pie, or folded Lucoli to
            your taste.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a7b3e]">
              {PIZZA_TOPPINGS.specialty.label}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3d332c]">
              {PIZZA_TOPPINGS.specialty.items.join(" · ")}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a7b3e]">
              {PIZZA_TOPPINGS.garden.label}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3d332c]">
              {PIZZA_TOPPINGS.garden.items.join(" · ")}
            </p>
          </div>
        </div>
      </section>

      {/* Two Ways to Order + Allergy Note */}
      <div className="mt-10 space-y-6">
        <OrderingComparison variant="light" />

        <div className="border-4 border-double border-[#cbbba0] bg-[#efe5d3] p-6">
          <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#1e1814]">
            <Info className="h-5 w-5 text-[#9c3219]" aria-hidden="true" />
            Gluten-Free &amp; Allergy Note
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4a3f37]">
            Our signature thin crusts are made with traditional wheat flour and
            baked directly on the brick oven deck. If you have a severe gluten
            allergy or need to check current gluten-free availability, please
            call us at{" "}
            <a href={SITE.phone.href} className="font-semibold underline">
              {SITE.phone.display}
            </a>{" "}
            before ordering.
          </p>
        </div>
      </div>
      </div>
    </>
  );
}
