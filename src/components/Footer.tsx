import Link from "next/link";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { SITE } from "@/data/site";
import { SocialButtons } from "@/components/SocialButtons";

export function Footer() {
  return (
    <footer className="border-t-4 border-double border-[#9a7b3e]/60 bg-[#17120f] text-[#d6cbbd]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-bold tracking-[0.08em] text-[#faf5eb]">
            LUCOLI
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#c8a96e]">
            Forno a Legna · Est. {SITE.foundedYear}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#b4a798]">
            Old-world wood-fired brick oven pizza, daily hand-pressed
            mozzarella, signature folded Lucolis, and vegan tahini pies in Red
            Hook, New York.
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c8a96e]">
            Visit &amp; Hours
          </h2>
          <p className="flex items-start gap-2.5">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a96e]"
              aria-hidden="true"
            />
            <a
              href={SITE.links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline decoration-[#9a7b3e]/50 underline-offset-4"
            >
              {SITE.address.full}
            </a>
          </p>
          <p className="flex items-center gap-2.5">
            <Phone
              className="h-4 w-4 shrink-0 text-[#c8a96e]"
              aria-hidden="true"
            />
            <a href={SITE.phone.href} className="hover:text-white font-semibold">
              {SITE.phone.display} (Pickup)
            </a>
          </p>
          <p className="flex items-start gap-2.5">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a96e]"
              aria-hidden="true"
            />
            <span>
              {SITE.hours.summary}
              <br />
              <span className="text-[#9d8f80]">{SITE.hours.closed}</span>
              <br />
              <span className="text-xs italic text-[#b4a798]">
                First come, first served while daily dough lasts.
              </span>
            </span>
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c8a96e]">
            Explore &amp; Order
          </h2>
          <ul className="space-y-2">
            <li>
              <Link href="/menu" className="hover:text-white">
                Full Trattoria Menu &amp; Vegan Pies
              </Link>
            </li>
            <li>
              <Link href="/story" className="hover:text-white">
                Nobile&apos;s Brick Oven Story
              </Link>
            </li>
            <li>
              <a
                href={SITE.links.brickOven}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#c8a96e]"
              >
                Custom Brick Ovens (BrickOven.com)
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SITE.links.hudsonValleyOne}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#c8a96e]"
              >
                Hudson Valley One Feature
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SITE.links.timesUnion}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#c8a96e]"
              >
                Times Union Feature
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
            <li>
              <Link href="/faq" className="hover:text-white">
                FAQ &amp; Pickup Guide
              </Link>
            </li>
            <li>
              <a
                href={SITE.links.slice}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#e28569] hover:text-white font-semibold"
              >
                Order Delivery on Slice
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li className="pt-3">
              <SocialButtons variant="dark" compact />
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#2d241e] px-4 py-5 text-center text-xs tracking-[0.12em] text-[#8d7f71]">
        © {new Date().getFullYear()} {SITE.fullName} · {SITE.address.full}
      </div>
    </footer>
  );
}
