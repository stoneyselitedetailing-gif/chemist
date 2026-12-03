import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  Baby,
  Droplet,
  Footprints,
  Leaf,
  Pill,
  Stethoscope,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { CallButton, Container, CrossList, PageHeader, TextLink } from "@/components/ui";
import { serviceGroups } from "@/content/site";

const groupIcons: Record<string, LucideIcon> = {
  "pharmacist-services": Stethoscope,
  "medication-management": Pill,
  equipment: Accessibility,
  diabetes: Droplet,
  asthma: Wind,
  babies: Baby,
  feet: Footprints,
  wholistic: Leaf,
};

function GroupIcon({ id }: { id: string }) {
  const Icon = groupIcons[id] ?? Stethoscope;
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mist text-blue">
      <Icon className="size-6" aria-hidden />
    </span>
  );
}

export const metadata: Metadata = {
  title: "Services",
  description:
    "Pharmacist services, medication management, equipment hire, diabetes, asthma, baby care and wholistic health at Cockburn Super Clinic Pharmacy in Success, WA.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        intro="Everything we offer, grouped by what you need. Not sure if we can help? Call us and ask."
      >
        <CallButton />
      </PageHeader>

      <Container className="pt-10 sm:pt-12">
        <Image
          src="/images/store-floor-wide.jpg"
          alt="Inside Cockburn Super Clinic Pharmacy: health advice, prescriptions and everyday health products"
          width={2048}
          height={1360}
          sizes="(min-width: 1280px) 1200px, calc(100vw - 2rem)"
          className="aspect-[21/9] w-full rounded-2xl object-cover"
        />
      </Container>

      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[14rem_1fr]">
        <nav aria-label="Service groups" className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-bold">Jump to</p>
          <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {serviceGroups.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="flex min-h-11 items-center rounded-full border border-line px-4 text-sm transition-colors hover:border-blue hover:text-blue lg:min-h-10 lg:rounded-md lg:border-0 lg:px-2 lg:text-base"
                >
                  {g.title}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/sleep-apnoea"
                className="flex min-h-11 items-center rounded-full border border-line px-4 text-sm transition-colors hover:border-blue hover:text-blue lg:min-h-10 lg:rounded-md lg:border-0 lg:px-2 lg:text-base"
              >
                Sleep apnoea and CPAP
              </Link>
            </li>
            <li>
              <Link
                href="/vaccinations"
                className="flex min-h-11 items-center rounded-full border border-line px-4 text-sm transition-colors hover:border-blue hover:text-blue lg:min-h-10 lg:rounded-md lg:border-0 lg:px-2 lg:text-base"
              >
                Vaccinations
              </Link>
            </li>
          </ul>
        </nav>

        <div className="space-y-6">
          {serviceGroups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-28 rounded-[2rem] bg-white p-6 ring-1 ring-line sm:p-9">
              <div className="flex items-center gap-4">
                <GroupIcon id={g.id} />
                <h2 id={`${g.id}-h`} className="text-3xl font-bold">
                  {g.title}
                </h2>
              </div>
              {g.intro && <p className="mt-2 max-w-2xl text-lg text-ink-soft">{g.intro}</p>}
              <CrossList items={g.items} className="mt-5 max-w-3xl sm:columns-2 sm:gap-10 [&>li]:break-inside-avoid" />
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href={`/services/${g.id}`}
                  className="btn inline-flex min-h-12 items-center gap-2 rounded-full bg-blue px-6 py-3 font-bold text-white hover:bg-blue-deep"
                >
                  Learn more
                  <span className="sr-only"> about {g.title.toLowerCase()}</span>
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                {g.id === "pharmacist-services" && (
                  <TextLink href="/vaccinations">See vaccination costs and booking</TextLink>
                )}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
