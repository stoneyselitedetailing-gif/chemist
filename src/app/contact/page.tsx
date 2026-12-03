import type { Metadata } from "next";
import Image from "next/image";
import { FindUs } from "@/components/FindUs";
import { Container } from "@/components/ui";
import { Mail, Phone } from "lucide-react";
import { pharmacy } from "@/content/site";

export const metadata: Metadata = {
  title: "Find us",
  description:
    "Cockburn Super Clinic Pharmacy, Ground Floor, Unit 2, 11 Wentworth Parade, Success WA 6164. Phone 08 9414 3851. Open 8am to 8pm weekdays, 9am to 5pm Saturday.",
};

export default function ContactPage() {
  return (
    <>
      <FindUs headingLevel={1} />

      <Container className="grid gap-10 py-14 sm:py-16 md:grid-cols-2">
        <section aria-labelledby="contact">
          <h2 id="contact" className="text-3xl font-bold">
            Get in touch
          </h2>
          <ul className="mt-5 space-y-4 text-lg">
            <li className="flex items-center gap-3">
              <Phone className="size-5 text-blue" aria-hidden />
              <a href={pharmacy.phoneHref} className="inline-flex min-h-11 items-center font-bold text-blue underline underline-offset-4">
                <span className="tel">{pharmacy.phone}</span>
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-5 text-blue" aria-hidden />
              <a href={`mailto:${pharmacy.email}`} className="inline-flex min-h-11 items-center font-bold text-blue underline underline-offset-4">
                {pharmacy.email}
              </a>
            </li>
            <li className="pl-8 text-ink-soft">Fax <span className="tel">{pharmacy.fax}</span></li>
          </ul>
        </section>

        <section aria-labelledby="feedback">
          <h2 id="feedback" className="text-3xl font-bold">
            Feedback
          </h2>
          <p className="mt-5 text-lg">
            Your feedback helps us see what we could do better. Call us or send an email, and Nick or Steph will
            get back to you.
          </p>
        </section>
      </Container>

      <Container className="pb-16 sm:pb-20">
        <figure>
          <Image
            src="/images/shopfront.jpg"
            alt="The pharmacy's glass doors with Cockburn Super Clinic Pharmacy on the window"
            width={2048}
            height={1360}
            sizes="(min-width: 1280px) 1200px, calc(100vw - 2rem)"
            className="aspect-[21/9] w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-3 text-ink-soft">
            Look for our glass doors on the ground floor of the Cockburn Health &amp; Community Facility.
          </figcaption>
        </figure>
      </Container>
    </>
  );
}
