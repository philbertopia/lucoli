import { Check, ExternalLink, Info, Phone, Truck } from "lucide-react";
import { SITE } from "@/data/site";

interface OrderingComparisonProps {
  variant?: "dark" | "light";
}

export function OrderingComparison({
  variant = "dark",
}: OrderingComparisonProps) {
  const isDark = variant === "dark";

  const cardBase = isDark
    ? "border border-[#9a7b3e]/50 bg-[#17120f]"
    : "border border-[#cbbba0] bg-[#faf5eb]";

  const directCard = isDark
    ? "border-2 border-[#c8a96e]/70 bg-[#17120f]"
    : "border-2 border-[#9a7b3e] bg-[#faf5eb]";

  const titleColor = isDark ? "text-[#faf5eb]" : "text-[#1e1814]";
  const bodyColor = isDark ? "text-[#d6cbbd]" : "text-[#4a3f37]";
  const mutedColor = isDark ? "text-[#b4a798]" : "text-[#574c43]";
  const dividerColor = isDark ? "border-[#4a3f37]" : "border-[#cbbba0]";
  const secondaryBtn = isDark
    ? "border border-[#c8a96e]/60 bg-[#211a15] text-[#faf5eb] hover:bg-[#c8a96e]/15"
    : "border border-[#9a7b3e] bg-[#efe5d3]/60 text-[#1e1814] hover:bg-[#efe5d3]";

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {/* Option I: Call Direct for Takeout Pickup */}
      <div
        className={`group relative ${directCard} flex flex-col justify-between p-6 shadow-2xs`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 left-1.5 h-3 w-3 border-t border-l border-[#9a7b3e] opacity-45 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 bottom-1.5 h-3 w-3 border-r border-b border-[#9a7b3e] opacity-45 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p
              className={`text-[10.5px] font-semibold uppercase tracking-[0.22em] ${
                isDark ? "text-[#c8a96e]" : "text-[#9c3219]"
              }`}
            >
              I · Takeout Pickup Only
            </p>
            <span
              className={`px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                isDark
                  ? "border border-[#c8a96e]/50 bg-[#9c3219]/25 text-[#f5dec4]"
                  : "border border-[#9c3219]/30 bg-[#9c3219]/10 text-[#9c3219]"
              }`}
            >
              Direct · Lowest Price
            </span>
          </div>

          <h3 className={`mt-2 font-serif text-2xl font-bold ${titleColor}`}>
            Call {SITE.phone.display}
          </h3>
          <p className={`mt-1 text-xs italic ${mutedColor}`}>
            Best when picking up in Red Hook—no delivery by phone.
          </p>

          <ul
            className={`mt-4 space-y-2.5 border-t border-dotted ${dividerColor} pt-4 text-sm ${bodyColor}`}
          >
            <li className="flex items-start gap-2.5">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a96e]"
                aria-hidden="true"
              />
              <span>
                <strong className={titleColor}>Lowest Direct Prices:</strong>{" "}
                Save ~$3+ per pie or folded Lucoli vs. delivery apps.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a96e]"
                aria-hidden="true"
              />
              <span>
                <strong className={titleColor}>Live Dough Check:</strong>{" "}
                Confirm availability right away—first come, first served while
                daily dough lasts.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a96e]"
                aria-hidden="true"
              />
              <span>
                <strong className={titleColor}>Courtyard Pickup:</strong>{" "}
                Collect at {SITE.address.street} off US Route 9 behind Misto
                Eats.
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-6">
          <a
            href={SITE.phone.href}
            className="btn-terracotta inline-flex w-full items-center justify-center gap-2 border border-[#7d2611] bg-[#9c3219] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#faf5eb] hover:bg-[#7d2611]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call for Pickup · {SITE.phone.display}</span>
          </a>
        </div>
      </div>

      {/* Option II: Order Delivery on Slice */}
      <div className={`${cardBase} flex flex-col justify-between p-6 shadow-2xs`}>
        <div>
          <p
            className={`text-[10.5px] font-semibold uppercase tracking-[0.22em] ${
              isDark ? "text-[#9d8f80]" : "text-[#6b5d4f]"
            }`}
          >
            II · Local Delivery
          </p>

          <h3 className={`mt-2 font-serif text-2xl font-bold ${titleColor}`}>
            Order on Slice
          </h3>
          <p className={`mt-1 text-xs italic ${mutedColor}`}>
            Best when you want wood-fired pizza delivered to your door.
          </p>

          <ul
            className={`mt-4 space-y-2.5 border-t border-dotted ${dividerColor} pt-4 text-sm ${bodyColor}`}
          >
            <li className="flex items-start gap-2.5">
              <Truck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7b3e]"
                aria-hidden="true"
              />
              <span>
                <strong className={titleColor}>Door-to-Door Delivery:</strong>{" "}
                Delivered across Red Hook, Bard College, and nearby areas.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7b3e]"
                aria-hidden="true"
              />
              <span>
                <strong className={titleColor}>Online Checkout:</strong> Place
                and track your delivery order directly through Slice.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7b3e]"
                aria-hidden="true"
              />
              <span>
                <strong className={titleColor}>App Fees Apply:</strong> Includes
                third-party delivery/service fees and higher menu pricing than
                calling direct for pickup.
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-6">
          <a
            href={SITE.links.slice}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${secondaryBtn}`}
          >
            <span>Order Delivery on Slice</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
