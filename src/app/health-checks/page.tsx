import type { Metadata } from "next";
import { Container, PageHeader, TextLink } from "@/components/ui";
import { healthChecks, lookups } from "@/content/site";

export const metadata: Metadata = {
  title: "Health checks",
  description:
    "Free online checks for diabetes, heart attack, sleep apnoea, asthma and mental fitness, recommended by the pharmacists at Cockburn Super Clinic Pharmacy.",
};

export default function HealthChecksPage() {
  return (
    <>
      <PageHeader
        title="Check your health"
        intro="Free questionnaires from trusted Australian health organisations. They take a few minutes. Bring your results in and we’ll talk you through them."
      />

      <Container className="py-12 sm:py-16">
        <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {healthChecks.map((c) => (
            <li key={c.title} className="border-t-2 border-sky pt-5">
              <h2 className="text-2xl font-bold">{c.title}</h2>
              <p className="mt-2 max-w-lg text-ink-soft">{c.text}</p>
              <p className="mt-4">
                <TextLink href={c.href}>{c.cta}</TextLink>
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-lg bg-mist p-7 sm:p-9">
          <h2 className="text-2xl font-bold">Look something up</h2>
          <p className="mt-2 text-ink-soft">Reliable information from Healthdirect, the government’s health service.</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {lookups.map((l) => (
              <li key={l.href}>
                <TextLink href={l.href}>{l.label}</TextLink>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">
            These tools give general information only. If you’re worried about your health, talk to your
            pharmacist or doctor. In an emergency, call 000.
          </p>
        </div>
      </Container>
    </>
  );
}
