"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { PhotoLightbox, type LightboxPhoto } from "@/components/PhotoLightbox";

interface ZoomableFigureProps {
  src: string;
  alt: string;
  title: string;
  caption: ReactNode;
  captionText: string;
  sizes?: string;
}

export function ZoomableFigure({
  src,
  alt,
  title,
  caption,
  captionText,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: ZoomableFigureProps) {
  const [openPhoto, setOpenPhoto] = useState<LightboxPhoto | null>(null);

  return (
    <>
      <figure className="group border border-[#9a7b3e]/50 bg-[#17120f] p-2.5 transition-colors duration-300 hover:border-[#c8a96e]">
        <button
          type="button"
          onClick={() =>
            setOpenPhoto({ src, alt, title, caption: captionText })
          }
          aria-label={`Enlarge photo: ${title}`}
          className="relative block aspect-[4/3] w-full overflow-hidden text-left cursor-zoom-in"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className="object-cover sepia-[.08] contrast-[1.04] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.03]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center border border-[#c8a96e]/55 bg-[#17120f]/80 text-[#c8a96e] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </span>
        </button>
        <figcaption className="pt-3 pb-1 text-center text-xs italic text-[#b4a798]">
          {caption}
        </figcaption>
      </figure>

      <PhotoLightbox photo={openPhoto} onClose={() => setOpenPhoto(null)} />
    </>
  );
}
