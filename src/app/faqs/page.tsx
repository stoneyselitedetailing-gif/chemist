import type { Metadata } from "next";
import { FaqBrowser } from "@/components/FaqBrowser";
import { BookButton, CallButton, Container, PageHeader } from "@/components/ui";
import { faqGroups } from "@/content/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about Cockburn Super Clinic Pharmacy in Success, WA: opening hours, parking, scripts, vaccinations, sleep apnoea testing, equipment hire and more.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((g) =>
    g.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  ),
};

export default function FaqsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHeader
        title="Frequently asked questions"
        intro="Quick answers about visiting us, scripts, vaccinations, sleep apnoea and more."
      />

      <Container className="py-12 sm:py-16">
        <FaqBrowser />
      </Container>

      <section aria-labelledby="still" className="px-4 pb-20 sm:px-6 sm:pb-24">
        <div className="mx-auto max-w-6xl rounded-3xl bg-ink px-7 py-12 text-white sm:px-14 sm:py-14">
          <h2 id="still" className="text-[2rem] font-bold sm:text-4xl">
            Still have a question?
          </h2>
          <p className="mt-3 max-w-xl text-lg text-white/75">
            Call us or drop in, and a pharmacist will help. We’re open until 8pm on weekdays.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CallButton variant="light" />
            <BookButton />
          </div>
        </div>
      </section>
    </>
  );
}
