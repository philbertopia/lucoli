"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxPhoto {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  caption?: string;
}

interface PhotoLightboxProps {
  photo: LightboxPhoto | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  counter?: string;
}

export function PhotoLightbox({
  photo,
  onClose,
  onPrev,
  onNext,
  counter,
}: PhotoLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (photo && !dialog.open) {
      dialog.showModal();
    } else if (!photo && dialog.open) {
      dialog.close();
    }
  }, [photo]);

  useEffect(() => {
    if (!photo || (!onPrev && !onNext)) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === "ArrowRight" && onNext) {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [photo, onPrev, onNext]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-label={photo ? photo.title : "Photo preview"}
      className="photo-lightbox m-auto max-w-2xl w-[calc(100%-2rem)] border-4 border-double border-[#9a7b3e]/70 bg-[#17120f] p-0 text-[#faf5eb] shadow-2xl"
    >
      {photo && (
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo preview"
            className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center border border-[#9a7b3e]/60 bg-[#17120f]/90 text-[#faf5eb] hover:border-[#c8a96e] hover:text-[#c8a96e] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="relative aspect-[4/3] w-full bg-[#120d0b]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-cover"
            />

            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center border border-[#9a7b3e]/60 bg-[#17120f]/85 text-[#faf5eb] hover:border-[#c8a96e] hover:text-[#c8a96e] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            {onNext && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center border border-[#9a7b3e]/60 bg-[#17120f]/85 text-[#faf5eb] hover:border-[#c8a96e] hover:text-[#c8a96e] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="border-t border-[#4a3f37] px-5 py-4 sm:px-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-serif text-xl font-bold text-[#faf5eb]">
                {photo.title}
              </h3>
              <div className="flex items-baseline gap-3 shrink-0">
                {counter && (
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9d8f80]">
                    {counter}
                  </span>
                )}
                {photo.subtitle && (
                  <span className="font-serif text-base font-bold text-[#c8a96e]">
                    {photo.subtitle}
                  </span>
                )}
              </div>
            </div>
            {photo.caption && (
              <p className="mt-1.5 text-sm italic leading-relaxed text-[#d6cbbd]">
                {photo.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
