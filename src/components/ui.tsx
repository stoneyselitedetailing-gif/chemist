import Link from "next/link";
import { pharmacy } from "@/content/site";
import { CalendarIcon, ExternalIcon, PhoneIcon } from "./icons";

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

/** Title band at the top of inner pages. */
export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="border-b border-line bg-mist">
      <Container className="py-12 sm:py-16">
        <h1 className="max-w-3xl text-4xl font-bold sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-ink-soft sm:text-xl">{intro}</p>}
        {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </div>
  );
}

const btn =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-bold transition-colors";

export function CallButton({ variant = "solid" }: { variant?: "solid" | "outline" }) {
  return (
    <a
      href={pharmacy.phoneHref}
      className={`${btn} ${
        variant === "solid"
          ? "bg-blue text-white hover:bg-blue-deep"
          : "border-2 border-blue text-blue hover:bg-blue hover:text-white"
      }`}
    >
      <PhoneIcon className="size-4" />
      Call {pharmacy.phone}
    </a>
  );
}

export function BookButton({ label = "Book a vaccination" }: { label?: string }) {
  return (
    <a href={pharmacy.bookingUrl} className={`${btn} bg-amber text-ink hover:bg-amber-deep`}>
      <CalendarIcon className="size-4" />
      {label}
    </a>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  const cls = "inline-flex items-center gap-1.5 font-bold text-blue underline decoration-sky decoration-2 underline-offset-4 hover:decoration-blue";
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener">
      {children}
      <ExternalIcon className="size-3.5" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** A plain list with small blue crosses as bullets, echoing the logo. */
export function CrossList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <svg viewBox="0 0 24 24" className="mt-[0.4em] size-3 shrink-0 text-sky" aria-hidden>
            <path fill="currentColor" d="M8 2h8v6h6v8h-6v6H8v-6H2V8h6z" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
