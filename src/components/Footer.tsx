import Image from "next/image";
import Link from "next/link";
import { fullAddress, hoursSummary, nav, pharmacy } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-ink text-white/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <span className="inline-block rounded-xl bg-white px-4 py-3">
            <Image src="/images/logo.jpg" alt={pharmacy.name} width={581} height={232} className="h-12 w-auto" />
          </span>
          <p className="mt-3 max-w-sm">
            Family owned and run by pharmacists {pharmacy.owners}, inside the {pharmacy.building}.
          </p>
          <address className="mt-5 not-italic leading-relaxed">
            {fullAddress}
            <br />
            Phone{" "}
            <a href={pharmacy.phoneHref} className="font-bold text-white underline underline-offset-2">
              {pharmacy.phone}
            </a>
            <br />
            Fax {pharmacy.fax}
            <br />
            <a href={`mailto:${pharmacy.email}`} className="text-white underline underline-offset-2">
              {pharmacy.email}
            </a>
          </address>
        </div>

        <div>
          <h2 className="font-display text-lg text-white">Opening hours</h2>
          <dl className="mt-3 space-y-1.5">
            {hoursSummary.map((h) => (
              <div key={h.label} className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                <dt>{h.label}</dt>
                <dd className="font-bold text-white">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="font-display text-lg text-white">On this site</h2>
          <ul className="mt-3 space-y-1.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-4">
            <a href={pharmacy.facebook} className="underline underline-offset-2 hover:text-white">
              Facebook
            </a>
            <a href={pharmacy.instagram} className="underline underline-offset-2 hover:text-white">
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-white/60 sm:px-6">
          © {new Date().getFullYear()} {pharmacy.name}. The information on this site is general and
          doesn’t replace advice from your pharmacist or doctor. In an emergency, call 000.
        </p>
      </div>
    </footer>
  );
}
