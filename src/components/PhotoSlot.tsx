import { Camera } from "lucide-react";

interface PhotoSlotProps {
  title: string;
  caption: string;
  filename: string;
  aspect?: "video" | "square" | "portrait";
}

export function PhotoSlot({
  title,
  caption,
  filename,
  aspect = "video",
}: PhotoSlotProps) {
  const aspectClass =
    aspect === "square"
      ? "aspect-square"
      : aspect === "portrait"
        ? "aspect-[4/5]"
        : "aspect-[16/10]";

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-dashed border-stone-300 bg-gradient-to-br from-[#f3ece1] via-[#ede2d2] to-[#e4d4be] ${aspectClass} flex flex-col items-center justify-center p-6 text-center`}
    >
      <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#b84023] shadow-sm">
        <Camera className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="font-serif text-base font-semibold text-stone-900">
        {title}
      </p>
      <p className="mt-1 max-w-xs text-xs leading-relaxed text-stone-600">
        {caption}
      </p>
      <span className="mt-3 rounded-full bg-white/80 px-2.5 py-1 font-mono text-[11px] text-stone-600">
        /public/images/{filename}
      </span>
    </div>
  );
}
