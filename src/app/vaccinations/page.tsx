import type { Metadata } from "next";
import Link from "next/link";
import { Baby, CalendarCheck, ChevronRight, ClipboardCheck, IdCard, ShieldCheck, Syringe, type LucideIcon } from "lucide-react";
import { Steps } from "@/components/Steps";
import { BookButton, BrandCross, CallButton, Container, CrossList, TextLink } from "@/components/ui";
import { pharmacy, vaccinations } from "@/content/site";

export const metadata: Metadata = {
  title: "Vaccinations",
  description:
    "Flu, COVID-19, whooping cough, MMR, HPV and pregnancy vaccines for anyone aged 5 and over at Cockburn Super Clinic Pharmacy, Success WA. Book online or walk in.",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://csclinicpharmacy.com.au/" },
    { "@type": "ListItem", position: 2, name: "Vaccinations" },
  ],
};

const menu: { name: string; note: string; tint: string }[] = [
  { name: "Flu", note: "Free during pregnancy, at any stage", tint: "bg-peach" },
  { name: "COVID-19", note: "Free for eligible people, see below", tint: "bg-ice" },
  { name: "Whooping cough", note: "Free during pregnancy, at 20 to 32 weeks", tint: "bg-leaf" },
  { name: "MMR", note: "Measles, mumps and rubella", tint: "bg-ice" },
  { name: "HPV", note: "Human papillomavirus", tint: "bg-peach" },
];

const prices: { label: string; price: string; text: string; tint: string }[] = [
  { label: "Administration fee", price: "$15", text: "On top of the cost of the vaccine.", tint: "bg-peach" },
  {
    label: "National Immunisation Program",
    price: "Free",
    text: "Vaccines on the program are free for people who are eligible.",
    tint: "bg-leaf",
  },
  {
    label: "Private COVID-19 vaccine",
    price: "$150",
    text: "Plus the administration fee, if you don’t meet the free criteria.",
    tint: "bg-ice",
  },
];

const covidGroups: { big: string; who: string; how: string }[] = [
  { big: "75+", who: "Adults aged 75 and over", how: "One dose every 6 months" },
  { big: "65–74", who: "Adults aged 65 to 74", how: "One dose every 12 months" },
  { big: "50–74", who: "Aboriginal and Torres Strait Islander people aged 50 to 74", how: "One dose every 12 months" },
  { big: "18+", who: "Adults with severe immunocompromise", how: "One dose every 12 months" },
];

// Pregnancy timeline, in weeks out of 40.
const timeline: { what: string; when: string; from: number; to: number; bar: string }[] = [
  { what: "Flu", when: "Any time during pregnancy", from: 0, to: 40, bar: "bg-amber" },
  { what: "Whooping cough", when: "20 to 32 weeks", from: 20, to: 32, bar: "bg-lime" },
  { what: "RSV", when: "28 to 36 weeks", from: 28, to: 36, bar: "bg-blue" },
];

const facts: { icon: LucideIcon; text: string }[] = [
  { icon: Syringe, text: "Ages 5 and over" },
  { icon: CalendarCheck, text: "Book online or walk in" },
  { icon: ShieldCheck, text: "Recorded on the Immunisation Register" },
];

