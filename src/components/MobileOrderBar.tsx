"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileDown, Phone, UtensilsCrossed } from "lucide-react";
import { SITE } from "@/data/site";

export function MobileOrderBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 140);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      inert={!visible || undefined}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#cbbba0] bg-[#f4ede0]/95 p-2.5 backdrop-blur-sm md:hidden motion-safe:transition-all motion-safe:duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={SITE.phone.href}
          className="btn-terracotta inline-flex items-center justify-center gap-2 border border-[#7d2611] bg-[#9c3219] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#faf5eb]"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Call for Pickup</span>
        </a>
        {pathname === "/menu" ? (
          <a
            href="/lucoli-menu.pdf"
            download="Lucoli-Red-Hook-Menu.pdf"
            className="inline-flex items-center justify-center gap-2 border border-[#9a7b3e] bg-[#faf5eb] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1e1814] active:scale-[0.98] transition-transform"
          >
            <FileDown className="h-3.5 w-3.5 text-[#9c3219]" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        ) : (
          <Link
            href="/menu"
            className="inline-flex items-center justify-center gap-2 border border-[#9a7b3e] bg-[#faf5eb] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1e1814] active:scale-[0.98] transition-transform"
          >
            <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Menu</span>
          </Link>
        )}
      </div>
    </div>
  );
}
