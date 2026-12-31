import { Flame, Layers, Sparkles } from "lucide-react";

const ANATOMY_STEPS = [
  {
    step: "01",
    title: "Paper-Thin Stone Crust",
    detail: "Hand-stretched dough fired directly on 40-year masonry brick.",
    Icon: Layers,
  },
  {
    step: "02",
    title: "Fresh Mozzarella & 1.5-Hr Sauce",
    detail: "Daily house mozzarella & slow-roasted tomatoes (or creamy tahini).",
    Icon: Sparkles,
  },
  {
    step: "03",
    title: "Folded Crisp to Order",
    detail: "Folded like an artisanal pizza sandwich—light, blistered, and easy to carry.",
    Icon: Flame,
  },
] as const;

export function LucoliAnatomy() {
  return (
    <section
      aria-label="What is a folded Lucoli"
      className="border border-[#cbbba0] bg-[#efe5d3]/85 px-5 py-5 sm:px-7"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="shrink-0 lg:max-w-[14rem]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9c3219]">
            House Signature
          </p>
          <h2 className="mt-0.5 font-serif text-lg font-bold text-[#1e1814]">
            What Is a Folded &ldquo;Lucoli&rdquo;?
          </h2>
        </div>

        <div className="grid flex-1 gap-4 sm:grid-cols-3 lg:pl-6 lg:border-l lg:border-dotted lg:border-[#cbbba0]">
          {ANATOMY_STEPS.map(({ step, title, detail, Icon }) => (
            <div key={step} className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#9a7b3e]/50 bg-[#faf5eb] text-[#9c3219]">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9a7b3e]">
                  {step} · {title}
                </p>
                <p className="mt-0.5 text-xs italic leading-snug text-[#574c43]">
                  {detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
