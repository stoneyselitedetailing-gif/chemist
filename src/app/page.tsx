import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  Baby,
  Banknote,
  Car,
  Check,
  ChevronRight,
  Clock,
  Droplet,
  Leaf,
  Moon,
  Package,
  PackageSearch,
  Pill,
  Quote,
  Smartphone,
  Stethoscope,
  Syringe,
  Users,
  type LucideIcon,
} from "lucide-react";
import { DispensingLabel } from "@/components/DispensingLabel";
import { FindUs } from "@/components/FindUs";
import { GoogleRatingBadge, GoogleSource, RatingStars } from "@/components/GoogleRating";
import { BookButton, BrandCross, CallButton, Container, SectionHeading, TextLink } from "@/components/ui";
import { convenience, googleRating, testimonials } from "@/content/site";

// Icon colours come from the three colours in the pharmacy's logo.
const tone = {
  blue: "bg-blue text-white",
  green: "bg-lime text-white",
  amber: "bg-amber text-ink",
  sky: "bg-sky text-ink",
} as const;
type Tone = keyof typeof tone;

const proof: { icon: LucideIcon; tone: Tone; title: string; text: string }[] = [
  { icon: Clock, tone: "green", title: "Open until 8pm", text: "Monday to Friday, and Saturday 9am to 5pm" },
  { icon: Users, tone: "blue", title: "35 years’ experience", text: "Shared by pharmacists Nick and Steph Ng" },
  { icon: Moon, tone: "amber", title: "Sleep tests, no referral", text: "A specialist’s report in about 5 days" },
  { icon: Car, tone: "sky", title: "Underground parking", text: "Inside the Cockburn Health & Community Facility" },
];

const serviceIcons: Record<string, [LucideIcon, Tone]> = {
  "/services/pharmacist-services": [Stethoscope, "blue"],
  "/services/medication-management": [Pill, "green"],
  "/services/equipment": [Accessibility, "amber"],
  "/services/diabetes": [Droplet, "sky"],
  "/services/babies": [Baby, "amber"],
  "/services/wholistic": [Leaf, "green"],
};

const counterIcons: [LucideIcon, Tone][] = [
  [Package, "blue"],
  [Banknote, "green"],
  [PackageSearch, "amber"],
  [Smartphone, "sky"],
];

const gallery = [
  { src: "/images/shopfront.jpg", w: 2048, h: 1360, alt: "The pharmacy’s glass doors with Cockburn Super Clinic Pharmacy on the window", cls: "col-span-2 row-span-2" },
  { src: "/images/store-floor-wide.jpg", w: 2048, h: 1360, alt: "The shop floor, with the Health Advice and Prescriptions counters", cls: "col-span-2" },
  { src: "/images/team-three-staff.jpg", w: 1600, h: 1200, alt: "Nick and Steph with a member of the team at the Health Advice counter", cls: "" },
  { src: "/images/entrance.webp", w: 1400, h: 1050, alt: "Health aids and everyday products near the entrance", cls: "" },
];

const moreServices: { href: string; title: string; text: string }[] = [
  {
    href: "/services/pharmacist-services",
    title: "Pharmacist services",
    text: "UTI treatment, medical certificates, emergency contraception and injections, without a GP visit.",
  },
  {
    href: "/services/medication-management",
    title: "Managing your medicines",
    text: "Webster-paks, scripts on file, SMS reminders when a script is due, and MedsChecks.",
  },
  {
    href: "/services/equipment",
    title: "Equipment hire",
    text: "Crutches, wheelchairs, breast pumps, shower and toilet chairs, plus braces and supports.",
  },
  {
    href: "/services/diabetes",
    title: "Diabetes and asthma",
    text: "NDSS supplies, glucose monitors, CGM consumables, spacers and inhaler technique checks.",
  },
  {
    href: "/services/babies",
    title: "Babies and new parents",
    text: "Baby scales, breast pumps to buy or hire, bottles and soothers.",
  },
  {
    href: "/services/wholistic",
    title: "Wholistic health",
    text: "Practitioner vitamins, a gut health clinic and naturopath visits.",
  },
];


