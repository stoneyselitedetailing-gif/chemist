import { GoogleG } from "./GoogleRating";
import { pharmacy } from "@/content/site";

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function FacebookIcon({ className }: { className: string }) {
  return (
    <svg {...stroke} className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className: string }) {
  return (
    <svg {...stroke} className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

function XIcon({ className }: { className: string }) {
  return (
    <svg {...stroke} className={className}>
      <path d="M4 4l11.7 16H20L8.3 4z" />
      <path d="M4 20l6.8-6.8M13.2 10.8L20 4" />
    </svg>
  );
}

function GoogleIcon({ className }: { className: string }) {
  return (
    <span className={`grid place-items-center rounded-full bg-white ${className}`}>
      <GoogleG className="size-3" />
    </span>
  );
}

export const socialLinks = [
  { label: "Facebook", href: pharmacy.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: pharmacy.instagram, Icon: InstagramIcon },
  { label: "X (Twitter)", href: pharmacy.twitter, Icon: XIcon },
  { label: "Google reviews", href: pharmacy.googleReviews, Icon: GoogleIcon },
];

/** Social profiles and Google reviews, used in the footer. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-col gap-3 ${className}`}>
      {socialLinks.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-6 items-center gap-2 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            <Icon className="size-[1.1rem] shrink-0 text-sky" />
            {label}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
