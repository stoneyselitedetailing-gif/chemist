import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  Baby,
  Car,
  Clock,
  Droplet,
  Footprints,
  HeartHandshake,
  Leaf,
  Moon,
  Package,
  Pill,
  Stethoscope,
  Syringe,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { DispensingLabel } from "@/components/DispensingLabel";
import { FindUs } from "@/components/FindUs";
import { GoogleG, GoogleRatingBadge, GoogleSource, RatingStars } from "@/components/GoogleRating";
import { BrandCross, BookButton, CallButton, Container, TextLink } from "@/components/ui";
import { googleRating, testimonials } from "@/content/site";

/** Hand-drawn style underline, used once in the hero. */
function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden className={className}>
      <path
        d="M3 14 C 50 4, 90 18, 140 10 S 230 4, 297 11"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

const quickHelp: {
  href: string;
  icon: LucideIcon;
  title: string;
  text: string;
  cta: string;
  bg: string;
  iconBg: string;
}[] = [
  {
    href: "/vaccinations",
    icon: Syringe,
    title: "Vaccinations",
    text: "Flu, COVID-19, whooping cough and more, for anyone aged 5 and over.",
    cta: "See costs and booking",
    bg: "bg-peach",
    iconBg: "bg-amber text-ink",
  },
  {
    href: "/sleep-apnoea",
    icon: Moon,
    title: "Sleep apnoea",
    text: "Home sleep tests with no GP referral, plus CPAP trials and $50 same-day servicing.",
    cta: "See how it works",
    bg: "bg-ice",
    iconBg: "bg-blue text-white",
  },
  {
    href: "/services/medication-management",
    icon: Pill,
    title: "Your scripts",
    text: "Scripts on file, SMS reminders when a repeat is due, Webster-paks and MedsChecks.",
    cta: "Manage your medicines",
    bg: "bg-leaf",
    iconBg: "bg-lime text-white",
  },
];

const helpWith: { href: string; label: string; icon: LucideIcon; tint: string }[] = [
  { href: "/services/pharmacist-services", label: "UTI treatment", icon: Stethoscope, tint: "bg-ice" },
  { href: "/services/pharmacist-services#explain", label: "Medical certificates", icon: Stethoscope, tint: "bg-peach" },
  { href: "/services/equipment", label: "Crutches and wheelchairs", icon: Accessibility, tint: "bg-leaf" },
  { href: "/services/diabetes", label: "Diabetes supplies", icon: Droplet, tint: "bg-ice" },
  { href: "/services/asthma", label: "Asthma and inhalers", icon: Wind, tint: "bg-peach" },
  { href: "/services/babies", label: "Breast pump hire", icon: Baby, tint: "bg-leaf" },
  { href: "/services/quit-smoking", label: "Quitting smoking", icon: HeartHandshake, tint: "bg-ice" },
  { href: "/services/feet", label: "Heel pain", icon: Footprints, tint: "bg-peach" },
  { href: "/services/wholistic", label: "Practitioner vitamins", icon: Leaf, tint: "bg-leaf" },
  { href: "/services/pharmacist-services#faqs", label: "Emergency contraception", icon: Stethoscope, tint: "bg-ice" },
  { href: "/services/medication-management#explain", label: "Webster-paks", icon: Pill, tint: "bg-peach" },
  { href: "/faqs#counter", label: "Parcel pick-up", icon: Package, tint: "bg-leaf" },
];

const polaroids = [
  { src: "/images/shopfront.jpg", w: 2048, h: 1360, alt: "The pharmacy’s glass doors with Cockburn Super Clinic Pharmacy on the window", caption: "Front entrance", tilt: "-rotate-2" },
  { src: "/images/team-three-staff.jpg", w: 1600, h: 1200, alt: "Nick and Steph with a member of the team at the Health Advice counter", caption: "The team", tilt: "rotate-1" },
  { src: "/images/store-floor-wide.jpg", w: 2048, h: 1360, alt: "The bright shop floor with the Health Advice and Prescriptions counters", caption: "Inside the pharmacy", tilt: "-rotate-1" },
  { src: "/images/pharmacy-floor.webp", w: 2400, h: 1800, alt: "Shelves of health aids, first aid and everyday products", caption: "Health aids", tilt: "rotate-2" },
];

