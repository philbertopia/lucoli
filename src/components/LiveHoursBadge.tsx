"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

interface HoursStatus {
  isOpen: boolean;
  label: string;
}

function getEasternStatus(): HoursStatus {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const openDays = ["Thu", "Fri", "Sat", "Sun"];
  const isOpenDay = openDays.includes(weekday);
  const isOpen = isOpenDay && hour >= 15 && hour < 20;

  if (isOpen) {
    return { isOpen: true, label: "Open Now · Until 8:00 PM" };
  }
  if (isOpenDay && hour < 15) {
    return { isOpen: false, label: "Opens Today at 3:00 PM" };
  }
  return { isOpen: false, label: "Thu–Sun · 3:00 PM – 8:00 PM" };
}

export function LiveHoursBadge() {
  const [status, setStatus] = useState<HoursStatus>({
    isOpen: false,
    label: "Thu–Sun · 3:00 PM – 8:00 PM",
  });

  useEffect(() => {
    setStatus(getEasternStatus());
  }, []);

  return (
    <div className="inline-flex flex-wrap items-center gap-2.5 border border-[#c8a96e]/50 bg-[#17120f]/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f4ede0]">
      <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
        {status.isOpen && (
          <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            status.isOpen
              ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]"
              : "bg-[#c8a96e]"
          }`}
        />
      </span>
      <Clock className="h-3.5 w-3.5 text-[#c8a96e]" aria-hidden="true" />
      <span>{status.label}</span>
    </div>
  );
}
