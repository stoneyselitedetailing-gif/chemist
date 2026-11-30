import Image from "next/image";
import Link from "next/link";
import { DispensingLabel } from "@/components/DispensingLabel";
import { BookButton, CallButton, Container, TextLink } from "@/components/ui";
import { FindUs } from "@/components/FindUs";
import { convenience, testimonials } from "@/content/site";

const moreServices = [
  {
    href: "/services#pharmacist-services",
    title: "Pharmacist services",
    text: "UTI treatment, medical certificates, emergency contraception and injections, without a GP visit.",
  },
  {
    href: "/services#medication-management",
    title: "Managing your medicines",
    text: "Webster-paks, scripts on file, SMS reminders when a script is due, and MedsChecks.",
  },
  {
    href: "/services#equipment",
    title: "Equipment hire",
    text: "Crutches, wheelchairs, breast pumps, shower and toilet chairs, plus braces and supports.",
  },
  {
    href: "/services#diabetes",
    title: "Diabetes and asthma",
    text: "NDSS supplies, glucose monitors, CGM consumables, spacers and inhaler technique checks.",
  },
  {
    href: "/services#babies",
    title: "Babies and new parents",
    text: "Baby scales, breast pumps to buy or hire, bottles and soothers.",
  },
  {
    href: "/services#wholistic",
    title: "Wholistic health",
    text: "Practitioner vitamins, a gut health clinic, naturopath visits and medicinal cannabis.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <Container className="grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:py-20">
          <div>
            <h1 className="text-[2.6rem] font-bold sm:text-6xl">
              Your family pharmacy at the Cockburn Super Clinic
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-soft sm:text-xl">
              Scripts, vaccinations, sleep apnoea testing and straight answers from Nick and Steph Ng,
              brothers and second-generation pharmacists in Success.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <CallButton />
              <BookButton />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-6 lg:relative lg:block lg:pb-40">
            <Image
              src="/images/pharmacists-prescriptions-counter.jpg"
              alt="Pharmacists Steph and Nick Ng behind the dispensary counter"
              width={2048}
              height={1546}
              priority
              sizes="(min-width: 1024px) 600px, 100vw"
              className="w-full rounded-lg object-cover"
            />
            <DispensingLabel className="lg:absolute lg:bottom-0 lg:-left-6 lg:w-[26rem]" />
          </div>
        </Container>
      </section>

      {/* Two things they're known for */}
      <section aria-labelledby="known-for" className="pb-6">
        <Container>
          <h2 id="known-for" className="sr-only">
            Main services
          </h2>
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="rounded-lg bg-[#fff4e3] p-7 sm:p-9">
              <h3 className="text-3xl font-bold">Vaccinations for everyone aged 5 and over</h3>
              <p className="mt-3 max-w-lg text-ink-soft">
                Flu, COVID-19, whooping cough, MMR, HPV and the free pregnancy vaccines. Book online, or
                walk in and we’ll fit you in when we can.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <BookButton label="Book online" />
                <TextLink href="/vaccinations">Costs and what to bring</TextLink>
              </div>
            </article>

            <article className="rounded-lg bg-ink p-7 text-white sm:p-9">
              <h3 className="text-3xl font-bold">Sleep apnoea testing, no referral needed</h3>
              <p className="mt-3 max-w-lg text-white/80">
                Take a sleep test at home and get a sleep specialist’s report in about 5 days. We trial,
                set up and service CPAP machines from every major brand, with free aftercare for the life of
                any machine you buy here.
              </p>
              <Link
                href="/sleep-apnoea"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-ink hover:bg-sky"
              >
                Sleep apnoea and CPAP care
              </Link>
            </article>
          </div>
        </Container>
      </section>

      {/* Everything else */}
      <section aria-labelledby="also" className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="also" className="text-3xl font-bold sm:text-4xl">
              What else we can help with
            </h2>
            <TextLink href="/services">See every service</TextLink>
          </div>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {moreServices.map((s) => (
              <li key={s.href} className="border-t-2 border-sky py-5">
                <Link href={s.href} className="group block">
                  <h3 className="text-xl font-bold group-hover:text-blue group-hover:underline group-hover:underline-offset-4">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-ink-soft">{s.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* About */}
      <section aria-labelledby="about" className="bg-mist py-16 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Image
            src="/images/pharmacy-floor.jpg"
            alt="Inside the pharmacy: health aids, first aid and everyday products"
            width={1600}
            height={1200}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="w-full rounded-lg"
          />
          <div>
            <h2 id="about" className="text-3xl font-bold sm:text-4xl">
              Two brothers, 35 years of pharmacy between them
            </h2>
            <p className="mt-5 text-lg">
              Steph and Nick Ng own and run the pharmacy themselves. Nick has looked after the Cockburn
              community since 2003. They learned the job from their mother, who was a community pharmacist
              at Northlake Pharmacy in Myaree.
            </p>
            <p className="mt-4 text-lg">
              Customers say they remember names, take time to explain medicines and track down stock other
              pharmacies don’t carry.
            </p>
            <div className="mt-6">
              <TextLink href="/about">About us</TextLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Reviews */}
      <section aria-labelledby="reviews" className="py-16 sm:py-20">
        <Container>
          <h2 id="reviews" className="text-3xl font-bold sm:text-4xl">
            What locals say
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <figure key={t.who} className="border-l-4 border-lime pl-5">
                <blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-3 text-ink-soft">{t.who}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8">
            <TextLink href="/about#reviews">Read more reviews</TextLink>
          </div>
        </Container>
      </section>

      {/* Convenience */}
      <section aria-labelledby="counter" className="border-t border-line py-16 sm:py-20">
        <Container>
          <h2 id="counter" className="text-3xl font-bold sm:text-4xl">
            Also at the counter
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {convenience.map((c) => (
              <div key={c.title}>
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="mt-2 text-ink-soft">{c.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FindUs />
    </>
  );
}
