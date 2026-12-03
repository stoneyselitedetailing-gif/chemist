import type { Metadata } from "next";
import { Steps } from "@/components/Steps";
import { CallButton, Container, CrossList, PageHeader, TextLink } from "@/components/ui";
import { sleep } from "@/content/site";

export const metadata: Metadata = {
  title: "Sleep apnoea and CPAP",
  description:
    "Home sleep apnoea testing with no GP referral, CPAP trials, $50 same-day servicing and lifetime aftercare at Cockburn Super Clinic Pharmacy, Success WA.",
};

export default function SleepPage() {
  return (
    <>
      <PageHeader
        title="Sleep apnoea and CPAP care"
        intro="We help you find out whether you have sleep apnoea, choose the right treatment and get the most from your CPAP machine."
      >
        <CallButton />
      </PageHeader>

      <Steps
        id="how"
        title="How a home sleep test works"
        steps={[
          { title: "Book with us", text: "Call or drop in to book a sleep apnoea test. You don’t need a GP referral." },
          { title: "Sleep at home", text: "Take the test home and sleep in your own bed." },
          { title: "Get your report", text: "A sleep specialist reviews your results and writes your report, in about 5 days." },
          { title: "Talk through options", text: "If you need treatment, we can help with CPAP trials, masks and other options, and keep supporting you afterwards." },
        ]}
      />

      <section className="bg-ink text-white">
        <Container className="grid gap-8 py-12 sm:grid-cols-3 sm:py-14">
          <div>
            <p className="font-display text-2xl font-semibold">No referral needed</p>
            <p className="mt-2 text-white/80">Book a home sleep test directly with us. You don’t need to see a GP first.</p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold">Results in about 5 days</p>
            <p className="mt-2 text-white/80">A sleep specialist reviews your test and writes your report.</p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold">$50 same-day servicing</p>
            <p className="mt-2 text-white/80">Bring your CPAP machine in and take it home serviced the same day.</p>
          </div>
        </Container>
      </section>

      <Container className="grid gap-14 py-12 sm:py-16 lg:grid-cols-2">
        <section aria-labelledby="what">
          <h2 id="what" className="text-3xl font-bold">
            What we do
          </h2>
          <CrossList items={sleep.services} className="mt-5 text-lg" />
          <p className="mt-6 text-ink-soft">
            We’re a certified supplier of CPAP sleep therapies with the Sleep Health Foundation.
          </p>
        </section>

        <section aria-labelledby="aftercare" className="rounded-[2rem] bg-ice p-7 sm:p-9">
          <h2 id="aftercare" className="text-3xl font-bold">
            Free aftercare when you buy your machine here
          </h2>
          <p className="mt-3 text-lg">For the life of your machine, you get:</p>
          <CrossList items={sleep.aftercare} className="mt-5" />
        </section>
      </Container>

      <Container className="pb-16">
        <div className="flex flex-col gap-4 border-t-2 border-sky pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold">Not sure if you have sleep apnoea?</h2>
            <p className="mt-1 text-ink-soft">Snoring, waking tired or dozing during the day can all be signs.</p>
          </div>
          <TextLink href="/health-checks">Take the sleep apnoea quiz</TextLink>
        </div>
      </Container>
    </>
  );
}
