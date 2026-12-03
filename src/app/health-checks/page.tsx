import type { Metadata } from "next";
import { Brain, Droplet, HeartPulse, Moon, Stethoscope, Wind, type LucideIcon } from "lucide-react";
import { Container, PageHeader, TextLink } from "@/components/ui";
import { healthChecks, lookups } from "@/content/site";

const checkIcons: LucideIcon[] = [Droplet, HeartPulse, Moon, Wind, Brain, Stethoscope];

export const metadata: Metadata = {
  title: "Health checks",
  description:
    "Free online checks for diabetes, heart attack, sleep apnoea, asthma and mental fitness, recommended by the pharmacists at Cockburn Super Clinic Pharmacy.",
};

export default function HealthChecksPage() {
  return (
    <>
      <PageHeader
        title="Health checks"
        intro="Free questionnaires from trusted Australian health organisations. They take a few minutes. Bring your results in and we’ll talk you through them."
      />

      <Container className="py-12 sm:py-16">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {healthChecks.map((c, i) => {
            const Icon = checkIcons[i] ?? Stethoscope;
            return (
              <li key={c.title} className={`flex flex-col rounded-[1.75rem] p-7 ${["bg-peach", "bg-ice", "bg-leaf"][i % 3]}`}>
                <span className="grid size-12 place-items-center rounded-xl bg-white text-blue">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h2 className="mt-5 text-2xl font-bold">{c.title}</h2>
                <p className="mt-2 text-ink-soft">{c.text}</p>
                <p className="mt-auto pt-5">
                  <TextLink href={c.href}>{c.cta}</TextLink>
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-16 rounded-[2rem] bg-sand p-7 sm:p-9">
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
            pharmacist or doctor. In an emergency, call <span className="tel">000</span>.
          </p>
        </div>
      </Container>
    </>
  );
}
