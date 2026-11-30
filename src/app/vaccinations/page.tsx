import type { Metadata } from "next";
import { BookButton, CallButton, Container, CrossList, PageHeader, TextLink } from "@/components/ui";
import { pharmacy, vaccinations } from "@/content/site";

export const metadata: Metadata = {
  title: "Vaccinations",
  description:
    "Flu, COVID-19, whooping cough, MMR, HPV and pregnancy vaccines for anyone aged 5 and over at Cockburn Super Clinic Pharmacy, Success WA. Book online or walk in.",
};

export default function VaccinationsPage() {
  return (
    <>
      <PageHeader
        title="Vaccinations"
        intro="Our pharmacists can vaccinate anyone aged 5 and over. Book online, or walk in and we’ll fit you in when we can."
      >
        <BookButton label="Book online" />
        <CallButton variant="outline" />
      </PageHeader>

      <Container className="grid gap-14 py-12 sm:py-16 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-12">
          <section aria-labelledby="cost">
            <h2 id="cost" className="text-3xl font-bold">
              What it costs
            </h2>
            {vaccinations.general.map((p) => (
              <p key={p} className="mt-3 max-w-2xl text-lg">
                {p}
              </p>
            ))}
            <p className="mt-3">
              <TextLink href="https://www.health.gov.au/topics/immunisation/when-to-get-vaccinated/national-immunisation-program-schedule">
                See who’s eligible for free vaccines
              </TextLink>
            </p>
          </section>

          <section aria-labelledby="covid">
            <h2 id="covid" className="text-3xl font-bold">
              COVID-19
            </h2>
            <p className="mt-3 max-w-2xl text-lg">{vaccinations.covid.intro}</p>
            <CrossList items={vaccinations.covid.groups} className="mt-4 text-lg" />
            <p className="mt-4 max-w-2xl text-lg">{vaccinations.covid.privatePrice}</p>
          </section>

          <section aria-labelledby="pregnancy">
            <h2 id="pregnancy" className="text-3xl font-bold">
              During pregnancy
            </h2>
            <p className="mt-3 max-w-2xl text-lg">
              These vaccines are free during pregnancy under the National Immunisation Program.
            </p>
            <table className="mt-5 w-full max-w-2xl text-left">
              <thead>
                <tr className="border-b-2 border-sky">
                  <th scope="col" className="py-2 pr-4">
                    When
                  </th>
                  <th scope="col" className="py-2">
                    Vaccine
                  </th>
                </tr>
              </thead>
              <tbody>
                {vaccinations.pregnancy.map((r) => (
                  <tr key={r.what} className="border-b border-line align-top">
                    <td className="py-3 pr-4 font-bold">{r.when}</td>
                    <td className="py-3">{r.what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl bg-mist p-6">
            <h2 className="text-2xl font-bold">What to bring</h2>
            <CrossList items={vaccinations.bring} className="mt-4" />
          </div>
          <div className="rounded-2xl border border-line p-6">
            <h2 className="text-2xl font-bold">On the day</h2>
            <CrossList items={vaccinations.notes} className="mt-4" />
          </div>
          <p>
            Questions? Call{" "}
            <a href={pharmacy.phoneHref} className="font-bold text-blue underline underline-offset-2">
              <span className="tel">{pharmacy.phone}</span>
            </a>{" "}
            or email{" "}
            <a href={`mailto:${pharmacy.email}`} className="font-bold text-blue underline underline-offset-2">
              {pharmacy.email}
            </a>
            .
          </p>
        </aside>
      </Container>
    </>
  );
}
