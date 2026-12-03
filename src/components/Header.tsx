"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Car, MapPin, Menu, Phone, X } from "lucide-react";
import { nav, pharmacy } from "@/content/site";
import { useOpenStatus } from "@/lib/useOpenStatus";
import { Tooltip } from "./ui";
import { LinkPending } from "./LinkPending";

function TopBar() {
  const status = useOpenStatus();
  return (
    <aside aria-label="Opening status and location" className="hidden bg-ink text-sm text-white/80 lg:block">
      <div className="mx-auto flex max-w-6xl items-center gap-8 px-6 py-2">
        <p className="flex items-center gap-2" aria-live="polite">
          <span
            aria-hidden
            className={`inline-block size-2.5 rounded-full ${
              status === null ? "bg-white/30" : status.open ? "status-dot bg-lime" : "bg-white/40"
            }`}
          />
          {status ? (
            <span>
              <span className="font-bold text-white">{status.headline}.</span> {status.detail}
            </span>
          ) : (
            <span>Open 8am to 8pm weekdays</span>
          )}
        </p>
        <p className="flex items-center gap-2">
          <MapPin className="size-4 text-sky" aria-hidden />
          {pharmacy.unit}, {pharmacy.street}, {pharmacy.suburb}
        </p>
        <p className="flex items-center gap-2">
          <Car className="size-4 text-sky" aria-hidden />
          Underground parking
        </p>
        <a
          href={pharmacy.bookingUrl}
          className="ml-auto inline-flex min-h-8 items-center font-bold text-amber underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          Book a vaccination
        </a>
      </div>
    </aside>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu whenever the page changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <TopBar />
      <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3 sm:px-6">
          <Link href="/" className="shrink-0" aria-label={`${pharmacy.name} home`}>
            <Image
              src="/images/logo.jpg"
              alt={pharmacy.name}
              width={581}
              height={232}
              sizes="140px"
              priority
              className="h-12 w-auto mix-blend-multiply sm:h-14"
            />
          </Link>

          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group relative block rounded-md px-2 py-2 text-[0.95rem] font-normal whitespace-nowrap text-ink transition-colors hover:text-blue aria-[current=page]:text-blue xl:px-3 xl:text-base"
                  >
                    {item.label}
                    <LinkPending />
                    <span
                      aria-hidden
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 origin-left scale-x-0 xl:inset-x-3 rounded-full bg-blue transition-transform duration-200 group-hover:scale-x-100 group-aria-[current=page]:scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={pharmacy.phoneHref}
            aria-label={`Call ${pharmacy.phone}`}
            className="btn group relative ml-auto hidden min-h-12 items-center gap-2 rounded-full bg-blue px-5 py-3 font-bold whitespace-nowrap text-white hover:bg-blue-deep sm:inline-flex lg:ml-2 lg:px-3.5 xl:px-5"
          >
            <Phone className="size-4" aria-hidden />
            <span className="tel lg:hidden xl:inline">{pharmacy.phone}</span>
            <Tooltip className="hidden lg:block xl:hidden" align="end">
              Call <span className="tel">{pharmacy.phone}</span>
            </Tooltip>
          </a>

          <button
            type="button"
            className="btn ml-auto inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 py-2 font-bold hover:bg-mist sm:ml-0 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            Menu
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Main" className="border-t border-line bg-cream lg:hidden">
            <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
              {[{ href: "/", label: "Home" }, ...nav].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-line/60 py-3.5 text-lg font-bold aria-[current=page]:text-blue"
                  >
                    {item.label}
                    <LinkPending />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
