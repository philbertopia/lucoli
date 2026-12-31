import { ExternalLink } from "lucide-react";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function PressCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {/* 1. Hudson Valley One */}
      <Reveal delay={0} className="h-full">
        <article className="flex h-full flex-col border border-[#9a7b3e]/45 bg-[#17120f] overflow-hidden transition-colors duration-300 hover:border-[#c8a96e]/80">
          <div className="border-b border-[#4a3f37] bg-[#120d0b] px-5 pt-4 pb-3.5">
            <div className="flex items-center justify-between text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#9d8f80]">
              <span>Dec 10, 2014</span>
              <span>Local Profile</span>
            </div>
            <div className="mt-2 border-y border-double border-[#9a7b3e]/60 py-2 text-center">
              <p className="font-serif text-xl font-bold tracking-[0.03em] text-[#faf5eb]">
                Hudson Valley One
              </p>
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <h3 className="font-serif text-lg font-bold leading-snug text-[#faf5eb]">
                &ldquo;Fresh from the oven: Nobile opens pizzeria Lucoli in Red
                Hook&rdquo;
              </h3>
              <blockquote className="mt-3 border-l-2 border-[#9a7b3e]/70 pl-3 text-xs italic leading-relaxed text-[#b4a798]">
                Profiles Nobile Attie&apos;s custom masonry oven showroom,
                folded personal pies, and daily herb-salted mozzarella made from
                dairy-farm curds.
              </blockquote>
            </div>
            <div className="mt-5 pt-3 border-t border-dotted border-[#4a3f37]">
              <a
                href={SITE.links.hudsonValleyOne}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#c8a96e] hover:text-white transition-colors"
              >
                <span>Read Hudson Valley One Feature</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </Reveal>

      {/* 2. Chronogram Magazine */}
      <Reveal delay={90} className="h-full">
        <article className="flex h-full flex-col border border-[#9a7b3e]/45 bg-[#17120f] overflow-hidden transition-colors duration-300 hover:border-[#c8a96e]/80">
          <div className="border-b border-[#4a3f37] bg-[#120d0b] px-5 pt-4 pb-3.5">
            <div className="flex items-center justify-between text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#9d8f80]">
              <span>Sep 2015 Issue</span>
              <span>In the Belly</span>
            </div>
            <div className="mt-2 border-y border-double border-[#9a7b3e]/60 py-2 text-center">
              <p className="font-serif text-xl font-bold uppercase tracking-[0.2em] text-[#faf5eb]">
                Chronogram
              </p>
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <h3 className="font-serif text-lg font-bold leading-snug text-[#faf5eb]">
                &ldquo;In the Belly: Recent Restaurant Openings&rdquo;
              </h3>
              <blockquote className="mt-3 border-l-2 border-[#9a7b3e]/70 pl-3 text-xs italic leading-relaxed text-[#b4a798]">
                Highlights Lucoli&apos;s industrial South Broadway vibe, twin
                masonry ovens front and center, and crisp, wood-fired
                thin-crust pies.
              </blockquote>
            </div>
            <div className="mt-5 pt-3 border-t border-dotted border-[#4a3f37]">
              <a
                href={SITE.links.chronogram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#c8a96e] hover:text-white transition-colors"
              >
                <span>Read Chronogram Feature</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </Reveal>

      {/* 3. Times Union · Hudson Valley */}
      <Reveal delay={180} className="h-full">
        <article className="flex h-full flex-col border border-[#9a7b3e]/45 bg-[#17120f] overflow-hidden transition-colors duration-300 hover:border-[#c8a96e]/80">
          <div className="border-b border-[#4a3f37] bg-[#120d0b] px-5 pt-4 pb-3.5">
            <div className="flex items-center justify-between text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#9d8f80]">
              <span>2023 Guide</span>
              <span>Food &amp; Dining</span>
            </div>
            <div className="mt-2 border-y border-double border-[#9a7b3e]/60 py-2 text-center">
              <p className="font-serif text-xl font-black uppercase tracking-[0.1em] text-[#faf5eb]">
                Times Union{" "}
                <span className="text-xs font-semibold italic normal-case tracking-[0.06em] text-[#c8a96e]">
                  · Hudson Valley
                </span>
              </p>
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <h3 className="font-serif text-lg font-bold leading-snug text-[#faf5eb]">
                &ldquo;Best Pizzerias East of the Hudson River&rdquo;
              </h3>
              <blockquote className="mt-3 border-l-2 border-[#9a7b3e]/70 pl-3 text-xs italic leading-relaxed text-[#b4a798]">
                Recognizes Lucoli in Red Hook among the region&apos;s standout
                wood-fired pizzerias east of the Hudson River.
              </blockquote>
            </div>
            <div className="mt-5 pt-3 border-t border-dotted border-[#4a3f37]">
              <a
                href={SITE.links.timesUnion}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#c8a96e] hover:text-white transition-colors"
              >
                <span>Read Times Union Feature</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </Reveal>
    </div>
  );
}
