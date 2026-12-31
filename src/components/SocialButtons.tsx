import { SITE } from "@/data/site";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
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
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.54-1.5h1.64V4.6c-.28-.04-1.26-.12-2.4-.12-2.38 0-4 1.45-4 4.12v2.3H7.6V14h2.68v8h3.22Z" />
    </svg>
  );
}

function YelpIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M11.6 2.2c.6 0 1.1.4 1.2 1l.9 6.2c.1.6-.4 1.1-1 1.1-.4 0-.7-.2-.9-.5L8.9 4.5c-.4-.7.1-1.6.9-1.9l1.8-.4ZM9.7 12.5c.3.4.2 1-.3 1.3l-5.3 3.1c-.7.4-1.6 0-1.8-.8l-.4-1.6c-.2-.7.3-1.4 1-1.5l5.9-.9c.4-.1.7.1.9.4Zm.9 2.7c.5.1.8.7.6 1.2l-2 5.8c-.3.8-1.3 1-2 .5l-1.3-1c-.6-.4-.7-1.3-.2-1.8l4-4.4c.2-.3.6-.4.9-.3Zm3.1-1.6c-.1-.5.3-1 .8-1.1l6-.9c.8-.1 1.4.6 1.3 1.4l-.3 1.6c-.1.7-.9 1.2-1.6.9l-5.7-1.2c-.3-.1-.5-.4-.5-.7Zm-.5 2.4c.4-.3 1-.2 1.3.2l3.8 4.6c.5.6.2 1.5-.6 1.8l-1.5.5c-.7.2-1.5-.2-1.6-1l-1.6-5.2c-.1-.4 0-.7.2-.9Z" />
    </svg>
  );
}

const SOCIAL_ITEMS = [
  {
    name: "Instagram",
    label: "@lucoli.brickoven",
    href: SITE.links.instagram,
    ariaLabel: "Follow Lucoli on Instagram (@lucoli.brickoven)",
    Icon: InstagramIcon,
  },
  {
    name: "Facebook",
    label: "Facebook",
    href: SITE.links.facebook,
    ariaLabel: "Follow Lucoli on Facebook",
    Icon: FacebookIcon,
  },
  {
    name: "Yelp",
    label: "Yelp",
    href: SITE.links.yelp,
    ariaLabel: "Read Lucoli reviews on Yelp",
    Icon: YelpIcon,
  },
] as const;

interface SocialButtonsProps {
  variant?: "dark" | "light";
  compact?: boolean;
  showHandle?: boolean;
}

export function SocialButtons({
  variant = "light",
  compact = false,
  showHandle = false,
}: SocialButtonsProps) {
  const baseClass =
    variant === "dark"
      ? "border border-[#c8a96e]/45 bg-[#17120f] text-[#faf5eb] hover:border-[#c8a96e] hover:text-[#c8a96e]"
      : "border border-[#cbbba0] bg-[#faf5eb] text-[#4a3f37] hover:border-[#9a7b3e] hover:text-[#9c3219]";

  const iconColor =
    variant === "dark" ? "text-[#c8a96e]" : "text-[#9c3219]";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {SOCIAL_ITEMS.map(({ name, label, href, ariaLabel, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={`inline-flex items-center justify-center transition-colors ${baseClass} ${
            compact
              ? "h-9 w-9"
              : "gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.13em]"
          }`}
        >
          <Icon className={`h-4 w-4 shrink-0 ${iconColor}`} />
          {!compact && <span>{showHandle && name === "Instagram" ? label : name}</span>}
        </a>
      ))}
    </div>
  );
}
