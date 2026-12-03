import Link from "next/link";
import { ArrowRight, CalendarCheck, ChevronRight, ExternalLink, Phone } from "lucide-react";
import { pharmacy } from "@/content/site";

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

/** The logo's cross, oversized and faint, as a background motif. */
export function BrandCross({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`brand-cross pointer-events-none absolute ${className}`} />;
}

/** Title band at the top of inner pages, with a breadcrumb back home. */
export function PageHeader({
  title,
  intro,
  parents = [],
  children,
}: {
  title: string;
  intro?: string;
  /** Pages between Home and this one, e.g. Services on a service page. */
  parents?: { href: string; label: string }[];
  children?: React.ReactNode;
}) {
  const crumbLink =
    "inline-flex min-h-11 items-center text-blue underline decoration-amber decoration-2 underline-offset-4 hover:decoration-blue";
  return (
    <div className="relative overflow-hidden bg-sand">
      <div aria-hidden className="absolute -top-20 -right-16 hidden size-80 rounded-full bg-peach lg:block" />
      <div aria-hidden className="absolute right-60 -bottom-24 hidden size-56 rounded-full bg-ice lg:block" />
      <BrandCross className="top-1/2 right-28 hidden size-40 -translate-y-1/2 bg-blue lg:block" />
      <BrandCross className="top-1/2 right-[9.33rem] hidden size-[3.4rem] -translate-y-1/2 bg-sky lg:block" />
      <Container className="relative py-12 sm:py-20 lg:pr-80">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [{ href: "/", label: "Home" }, ...parents, { href: "", label: title }].map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: c.label,
                ...(c.href ? { item: `https://csclinicpharmacy.com.au${c.href === "/" ? "/" : c.href + "/"}` } : {}),
              })),
            }),
          }}
        />
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-1.5 text-sm text-ink-soft">
            {[{ href: "/", label: "Home" }, ...parents].map((c) => (
              <li key={c.href} className="flex items-center gap-1.5">
                <Link href={c.href} className={crumbLink}>
                  {c.label}
                </Link>
                <ChevronRight className="size-3.5" aria-hidden />
              </li>
            ))}
            <li aria-current="page" className="font-bold text-ink">
              {title}
            </li>
          </ol>
        </nav>
        <h1 className="mt-4 max-w-3xl text-[2.6rem] font-bold sm:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-ink-soft sm:text-xl">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </div>
  );
}

/** Heading and optional intro used at the top of each section. */
export function SectionHeading({
  id,
  title,
  intro,
  action,
  as: Tag = "h2",
}: {
  id?: string;
  title: string;
  intro?: string;
  action?: React.ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-2xl">
        <Tag id={id} className="text-[2rem] font-bold sm:text-[2.75rem]">
          {title}
        </Tag>
        {intro && <p className="mt-3 text-lg text-ink-soft">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

const btn =
  "btn inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-bold";

export function CallButton({
  variant = "solid",
  className = "",
}: {
  variant?: "solid" | "outline" | "light" | "ghost";
  className?: string;
}) {
  const styles = {
    solid: "bg-blue text-white hover:bg-blue-deep",
    outline: "border-2 border-blue text-blue hover:bg-blue hover:text-white",
    light: "bg-white text-blue hover:bg-mist",
    ghost: "border-2 border-white text-white hover:bg-white hover:text-blue",
  }[variant];
  return (
    <a href={pharmacy.phoneHref} className={`${btn} ${styles} ${className}`}>
      <Phone className="size-4" aria-hidden />
      Call <span className="tel">{pharmacy.phone}</span>
    </a>
  );
}

export function BookButton({ label = "Book a vaccination", className = "" }: { label?: string; className?: string }) {
  return (
    <a
      href={pharmacy.bookingUrl}
      className={`${btn} bg-amber text-ink hover:bg-amber-deep ${className}`}
    >
      <CalendarCheck className="size-4" aria-hidden />
      {label}
    </a>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  const cls =
    "group inline-flex min-h-11 items-center gap-1.5 font-bold text-blue underline decoration-sky decoration-2 underline-offset-4 transition-colors hover:decoration-blue";
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener">
      {children}
      <ExternalLink className="size-3.5" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

/** A plain list with small blue crosses as bullets, echoing the logo. */
export function CrossList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="brand-cross mt-[0.45em] size-3 shrink-0 bg-sky" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Tooltip for an icon-only control. Put it inside a `group relative` element;
 * it shows on hover (pointer devices) and on keyboard focus. The control keeps
 * its own aria-label, so the tooltip is hidden from screen readers.
 */
export function Tooltip({
  children,
  className = "",
  align = "center",
}: {
  children: React.ReactNode;
  className?: string;
  align?: "center" | "end";
}) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute top-full z-50 mt-2 rounded-md bg-ink px-2.5 py-1.5 text-sm font-bold whitespace-nowrap text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 ${
        align === "end" ? "right-0" : "left-1/2 -translate-x-1/2"
      } ${className}`}
    >
      {children}
    </span>
  );
}