export default function Home() {
  return (
    <>
      {/* 1. Hero: personal and warm */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute top-24 -left-24 hidden size-72 rounded-full bg-peach/70 lg:block" />
        <Container className="relative grid items-center gap-12 pt-10 pb-16 sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pt-16 lg:pb-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-leaf px-4 py-1.5 font-bold text-lime-deep">
              <span aria-hidden className="size-2 rounded-full bg-lime" />
              Family owned in Success since 2003
            </p>
            <h1 className="mt-6 text-[2.9rem] leading-[1.08] font-bold sm:text-6xl lg:text-[4.4rem]">
              Hi, we’re{" "}
              <span className="whitespace-nowrap">
                <span className="relative inline-block">
                  Nick &amp; Steph
                  <Squiggle className="absolute -bottom-2 left-0 h-3 w-full text-amber sm:-bottom-3 sm:h-4" />
                </span>
                ,
              </span>{" "}
              your local pharmacists.
            </h1>
            <p className="mt-7 max-w-xl text-lg text-ink-soft sm:text-xl">
              Brothers and second-generation pharmacists inside the Cockburn Super Clinic in Success. Scripts,
              vaccinations and sleep testing, open until 8pm on weekdays, with underground parking.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CallButton className="w-full sm:w-auto" />
              <BookButton className="w-full sm:w-auto" />
            </div>
            <GoogleRatingBadge className="mt-8" />
          </div>

          <div>
            <div className="relative">
            {/* Light-blue frame and photo share one shape, so the edges always line up. */}
            <div className="hero-photo blob relative overflow-hidden bg-sky p-2 sm:p-3">
            <div className="blob overflow-hidden">
              <Image
                src="/images/pharmacists-prescriptions-counter.jpg"
                alt="Pharmacists Steph and Nick Ng behind the dispensary counter"
                width={2048}
                height={1546}
                priority
                sizes="(min-width: 1024px) 600px, calc(100vw - 3rem)"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            </div>
            </div>
            {/* Sits below the photo (only touching the counter at the bottom) so both pharmacists stay visible. */}
            <div className="hero-label relative mt-8 lg:-mt-6 lg:ml-auto lg:w-[23rem]">
              <DispensingLabel className="sticker" />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Quick help: three big colourful tiles */}
      <section aria-labelledby="quick" className="pt-10 pb-20 lg:pt-20">
        <Container>
          <h2 id="quick" className="text-[2rem] font-bold sm:text-[2.6rem]">
            Our main services
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {quickHelp.map(({ href, icon: Icon, title, text, cta, bg, iconBg }) => (
              <Link
                key={href}
                href={href}
                className={`group flex flex-col rounded-[2rem] p-7 transition-transform duration-200 hover:-translate-y-1 active:translate-y-0 sm:p-8 ${bg}`}
              >
                <span className={`grid size-16 place-items-center rounded-2xl ${iconBg}`}>
                  <Icon className="size-8" aria-hidden />
                </span>
                <h3 className="mt-6 text-3xl font-bold">{title}</h3>
                <p className="mt-3 text-lg text-ink-soft">{text}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 font-bold text-blue">
                  {cta}
                  <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Family story */}
      <section aria-labelledby="story" className="overflow-hidden bg-sand py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-md">
            <div aria-hidden className="absolute -top-5 -right-5 size-28 rounded-full bg-amber/80" />
            <div aria-hidden className="absolute -bottom-6 -left-6 size-20 rounded-full bg-lime/70" />
            <Image
              src="/images/nick-steph-and-mum-square.webp"
              alt="Nick and Steph Ng with their mother at the dispensary counter"
              width={1800}
              height={1800}
              sizes="(min-width: 1024px) 448px, min(448px, calc(100vw - 2rem))"
              className="relative aspect-square w-full rounded-t-full rounded-b-[2.5rem] object-cover ring-8 ring-cream"
            />
          </div>
          <div>
            <h2 id="story" className="text-[2rem] font-bold sm:text-[2.75rem]">
              Pharmacy runs in our family
            </h2>
            <p className="mt-6 text-lg">
              We learned the job from our mum, our mentor and role model, who was a community pharmacist at
              Northlake Pharmacy in Myaree.
            </p>
            <p className="mt-4 text-lg">
              Nick has looked after the Cockburn community since 2003, and between us we have 35 years of
              pharmacy experience. We own the pharmacy and work in it ourselves, and customers tell us
              they like that we remember their names.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-3 [&>div]:flex [&>div]:flex-col-reverse [&>div]:justify-end">
              <div className="rounded-2xl bg-cream p-4 text-center">
                <dt className="mt-1 text-sm text-ink-soft">Serving Cockburn since</dt>
                <dd className="font-display text-3xl font-bold text-blue sm:text-4xl">2003</dd>
              </div>
              <div className="rounded-2xl bg-cream p-4 text-center">
                <dt className="mt-1 text-sm text-ink-soft">Years of experience</dt>
                <dd className="font-display text-3xl font-bold text-lime-deep sm:text-4xl">35</dd>
              </div>
              <div className="relative rounded-2xl bg-cream p-4 text-center">
                <span
                  aria-hidden
                  className="absolute -top-4 left-1/2 grid size-9 -translate-x-1/2 place-items-center rounded-full bg-white shadow-raised ring-1 ring-line"
                >
                  <GoogleG className="size-5" />
                </span>
                <dt className="mt-1 text-sm text-ink-soft">Google rating</dt>
                <dd className="font-display text-3xl font-bold text-amber-text sm:text-4xl">{googleRating.score}★</dd>
              </div>
            </dl>
            <div className="mt-8">
              <TextLink href="/about">Read our story</TextLink>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Everything we help with, as a cloud of bubbles */}
      <section aria-labelledby="help-with" className="py-20 sm:py-28">
        <Container className="text-center">
          <h2 id="help-with" className="mx-auto max-w-2xl text-[2rem] font-bold sm:text-[2.75rem]">
            Other services
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">
            From a script reminder to a wheelchair for the weekend. If you’re not sure, just ask us.
          </p>
          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            {helpWith.map(({ href, label, icon: Icon, tint }) => (
              <li key={label}>
                <Link
                  href={href}
                  className={`btn inline-flex min-h-12 items-center gap-2.5 rounded-full px-5 py-3 text-lg font-bold text-ink hover:bg-blue hover:text-white ${tint}`}
                >
                  <Icon className="size-5" aria-hidden />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <TextLink href="/services">See every service</TextLink>
          </div>
        </Container>
      </section>

      {/* 5. Reviews: a row of cards that slides on phones */}
      <section aria-labelledby="reviews" className="overflow-hidden bg-ice py-20 sm:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="reviews" className="text-[2rem] font-bold sm:text-[2.75rem]">
                What our customers say
              </h2>
              <p className="mt-3 text-lg text-ink-soft">
                Rated {googleRating.score} out of 5 from {googleRating.count} Google reviews.
              </p>
            </div>
            <TextLink href="/about#reviews">Read more reviews</TextLink>
          </div>
        </Container>
        <div
          role="region"
          aria-label="Customer reviews, scroll sideways for more"
          tabIndex={0}
          className="mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory gap-5 overflow-x-auto px-4 pt-1 pb-6 sm:px-6"
        >
          {testimonials.slice(0, 6).map((t, i) => (
            <figure
              key={t.who}
              className={`flex w-[85%] shrink-0 snap-start flex-col rounded-[2rem] bg-cream p-7 sm:w-[22rem] ${
                i % 2 ? "sm:mt-8" : ""
              }`}
            >
              <RatingStars />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className="font-bold">{t.who}</span>
                <GoogleSource />
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 6. Polaroid photos of the shop */}
      <section aria-labelledby="inside" className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="inside" className="text-[2rem] font-bold sm:text-[2.75rem]">
                Visit the pharmacy
              </h2>
              <p className="mt-3 max-w-xl text-lg text-ink-soft">
                We’re on the ground floor of the Cockburn Health &amp; Community Facility, with underground
                parking in the building.
              </p>
            </div>
            <TextLink href="/contact">Get directions</TextLink>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-4">
            {polaroids.map((p) => (
              <li key={p.src} className={`flex flex-col rounded-lg bg-white p-2.5 pb-3 shadow-raised ring-1 ring-line sm:p-3 sm:pb-4 ${p.tilt}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  sizes="(min-width: 1024px) 270px, calc(50vw - 2.5rem)"
                  className="aspect-square w-full rounded object-cover"
                />
                <p className="mt-2.5 truncate text-center font-display font-bold text-ink-soft sm:mt-3">{p.caption}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 7. Warm call to action */}
      <section aria-labelledby="ask" className="px-4 pb-20 sm:px-6 sm:pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-amber px-7 py-12 sm:px-14 sm:py-16">
          <div aria-hidden className="absolute -top-16 -right-16 size-64 rounded-full bg-amber-deep/40" />
          <BrandCross className="top-1/2 right-16 hidden size-44 -translate-y-1/2 bg-white lg:block" />
          <BrandCross className="top-1/2 right-[7.83rem] hidden size-[3.75rem] -translate-y-1/2 bg-blue lg:block" />
          <div className="relative max-w-2xl lg:pr-40">
            <h2 id="ask" className="text-[2rem] font-bold text-ink sm:text-5xl">
              Have a question? Call us or visit.
            </h2>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-lg font-bold text-ink">
              <li className="flex items-center gap-2">
                <Clock className="size-5" aria-hidden /> Open until 8pm weekdays
              </li>
              <li className="flex items-center gap-2">
                <Car className="size-5" aria-hidden /> Underground parking
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <CallButton />
              <Link
                href="/contact"
                className="btn inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-ink hover:bg-cream"
              >
                Get directions
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FindUs />
    </>
  );
}
