import { Star, ExternalLink } from "lucide-react";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

const PRAISE_HIGHLIGHTS = [
  {
    topic: "The Crust",
    quote:
      "Exceptionally thin, light, and blistered with a wood-fired char and cracker-like crispness—never heavy or doughy.",
    source: "Red Hook & Bard Diners",
  },
  {
    topic: "Daily House Mozzarella",
    quote:
      "Hand-pressed fresh every morning from dairy-farm curds—rich, milky, and delicately salted with fresh herbs.",
    source: "Google & Slice Reviews",
  },
  {
    topic: "Vegan Tahini Folded Pies",
    quote:
      "Savory Mediterranean tahini, roasted red cabbage, and artichokes inside a crisp folded crust—a standout plant-based favorite.",
    source: "Hudson Valley Guides",
  },
] as const;

export function PraiseStrip() {
  return (
    <section className="border-t border-[#cbbba0] bg-[#efe5d3] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#cbbba0] pb-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9c3219]">
                — ✦ Word Around Red Hook &amp; Bard ✦ —
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#1e1814] sm:text-4xl">
                What Locals &amp; Travelers Notice First
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#1e1814]">
              <span className="inline-flex items-center gap-1.5 border border-[#9a7b3e]/60 bg-[#faf5eb] px-3 py-1.5">
                <Star
                  className="h-3.5 w-3.5 fill-[#c8a96e] text-[#c8a96e]"
                  aria-hidden="true"
                />
                {SITE.ratings.google.score} Google ({SITE.ratings.google.count})
              </span>
              <a
                href={SITE.links.yelp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#9c3219] hover:text-[#7d2611] uppercase tracking-[0.14em]"
              >
                <span>Read Yelp Reviews</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {PRAISE_HIGHLIGHTS.map((item, idx) => (
            <Reveal key={item.topic} delay={idx * 80} className="h-full">
              <figure className="flex h-full flex-col justify-between border border-[#cbbba0] bg-[#faf5eb] p-6 shadow-2xs">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9a7b3e]">
                    {item.topic}
                  </p>
                  <blockquote className="mt-3 border-l-2 border-[#9c3219]/60 pl-3.5 font-serif text-base italic leading-relaxed text-[#3d332c]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-5 pt-3 border-t border-dotted border-[#cbbba0] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#574c43]">
                  {item.source}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
