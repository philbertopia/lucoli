"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Check, Copy, Box, Map as MapIcon } from "lucide-react";
import { SITE } from "@/data/site";

const Lucoli3DMap = dynamic(() => import("@/components/Lucoli3DMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#140f0c] text-xs uppercase tracking-[0.2em] text-[#c8a96e]">
      Loading 3D Block Model...
    </div>
  ),
});

export function PickupMapCard() {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<"3d" | "map">("3d");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.address.full);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <div className="border-4 border-double border-[#9a7b3e]/50 bg-[#17120f] p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-2xl font-bold text-[#faf5eb]">
            Where to Find Us
          </h3>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8a96e]">
            {SITE.address.full}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy Lucoli street address"
            className="inline-flex items-center gap-1.5 border border-[#c8a96e]/45 bg-[#211a15] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#faf5eb] hover:border-[#c8a96e] hover:text-[#c8a96e] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span className="text-emerald-300">Copied Address</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#c8a96e]" aria-hidden="true" />
                <span>Copy Address</span>
              </>
            )}
          </button>

          <div
            role="tablist"
            aria-label="Location view mode"
            className="flex gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "3d"}
              onClick={() => setViewMode("3d")}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                viewMode === "3d"
                  ? "border border-[#e28569] bg-[#9c3219] text-[#faf5eb]"
                  : "border border-[#4a3f37] bg-[#211a15] text-[#b4a798] hover:border-[#c8a96e] hover:text-[#faf5eb]"
              }`}
            >
              <Box className="h-3.5 w-3.5" aria-hidden="true" />
              <span>3D Map</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "map"}
              onClick={() => setViewMode("map")}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                viewMode === "map"
                  ? "border border-[#e28569] bg-[#9c3219] text-[#faf5eb]"
                  : "border border-[#4a3f37] bg-[#211a15] text-[#b4a798] hover:border-[#c8a96e] hover:text-[#faf5eb]"
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Google Maps</span>
            </button>
          </div>
        </div>
      </div>

      <div className="border border-[#9a7b3e]/45 bg-[#211a15] p-1.5">
        <div className="relative h-[26rem] sm:h-[32rem] w-full overflow-hidden">
          {viewMode === "3d" ? (
            <Lucoli3DMap />
          ) : (
            <iframe
              title="Map showing Lucoli at 7476 S Broadway, Red Hook, NY 12571"
              src="https://maps.google.com/maps?q=7476+S+Broadway,+Red+Hook,+NY+12571&t=&z=17&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 sepia-[.15] contrast-[1.03]"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-2.5 pb-1 text-[11px] text-[#b4a798]">
          <span>US Route 9 · Tucked inside the parking courtyard behind Misto Eats</span>
        </div>
      </div>
    </div>
  );
}
