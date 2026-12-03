import type { Metadata } from "next";
import Image from "next/image";
import { HeartHandshake, Quote } from "lucide-react";
import { CallButton, Container, PageHeader, TextLink } from "@/components/ui";
import {
  GoogleG,
  GoogleRatingBadge,
  GoogleSource,
} from "@/components/GoogleRating";
import { googleRating, pharmacy, testimonials } from "@/content/site";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Cockburn Super Clinic Pharmacy is owned and run by brothers Nick and Steph Ng, second-generation pharmacists with 35 years of experience between them.",
};

const story = [
  {
    when: "Where it started",
    title: "Our mum, the pharmacist",
    text: "Our mother was a community pharmacist at Northlake Pharmacy in Myaree. She’s our mentor and role model, and the reason we do this job.",
    tint: "bg-peach",
  },
  {
    when: "2003",
    title: "Nick starts in Cockburn",
    text: "Nick starts looking after the local community, and has been here for Cockburn ever since.",
    tint: "bg-ice",
  },
  {
    when: "Cockburn Gateway",
    title: "Gateways Amcal Max",
    text: "Before opening here, Nick owned Gateways Amcal Max at Cockburn Gateway Shopping City.",
    tint: "bg-leaf",
  },
  {
    when: "Today",
    title: "Cockburn Super Clinic Pharmacy",
    text: "Nick and Steph own the pharmacy together and work in it themselves, with 35 years of experience between them.",
    tint: "bg-white ring-1 ring-line",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About us"
        intro="A family-owned pharmacy, run by the two pharmacists who own it."
      />

      {/* Who we are */}
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <figure>
          <div className="relative">
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-amber sm:translate-x-5 sm:translate-y-5"
            />
            <div className="relative overflow-hidden rounded-[2rem] bg-white p-2 ring-1 ring-line sm:p-3">
              <Image
                src="/images/nick-steph-and-mum.webp"
                alt="Nick and Steph Ng with their mother at the dispensary counter"
                width={2400}
                height={1651}
                sizes="(min-width: 1280px) 620px, (min-width: 1024px) 52vw, calc(100vw - 3rem)"
                className="w-full rounded-[1.5rem]"
              />
            </div>
          </div>
          <figcaption className="mt-6 text-ink-soft sm:mt-8">
            Nick and Steph with their mum, who taught them the job.
          </figcaption>
        </figure>

        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-leaf px-4 py-1.5 text-sm font-bold text-lime-deep">
            <HeartHandshake className="size-4" aria-hidden />
            Second-generation pharmacists
          </p>
          <h2 className="mt-5 text-[2rem] leading-tight font-bold sm:text-[2.75rem]">
            Nick and Steph Ng
          </h2>
          <p className="mt-5 text-lg">
            Brothers Stephane and Nicolas Ng co-own the pharmacy, with 35 years
            of pharmacy experience between them.
          </p>

          <blockquote className="relative mt-8 rounded-[1.75rem] bg-sand p-6 pl-16 sm:p-7 sm:pl-20">
            <Quote
              aria-hidden
              className="absolute top-6 left-5 size-8 text-amber sm:left-7"
            />
            <p className="font-display text-xl leading-snug font-semibold sm:text-2xl">
              We take personal pride in looking after you and your family, and
              we value the trust you place in us.
            </p>
            <footer className="mt-3 text-ink-soft">Nick and Steph</footer>
          </blockquote>

          <dl className="mt-10 grid grid-cols-3 gap-3 [&>div]:flex [&>div]:flex-col-reverse [&>div]:justify-end">
            <div className="rounded-2xl bg-ice p-4 text-center">
              <dt className="mt-1 text-sm text-ink-soft">In Cockburn since</dt>
              <dd className="font-display text-3xl font-bold text-blue sm:text-4xl">
                2003
              </dd>
            </div>
            <div className="rounded-2xl bg-leaf p-4 text-center">
              <dt className="mt-1 text-sm text-ink-soft">
                Years of experience
              </dt>
              <dd className="font-display text-3xl font-bold text-lime-deep sm:text-4xl">
                35
              </dd>
            </div>
            <div className="relative rounded-2xl bg-peach p-4 text-center">
              <span
                aria-hidden
                className="absolute -top-4 left-1/2 grid size-9 -translate-x-1/2 place-items-center rounded-full bg-white shadow-raised ring-1 ring-line"
              >
                <GoogleG className="size-5" />
              </span>
              <dt className="mt-1 text-sm text-ink-soft">Google rating</dt>
              <dd className="font-display text-3xl font-bold text-amber-text sm:text-4xl">
                {googleRating.score}★
              </dd>
            </div>
          </dl>
        </div>
      </Container>

      {/* Our story */}
      <section aria-labelledby="story-h" className="bg-mist py-16 sm:py-20">
        <Container>
          <h2 id="story-h" className="text-3xl font-bold sm:text-4xl">
            Our story
          </h2>
          <ol className="relative mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <span
              aria-hidden
              className="absolute top-5 right-8 left-8 hidden h-1 rounded-full bg-sky lg:block"
            />
            {story.map((s, i) => (
              <li key={s.title} className="relative flex flex-col">
                <span
                  aria-hidden
                  className="relative z-10 grid size-11 place-items-center rounded-full bg-blue font-display text-lg font-bold text-white ring-4 ring-mist"
                >
                  {i + 1}
                </span>
                <div className={`mt-4 flex-1 rounded-[1.75rem] p-6 ${s.tint}`}>
                  <p className="font-display text-sm font-bold tracking-wide text-ink-soft uppercase">
                    {s.when}
                  </p>
                  <h3 className="mt-1 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* The team */}
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">Meet the team</h2>
          <p className="mt-4 text-lg">
            Nick and Steph work alongside a friendly team at the Health Advice
            counter. Ask any of us, we’re happy to help.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <CallButton />
            <TextLink href="/contact">Find us</TextLink>
          </div>
        </div>
        {/* Capped at the photo's own size: it's a 1600px image, so wider would look soft. */}
        <figure className="mx-auto w-full max-w-2xl rotate-1 rounded-lg bg-white p-3 pb-4 shadow-raised ring-1 ring-line">
          <Image
            src="/images/team-three-staff.jpg"
            alt="Nick and Steph with a member of the pharmacy team at the Health Advice counter"
            width={1600}
            height={1200}
            sizes="(min-width: 1024px) 640px, calc(100vw - 3.5rem)"
            className="aspect-[4/3] w-full rounded object-cover"
          />
          <figcaption className="mt-3 text-center font-display font-bold text-ink-soft">
            The team
          </figcaption>
        </figure>
      </Container>

      <section
        id="reviews"
        aria-labelledby="reviews-h"
        className="bg-mist py-16 sm:py-20"
      >
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="reviews-h" className="text-3xl font-bold sm:text-4xl">
                What our customers say
              </h2>
              <GoogleRatingBadge className="mt-4" />
            </div>
            <a
              href={pharmacy.googleReviews}
              target="_blank"
              rel="noopener"
              className="btn inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-blue px-6 py-3 font-bold text-blue hover:bg-blue hover:text-white"
            >
              <GoogleG className="size-5" />
              Read and leave Google reviews
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <div className="mt-10 columns-1 gap-6 md:columns-2 lg:columns-3">
            {testimonials.map((t) => (
              <figure
                key={t.who}
                className="mb-6 break-inside-avoid rounded-[1.75rem] bg-white p-6 ring-1 ring-line"
              >
                <Quote aria-hidden className="size-6 text-amber" />
                <blockquote className="mt-3 text-lg leading-relaxed">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-bold">{t.who}</span>
                  <GoogleSource />
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
