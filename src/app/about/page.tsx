import type { Metadata } from "next";
import Image from "next/image";
import { Container, PageHeader } from "@/components/ui";
import { Star } from "lucide-react";
import { googleRating, pharmacy, testimonials } from "@/content/site";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Cockburn Super Clinic Pharmacy is owned and run by brothers Nick and Steph Ng, second-generation pharmacists with 35 years of experience between them.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About us" intro="A family-owned pharmacy, run by the two pharmacists who own it." />

      <Container className="grid items-start gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <figure>
          <Image
            src="/images/nick-steph-and-mum.webp"
            alt="Nick and Steph Ng with their mother at the dispensary counter"
            width={1600}
            height={1101}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="w-full rounded-2xl"
          />
          <figcaption className="mt-3 text-ink-soft">Nick and Steph with their mother, their mentor and role model.</figcaption>
        </figure>
        <div className="space-y-4 text-lg">
          <h2 className="text-3xl font-bold">Nick and Steph Ng</h2>
          <p>
            Brothers Stephane and Nicolas Ng are co-owners of the pharmacy, with 35 years of pharmacy experience
            between them.
          </p>
          <p>
            Nick has looked after the local community since 2003. Before opening here, he owned Gateways Amcal
            Max at Cockburn Gateway Shopping City.
          </p>
          <p>
            They’re second-generation pharmacists. Their mother, their mentor and role model, was a community
            pharmacist at Northlake Pharmacy in Myaree.
          </p>
          <p>
            “We take personal pride in looking after you and your family, and we value the trust you place in
            us.”
          </p>
        </div>
      </Container>

      <Container className="pb-16 sm:pb-20">
        <figure>
          <Image
            src="/images/team-three-staff.jpg"
            alt="Nick and Steph with a member of the pharmacy team at the Health Advice counter"
            width={1600}
            height={1200}
            sizes="(min-width: 1024px) 1000px, 100vw"
            className="aspect-[16/9] w-full rounded-2xl object-cover object-top"
          />
          <figcaption className="mt-3 text-ink-soft">
            Our team at the Health Advice counter. Ask any of us, we’re happy to help.
          </figcaption>
        </figure>
      </Container>

      <section id="reviews" aria-labelledby="reviews-h" className="bg-mist py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="reviews-h" className="text-3xl font-bold sm:text-4xl">
                What our customers say
              </h2>
              <p className="mt-3 flex items-center gap-2 text-lg text-ink-soft">
                <span className="flex gap-0.5 text-blue" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </span>
                {googleRating.score} out of 5 from {googleRating.count} Google reviews
              </p>
            </div>
            <a
              href={pharmacy.googleReviews}
              target="_blank"
              rel="noopener"
              className="btn inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-blue px-6 py-3 font-bold text-blue hover:bg-blue hover:text-white"
            >
              <Star className="size-4" aria-hidden />
              Read and leave Google reviews
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <div className="mt-10 columns-1 gap-10 md:columns-2 lg:columns-3">
            {testimonials.map((t) => (
              <figure key={t.who} className="mb-10 break-inside-avoid border-l-4 border-lime pl-5">
                <blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-3 text-ink-soft">{t.who} · Google review</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