function FactChips({ items, tone }: { items: string[]; tone: "light" | "dark" }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
      {items.map((f) => (
        <li key={f} className={`flex items-center gap-2 font-bold ${tone === "light" ? "text-ink" : "text-white"}`}>
          <Check className={`size-4 shrink-0 ${tone === "light" ? "text-amber-deep" : "text-sky"}`} aria-hidden />
          {f}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  const [featured, ...otherReviews] = testimonials;

  return (
    <>
      {/* Hero: brand blue */}
      <section className="hero-blue relative overflow-hidden text-white">
        <BrandCross className="-top-24 -right-24 hidden size-[30rem] bg-white/[0.06] lg:block" />
        <Container className="relative grid items-center gap-10 pt-10 pb-28 sm:pt-14 lg:grid-cols-[1fr_1.12fr] lg:gap-16 lg:pt-16 lg:pb-32">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-bold text-white ring-1 ring-white/25">
              <span aria-hidden className="size-2 rounded-full bg-lime" />
              Family owned in Success since 2003
            </p>
            <h1 className="mt-5 text-[2.75rem] leading-[1.1] font-bold sm:text-6xl lg:text-[4.25rem]">
              Your family pharmacy at the <span className="text-sky">Cockburn Super Clinic</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85 sm:text-xl">
              Scripts, vaccinations, sleep apnoea testing and straight answers from Nick and Steph Ng, brothers
              and second-generation pharmacists.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CallButton variant="light" className="w-full sm:w-auto" />
              <BookButton className="w-full sm:w-auto" />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-6 lg:flex-col lg:gap-0">
            <div className="hero-photo relative">
              <Image
                src="/images/pharmacists-prescriptions-counter.jpg"
                alt="Pharmacists Steph and Nick Ng behind the dispensary counter"
                width={2048}
                height={1546}
                priority
                sizes="(min-width: 1024px) 620px, 100vw"
                className="w-full rounded-2xl object-cover ring-[6px] ring-white/15"
              />
            </div>
            <DispensingLabel className="hero-label relative text-ink lg:-mt-8 lg:ml-6 lg:w-[26rem]" />
          </div>
        </Container>
      </section>

      {/* Key facts, overlapping the bottom of the hero */}
      <section aria-label="Why locals choose us" className="relative -mt-16">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {proof.map(({ icon: Icon, tone: t, title, text }) => (
              <li key={title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-raised ring-1 ring-line lg:flex-col lg:p-6">
                <span className={`grid size-12 shrink-0 place-items-center rounded-full ${tone[t]}`}>
                  <Icon className="size-6" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-lg leading-tight font-bold">{title}</p>
                  <p className="mt-1 text-[0.9375rem] leading-normal text-ink-soft">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Two things they're known for */}
      <section aria-labelledby="known-for" className="pt-16 pb-20 sm:pt-20">
        <Container>
          <h2 id="known-for" className="sr-only">
            Main services
          </h2>
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-2xl bg-[#fff4e3] p-7 sm:p-10">
              <span className="grid size-14 place-items-center rounded-2xl bg-amber text-ink">
                <Syringe className="size-7" aria-hidden />
              </span>
              <h3 className="mt-6 text-3xl font-bold sm:text-[2.1rem]">Vaccinations for everyone aged 5 and over</h3>
              <p className="mt-3 max-w-lg text-lg text-ink-soft">
                Flu, COVID-19, whooping cough, MMR, HPV and the free pregnancy vaccines. Book online, or walk in
                and we’ll fit you in when we can.
              </p>
              <FactChips tone="light" items={["Ages 5 and over", "$15 admin fee", "Walk-ins when we can"]} />
              <div className="relative mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <BookButton />
                <TextLink href="/vaccinations">See costs and what to bring</TextLink>
              </div>
            </article>

            <article className="relative overflow-hidden rounded-2xl bg-ink p-7 text-white sm:p-10">
              <span className="grid size-14 place-items-center rounded-2xl bg-sky text-ink">
                <Moon className="size-7" aria-hidden />
              </span>
              <h3 className="mt-6 text-3xl font-bold sm:text-[2.1rem]">Sleep apnoea testing, no referral needed</h3>
              <p className="mt-3 max-w-lg text-lg text-white/75">
                Take a sleep test at home and get a sleep specialist’s report. We trial, set up and service CPAP
                machines from every major brand, with free aftercare for any machine you buy here.
              </p>
              <FactChips tone="dark" items={["No GP referral", "Report in about 5 days", "$50 same-day CPAP service"]} />
              <Link
                href="/sleep-apnoea"
                className="btn relative mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-ink hover:bg-sky"
              >
                Explore sleep apnoea care
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </article>
          </div>
        </Container>
      </section>

      {/* Everything else: laid out like the shop's own directory signs */}
      <section aria-labelledby="also" className="bg-mist py-20 sm:py-24">
        <Container className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <figure className="lg:sticky lg:top-28">
            <Image
              src="/images/store-floor-wide.jpg"
              alt="Inside the pharmacy, with the Health Advice and Prescriptions signs above the shelves"
              width={2048}
              height={1360}
              sizes="(min-width: 1024px) 520px, 100vw"
              className="aspect-[4/3] w-full rounded-2xl object-cover ring-1 ring-line"
            />
            <figcaption className="mt-3 text-ink-soft">
              Health aids, health advice and prescriptions, all on the ground floor.
            </figcaption>
          </figure>

          <div>
            <SectionHeading
              id="also"
              title="Everything else, under one roof"
              intro="From a script reminder to a wheelchair for the weekend, ask us first."
            />
            <ul className="mt-8 overflow-hidden rounded-2xl border border-line bg-white">
              {moreServices.map(({ href, title, text }) => {
                const [Icon, t] = serviceIcons[href];
                return (
                <li key={href} className="border-b border-line last:border-b-0">
                  <Link
                    href={href}
                    className="group flex items-center gap-5 px-5 py-5 sm:px-6 transition-colors hover:bg-[#fbfdfe] focus-visible:relative active:bg-mist"
                  >
                    <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${tone[t]}`}>
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-xl font-bold text-ink group-hover:text-blue">{title}</span>
                      <span className="mt-1 block text-ink-soft">{text}</span>
                    </span>
                    <span className="hidden shrink-0 items-center gap-1 font-bold text-blue sm:inline-flex">
                      Learn more
                      <ChevronRight className="size-5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                    <ChevronRight className="size-5 shrink-0 text-blue sm:hidden" aria-hidden />
                  </Link>
                </li>
                );
              })}
            </ul>
            <div className="mt-6">
              <TextLink href="/services">See every service</TextLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Convenience */}
      <section aria-labelledby="counter" className="py-20 sm:py-24">
        <Container>
          <SectionHeading id="counter" title="Also at the counter" />
          <ul className="mt-8 grid gap-x-12 gap-y-2 sm:grid-cols-2">
            {convenience.map((c, i) => {
              const [Icon, t] = counterIcons[i];
              return (
                <li key={c.title} className="flex gap-4 border-t border-line py-5">
                  <span className={`grid size-11 shrink-0 place-items-center rounded-full ${tone[t]}`}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold">{c.title}</h3>
                    <p className="mt-1.5 max-w-prose text-ink-soft">{c.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Stats band */}
      <section aria-label="Cockburn Super Clinic Pharmacy in numbers" className="bg-ink text-white">
        <Container className="py-14">
          <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4 [&>div]:flex [&>div]:flex-col-reverse">
            <div>
              <dt className="mt-1 text-white/75">Serving Cockburn since</dt>
              <dd className="font-display text-5xl font-bold text-sky">2003</dd>
            </div>
            <div>
              <dt className="mt-1 text-white/75">Years of pharmacy experience</dt>
              <dd className="font-display text-5xl font-bold text-lime">35</dd>
            </div>
            <div>
              <dt className="mt-1 text-white/75">Generation of pharmacists</dt>
              <dd className="font-display text-5xl font-bold text-amber">2nd</dd>
            </div>
            <div>
              <dt className="mt-1 text-white/75">Google rating, from {googleRating.count} reviews</dt>
              <dd className="font-display text-5xl font-bold text-white">
                {googleRating.score}
                <span className="ml-1 text-3xl text-[#FBBC05]" aria-hidden>★</span>
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* Gallery */}
      <section aria-labelledby="inside" className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="inside"
            title="Inside the pharmacy"
            intro="Bright, modern and easy to get around, on the ground floor of the Cockburn Health & Community Facility."
            action={<TextLink href="/contact">Get directions</TextLink>}
          />
          <div className="mt-10 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 lg:auto-rows-[14rem] lg:grid-cols-4">
            {gallery.map((g) => (
              <div key={g.src} className={`overflow-hidden rounded-2xl bg-mist ${g.cls}`}>
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={g.w}
                  height={g.h}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="size-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* About */}
      <section aria-labelledby="about" className="bg-mist py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div className="relative pb-0 lg:pr-12 lg:pb-20">
            <Image
              src="/images/nick-steph-and-mum.webp"
              alt="Nick and Steph Ng with their mother at the dispensary counter"
              width={1600}
              height={1101}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="w-full rounded-2xl object-cover shadow-raised ring-1 ring-line"
            />
            <Image
              src="/images/entrance.webp"
              alt="Inside the pharmacy, with the health advice and prescriptions counters"
              width={1400}
              height={1050}
              sizes="260px"
              className="absolute right-0 bottom-0 hidden w-[46%] rounded-xl border-[6px] border-white object-cover shadow-raised lg:block"
            />
          </div>
          <div>
            <SectionHeading id="about" title="Two brothers, 35 years of pharmacy between them" />
            <p className="mt-6 text-lg">
              Steph and Nick Ng own and run the pharmacy themselves. Nick has looked after the Cockburn community
              since 2003. They learned the job from their mother, who was a community pharmacist at Northlake
              Pharmacy in Myaree.
            </p>
            <p className="mt-4 text-lg">
              Customers say they remember names, take time to explain medicines and track down stock other
              pharmacies don’t carry.
            </p>
            <div className="mt-8">
              <TextLink href="/about">Meet Nick and Steph</TextLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Reviews, then the call to action */}
      <section aria-labelledby="reviews" className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="reviews"
            title="What locals say"
            action={<TextLink href="/about#reviews">Read more reviews</TextLink>}
          />
          <GoogleRatingBadge className="mt-6" />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <figure className="relative overflow-hidden rounded-2xl bg-blue p-8 text-white sm:p-12">
              <div className="flex items-center justify-between gap-4">
                <Quote className="size-10 text-sky" aria-hidden />
                <RatingStars />
              </div>
              <blockquote className="relative mt-5 font-display text-2xl leading-snug font-semibold sm:text-[1.75rem]">
                {featured.quote}
              </blockquote>
              <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="text-white/80">{featured.who}</span>
                <GoogleSource tone="dark" />
              </figcaption>
            </figure>
            <div className="grid gap-6">
              {otherReviews.slice(0, 2).map((t) => (
                <figure key={t.who} className="rounded-2xl border border-line p-7">
                  <RatingStars />
                  <blockquote className="mt-3 text-lg leading-relaxed">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-bold text-ink-soft">{t.who}</span>
                    <GoogleSource />
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="ask" className="px-4 pb-20 sm:px-6 sm:pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-ink px-7 py-12 text-white sm:px-14 sm:py-16">
          <BrandCross className="top-1/2 right-14 hidden size-52 -translate-y-1/2 bg-blue lg:block" />
          <BrandCross className="top-1/2 right-[7.75rem] hidden size-[4.5rem] -translate-y-1/2 bg-sky lg:block" />
          <div className="relative max-w-2xl lg:pr-60">
            <h2 id="ask" className="text-[2rem] font-bold sm:text-5xl">
              Questions about a medicine? Ask a pharmacist.
            </h2>
            <p className="mt-4 text-lg text-white/75">
              Call us or drop in. We’re open until 8pm on weekdays and 5pm on Saturdays.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CallButton variant="light" />
              <BookButton />
            </div>
          </div>
        </div>
      </section>

      <FindUs />
    </>
  );
}
