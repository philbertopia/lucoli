import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center space-y-5">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9c3219]">
        404 · Page Not Found
      </p>
      <h1 className="font-serif text-4xl font-bold text-[#1e1814]">
        This Page Is Not on the Menu
      </h1>
      <p className="text-sm italic text-[#574c43]">
        Return to Lucoli&apos;s home page or browse our wood-fired menu.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center border border-[#7d2611] bg-[#9c3219] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#faf5eb] hover:bg-[#7d2611]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
