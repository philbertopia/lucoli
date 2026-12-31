export function OrnamentDivider({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const strokeColor = variant === "dark" ? "#c8a96e" : "#9a7b3e";
  const accentColor = variant === "dark" ? "#e28569" : "#9c3219";

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(to right, transparent, ${strokeColor})`,
        }}
      />
      <svg
        width="28"
        height="18"
        viewBox="0 0 28 18"
        fill="none"
        className="shrink-0"
      >
        {/* Brick oven arch silhouette */}
        <path
          d="M5 16V10C5 5.03 9.03 1 14 1C18.97 1 23 5.03 23 10V16"
          stroke={strokeColor}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M2 16H26"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Inner hearth flame */}
        <path
          d="M14 6.2C14 6.2 16.4 8.7 16.4 10.9C16.4 12.25 15.32 13.3 14 13.3C12.68 13.3 11.6 12.25 11.6 10.9C11.6 8.7 14 6.2 14 6.2Z"
          fill={accentColor}
        />
      </svg>
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(to left, transparent, ${strokeColor})`,
        }}
      />
    </div>
  );
}

export function HeritageStamp({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#c8a96e] bg-[#17120f]/95 shadow-xl ring-2 ring-[#9a7b3e]/45">
        <svg
          viewBox="0 0 120 120"
          className="heritage-stamp-ring h-full w-full"
        >
          <defs>
            <path
              id="lucoli-stamp-circle"
              d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
            />
          </defs>
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="#9a7b3e"
            strokeWidth="0.8"
            strokeDasharray="2 3"
            opacity="0.7"
          />
          <text
            fill="#c8a96e"
            fontSize="8.4"
            fontWeight="700"
            letterSpacing="2.35"
            fontFamily="Georgia, serif"
          >
            <textPath href="#lucoli-stamp-circle" startOffset="0%">
              LUCOLI · FORNO A LEGNA · EST. 2014 ·
            </textPath>
          </text>
        </svg>

        {/* Static Center Brick-Oven Arch Crest */}
        <svg
          width="28"
          height="24"
          viewBox="0 0 28 24"
          fill="none"
          className="absolute"
        >
          <path
            d="M4 21V12C4 6.48 8.48 2 14 2C19.52 2 24 6.48 24 12V21"
            stroke="#c8a96e"
            strokeWidth="1.5"
          />
          <path d="M2 21H26" stroke="#c8a96e" strokeWidth="1.4" />
          <path
            d="M14 8.5C14 8.5 17 11.8 17 14.3C17 15.95 15.65 17.3 14 17.3C12.35 17.3 11 15.95 11 14.3C11 11.8 14 8.5 14 8.5Z"
            fill="#e28569"
          />
        </svg>
      </div>
    </div>
  );
}

export function PizzaPeelIcon({
  className = "h-3.5 w-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="6.5" />
      <path d="M14.8 14.8L21 21" />
    </svg>
  );
}
