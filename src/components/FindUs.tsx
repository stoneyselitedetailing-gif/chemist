import Image from "next/image";
import { fullAddress, hoursSummary, pharmacy } from "@/content/site";
import { Container, TextLink } from "./ui";

export function FindUs({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const SubHeading = headingLevel === 1 ? "h2" : "h3";
  return (
    <section aria-labelledby="find-us" className="bg-mist py-16 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
        <div>
          <Heading id="find-us" className="text-3xl font-bold sm:text-4xl">
            Find us
          </Heading>
          <p className="mt-4 text-lg">
            We’re on the ground floor of the {pharmacy.building}, on the corner of Wentworth Parade and
            Beeliar Drive. {pharmacy.landmark} {pharmacy.parking}
          </p>
          <address className="mt-5 text-lg font-bold not-italic">{fullAddress}</address>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <TextLink href={pharmacy.mapsUrl}>Get directions</TextLink>
            <a href={pharmacy.phoneHref} className="inline-flex min-h-11 items-center font-bold text-blue underline decoration-sky decoration-2 underline-offset-4">
              <span className="tel">{pharmacy.phone}</span>
            </a>
          </div>

          <SubHeading className="mt-9 text-xl font-bold">Opening hours</SubHeading>
          <dl className="mt-3 max-w-sm">
            {hoursSummary.map((h) => (
              <div key={h.label} className="flex justify-between gap-4 border-b border-line py-2">
                <dt>{h.label}</dt>
                <dd className="font-bold">{h.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-ink-soft">
            Closed on all{" "}
            <a href={pharmacy.publicHolidaysUrl} className="underline underline-offset-2">
              WA public holidays
            </a>
            .
          </p>
        </div>

        <Image
          src="/images/health-facility.webp"
          alt="The Cockburn Health & Community Facility from the corner of Wentworth Parade and Beeliar Drive"
          width={1600}
          height={1067}
          sizes="(min-width: 1024px) 640px, calc(100vw - 2rem)"
          className="aspect-[4/3] w-full rounded-2xl object-cover lg:self-center"
        />
      </Container>
    </section>
  );
}
