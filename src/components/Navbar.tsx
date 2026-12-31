"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { SITE } from "@/data/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/story", label: "Our Story" },
  { href: "/faq", label: "FAQ & Pickup" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`header-scroll-elevate sticky top-0 z-40 border-b border-[#cbbba0] bg-[#f4ede0]/95 backdrop-blur-sm transition-colors duration-300 ${
        scrolled ? "shadow-[0_10px_26px_-14px_rgba(30,24,20,0.28)]" : ""
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 transition-[padding] duration-300 ${
          scrolled ? "py-2.5" : "py-3.5"
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-3 leading-none group"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/lucoli-logo.png"
            alt="Lucoli Brick Oven Pizza logo"
            width={38}
            height={42}
            className="h-10 w-auto object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out group-hover:scale-105 group-hover:-rotate-3"
            priority
          />
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold tracking-[0.06em] text-[#1e1814] group-hover:text-[#9c3219] transition-colors">
              LUCOLI
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#6b5d4f]">
              Red Hook, NY
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`group relative text-xs font-semibold uppercase tracking-[0.18em] transition-colors py-1.5 ${
                  active
                    ? "text-[#9c3219]"
                    : "text-[#4a3f37] hover:text-[#1e1814]"
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#9c3219] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out ${
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <a
            href={SITE.phone.href}
            className="btn-terracotta inline-flex items-center gap-2 border border-[#7d2611] bg-[#9c3219] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#faf5eb] shadow-xs hover:bg-[#7d2611]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pickup · {SITE.phone.display}</span>
          </a>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-[#cbbba0] text-[#1e1814] hover:bg-[#efe5d3] transition-colors cursor-pointer"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((prev) => !prev)}
        >
          <svg
            aria-hidden="true"
            width="20"
            height="16"
            viewBox="0 0 20 16"
            fill="none"
            className="overflow-visible"
          >
            <line
              x1="1"
              y1="2"
              x2="19"
              y2="2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              className={`motion-safe:transition-[transform] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open ? "translate-y-[6px] rotate-45" : "translate-y-0 rotate-0"
              }`}
            />
            <line
              x1="1"
              y1="8"
              x2="19"
              y2="8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              className={`motion-safe:transition-[transform,opacity] motion-safe:duration-200 ${
                open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
              }`}
            />
            <line
              x1="1"
              y1="14"
              x2="19"
              y2="14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              className={`motion-safe:transition-[transform] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open ? "-translate-y-[6px] -rotate-45" : "translate-y-0 rotate-0"
              }`}
            />
          </svg>
        </button>
      </div>

      <div
        id="mobile-nav"
        aria-hidden={!open}
        inert={!open || undefined}
        className={`md:hidden grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open
            ? "grid-rows-[1fr] opacity-100 border-t border-[#cbbba0] bg-[#f4ede0]"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="overflow-hidden"
        >
          <div className="px-4 py-4 space-y-2">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`block border-l-2 px-3 py-2 text-sm font-semibold uppercase tracking-[0.15em] transition-colors ${
                    active
                      ? "border-[#9c3219] bg-[#efe5d3] text-[#9c3219]"
                      : "border-transparent text-[#3d332c] hover:bg-[#efe5d3]/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2 space-y-3">
              <a
                href={SITE.links.slice}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full border border-[#9a7b3e] bg-[#faf5eb] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#1e1814]"
              >
                Order Delivery on Slice
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
