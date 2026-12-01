import Image from "next/image";
import Link from "next/link";
import { fullAddress, hoursSummary, nav, pharmacy } from "@/content/site";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="bg-ink text-white/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <span className="inline-block rounded-xl bg-white px-4 py-3">
            <Image src="/images/logo.jpg" alt={pharmacy.name} width={581} height={232} sizes="120px" className="h-12 w-auto" />
          </span>
          <p className="mt-3 max-w-sm">
            Family owned and run by pharmacists {pharmacy.owners}, inside the {pharmacy.building}.
          </p>
          <address className="mt-4 not-italic leading-relaxed">
            {fullAddress}
            <br />
            Phone{" "}
            <a href={pharmacy.phoneHref} className="inline-flex min-h-11 items-center font-bold text-white underline underline-offset-2">
              <span className="tel">{pharmacy.phone}</span>
            </a>
            <br />
            Fax <span className="tel">{pharmacy.fax}</span>
            <br />
            <a href={`mailto:${pharmacy.email}`} className="inline-flex min-h-11 items-center text-white underline underline-offset-2">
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
          <ul className="mt-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 font-display text-lg text-white">Follow and review us</h2>
          <SocialLinks className="mt-3" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-white/60 sm:px-6">
          © <span className="tel">{new Date().getFullYear()}</span> {pharmacy.name}. The information on this site is general and
          doesn’t replace advice from your pharmacist or doctor. In an emergency, call <span className="tel">000</span>.
        </p>
      </div>
    </footer>
  );
}
