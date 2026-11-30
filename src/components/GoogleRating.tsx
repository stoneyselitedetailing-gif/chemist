import { Star } from "lucide-react";
import { googleRating, pharmacy } from "@/content/site";

/** Google's four-colour "G", used to show where reviews come from. */
export function GoogleG({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

/** Five stars, filled to the score (so 4.8 shows the last star mostly filled). */
export function RatingStars({ score = 5, className = "size-4" }: { score?: number; className?: string }) {
  const row = (filled: boolean) =>
    Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`${className} shrink-0 ${filled ? "fill-[#FBBC05] text-[#FBBC05]" : "fill-current"}`} />
    ));
  return (
    <span className="relative inline-flex" role="img" aria-label={`${score} out of 5 stars`}>
      <span className="inline-flex gap-0.5 text-black/15" aria-hidden>
        {row(false)}
      </span>
      <span
        className="absolute inset-y-0 left-0 inline-flex gap-0.5 overflow-hidden"
        style={{ width: `${(score / 5) * 100}%` }}
        aria-hidden
      >
        {row(true)}
      </span>
    </span>
  );
}

/** "G 4.8 ★★★★★ 76 Google reviews", linking to the pharmacy's Google listing. */
export function GoogleRatingBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href={pharmacy.googleReviews}
      target="_blank"
      rel="noopener"
      className={`btn inline-flex items-center gap-2.5 rounded-full border border-line sm:gap-3 bg-white py-2 pr-5 pl-2.5 shadow-[0_8px_20px_-14px_rgb(13_43_64/0.5)] hover:border-blue ${className}`}
    >
      <span className="grid size-8 place-items-center rounded-full bg-white ring-1 ring-line">
        <GoogleG className="size-[1.1rem]" />
      </span>
      <span className="font-display text-xl leading-none font-bold text-ink">{googleRating.score}</span>
      <RatingStars score={googleRating.score} />
      <span className="text-ink-soft">
        {googleRating.count} <span className="hidden sm:inline">Google </span>reviews
        <span className="sr-only"> (opens Google in a new tab)</span>
      </span>
    </a>
  );
}

/** Small "Google review" tag for the foot of each review card. */
export function GoogleSource({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-sm font-normal ${
        tone === "dark" ? "text-white/70" : "text-ink-soft"
      }`}
    >
      <span className={`grid size-5 place-items-center rounded-full ${tone === "dark" ? "bg-white" : ""}`}>
        <GoogleG className="size-3.5" />
      </span>
      Google review
    </span>
  );
}