export default function VaccinationsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Header with a booking card */}
      <section className="relative overflow-hidden bg-sand">
        <div aria-hidden className="absolute -top-24 -right-20 hidden size-96 rounded-full bg-peach lg:block" />
        <div aria-hidden className="absolute -bottom-28 left-1/3 hidden size-64 rounded-full bg-ice lg:block" />
        <Container className="relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:py-20">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 text-sm text-ink-soft">
                <li className="flex items-center gap-1.5">
                  <Link
                    href="/"
                    className="inline-flex min-h-11 items-center text-blue underline decoration-amber decoration-2 underline-offset-4 hover:decoration-blue"
                  >
                    Home
                  </Link>
                  <ChevronRight className="size-3.5" aria-hidden />
                </li>
                <li aria-current="page" className="font-bold text-ink">
                  Vaccinations
                </li>
              </ol>
            </nav>
            <h1 className="mt-4 text-[2.6rem] leading-[1.08] font-bold sm:text-6xl">
              Vaccinations for everyone aged 5 and over
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-soft sm:text-xl">
              Flu, COVID-19, whooping cough, MMR, HPV and the free pregnancy vaccines, given by our pharmacists.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {facts.map(({ icon: Icon, text }) => (
                <li key={text} className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 font-bold ring-1 ring-line">
                  <Icon className="size-4 text-blue" aria-hidden />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          {/* Appointment-card style booking panel */}
          <div className="relative mx-auto w-full max-w-md">
            <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-[2rem] bg-amber" />
            <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-raised ring-1 ring-line">
              <div className="relative bg-blue px-7 py-6 text-white">
                <BrandCross className="top-1/2 right-5 size-14 -translate-y-1/2 bg-white/15" />
                <p className="pr-14 font-bold text-sky">Cockburn Super Clinic Pharmacy</p>
                <p className="mt-1 pr-14 font-display text-3xl font-bold">Book your vaccine</p>
              </div>
              <div className="px-7 pt-6 pb-7">
                <p className="text-ink-soft">Pick a time online, or walk in and we’ll fit you in when we can.</p>
                <div className="perforation my-5" aria-hidden />
                <dl className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm text-ink-soft">Admin fee</dt>
                    <dd className="font-display text-2xl font-bold">$15</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-ink-soft">Afterwards</dt>
                    <dd className="font-display text-2xl font-bold">15 min stay</dd>
                  </div>
                </dl>
                <div className="mt-6 flex flex-col gap-3">
                  <BookButton className="w-full" label="Book a vaccination" />
                  <CallButton variant="outline" className="w-full" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Vaccine menu */}
      <section aria-labelledby="menu" className="py-14 sm:py-16">
        <Container>
          <h2 id="menu" className="text-[2rem] font-bold sm:text-[2.5rem]">
            Vaccines we give
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {menu.map((v) => (
              <li key={v.name} className={`flex flex-col rounded-[1.75rem] p-5 sm:p-6 ${v.tint}`}>
                <span className="grid size-11 place-items-center rounded-full bg-white text-blue">
                  <Syringe className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-xl font-bold sm:text-2xl">{v.name}</h3>
                <p className="mt-1.5 text-ink-soft">{v.note}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-ink-soft">
            Not sure which vaccines you need? Call us on{" "}
            <a href={pharmacy.phoneHref} className="font-bold text-blue underline underline-offset-2">
              <span className="tel">{pharmacy.phone}</span>
            </a>{" "}
            and ask a pharmacist.
          </p>
        </Container>
      </section>

      <div className="bg-cream">
        <Steps
          id="how"
          title="How it works"
          steps={[
            { title: "Book, or walk in", text: "Book online for a set time. Walk-ins are welcome when we can fit you in, though you may need to wait a little." },
            { title: "Bring ID and Medicare", text: "Bring photo ID, such as a driver’s licence, and your Medicare card. No Medicare? We can use an Individual Healthcare Identifier." },
            { title: "Have your vaccine", text: "A pharmacist gives your vaccine. A $15 administration fee applies on top of the vaccine cost." },
            { title: "Stay for 15 minutes", text: "Stay in the pharmacy for 15 minutes so we can check you’re feeling well. We record it on the Australian Immunisation Register." },
          ]}
        />
      </div>

      {/* Costs */}
      <section aria-labelledby="cost" className="bg-sand py-14 sm:py-20">
        <Container>
          <h2 id="cost" className="text-[2rem] font-bold sm:text-[2.5rem]">
            What it costs
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">{vaccinations.general[0]}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {prices.map((p) => (
              <li key={p.label} className={`rounded-[2rem] p-7 ${p.tint}`}>
                <p className="font-bold text-ink-soft">{p.label}</p>
                <p className="mt-2 font-display text-5xl font-bold">{p.price}</p>
                <p className="mt-3 text-ink-soft">{p.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <TextLink href="https://www.health.gov.au/topics/immunisation/when-to-get-vaccinated/national-immunisation-program-schedule">
              See who’s eligible for free vaccines
            </TextLink>
          </p>
        </Container>
      </section>

      {/* COVID-19 */}
      <section aria-labelledby="covid" className="py-14 sm:py-20">
        <Container>
          <h2 id="covid" className="text-[2rem] font-bold sm:text-[2.5rem]">
            Free COVID-19 vaccines
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">{vaccinations.covid.intro}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {covidGroups.map((g) => (
              <li key={g.big + g.who} className="rounded-[2rem] bg-white p-6 ring-1 ring-line">
                <p className="font-display text-5xl font-bold text-blue">{g.big}</p>
                <p className="mt-3 text-lg font-bold">{g.who}</p>
                <p className="mt-1 text-ink-soft">{g.how}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-lg">{vaccinations.covid.privatePrice}</p>
        </Container>
      </section>

      {/* Pregnancy timeline */}
      <section aria-labelledby="pregnancy" className="bg-leaf/60 py-14 sm:py-20">
        <Container>
          <div className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-lime text-white">
              <Baby className="size-7" aria-hidden />
            </span>
            <h2 id="pregnancy" className="text-[2rem] font-bold sm:text-[2.5rem]">
              Free vaccines during pregnancy
            </h2>
          </div>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">
            These vaccines are free during pregnancy under the National Immunisation Program.
          </p>

          <div className="mt-10 rounded-[2rem] bg-cream p-6 sm:p-8">
            {/* Week scale, hidden from screen readers: the list below carries the same information. */}
            <div aria-hidden className="mb-3 grid sm:grid-cols-[10rem_1fr] sm:gap-4">
              <span className="hidden sm:block" />
              <div className="relative h-5 text-sm font-bold text-ink-soft">
                {[0, 10, 20, 30, 40].map((w) => (
                  <span
                    key={w}
                    className={`absolute top-0 ${w === 0 ? "" : w === 40 ? "-translate-x-full" : "-translate-x-1/2"}`}
                    style={{ left: `${(w / 40) * 100}%` }}
                  >
                    {w === 0 ? (
                      <>
                        <span className="sm:hidden">0</span>
                        <span className="hidden sm:inline">Week 0</span>
                      </>
                    ) : (
                      w
                    )}
                  </span>
                ))}
              </div>
            </div>
            <ul className="space-y-5">
              {timeline.map((t) => (
                <li key={t.what} className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:items-center sm:gap-4">
                  <div>
                    <p className="font-display text-lg font-bold">{t.what}</p>
                    <p className="text-sm text-ink-soft">{t.when}</p>
                  </div>
                  <div aria-hidden className="relative h-5 rounded-full bg-sand">
                    <div
                      className={`absolute inset-y-0 rounded-full ${t.bar}`}
                      style={{ left: `${(t.from / 40) * 100}%`, width: `${((t.to - t.from) / 40) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* What to bring and on the day */}
      <section aria-labelledby="bring" className="py-14 sm:py-20">
        <Container className="grid gap-5 md:grid-cols-2">
          <div className="rounded-[2rem] bg-peach p-7 sm:p-9">
            <span className="grid size-12 place-items-center rounded-xl bg-white text-amber-text">
              <IdCard className="size-6" aria-hidden />
            </span>
            <h2 id="bring" className="mt-5 text-2xl font-bold">
              What to bring
            </h2>
            <CrossList items={vaccinations.bring} className="mt-4 text-lg" />
          </div>
          <div className="rounded-[2rem] bg-ice p-7 sm:p-9">
            <span className="grid size-12 place-items-center rounded-xl bg-white text-blue">
              <ClipboardCheck className="size-6" aria-hidden />
            </span>
            <h2 className="mt-5 text-2xl font-bold">On the day</h2>
            <CrossList items={vaccinations.notes} className="mt-4 text-lg" />
          </div>
        </Container>
      </section>

      {/* Booking band */}
      <section aria-labelledby="book-now" className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-blue px-7 py-12 text-white sm:px-14 sm:py-14">
          <BrandCross className="top-1/2 right-16 hidden size-44 -translate-y-1/2 bg-white/15 lg:block" />
          <div className="relative max-w-2xl">
            <h2 id="book-now" className="text-[2rem] font-bold sm:text-5xl">
              Ready for your vaccine?
            </h2>
            <p className="mt-4 text-lg text-white/85">
              Book online, or call us on <span className="tel">{pharmacy.phone}</span>. Questions? Email{" "}
              <a href={`mailto:${pharmacy.email}`} className="font-bold text-white underline underline-offset-2">
                {pharmacy.email}
              </a>
              .
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton />
              <CallButton variant="light" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
