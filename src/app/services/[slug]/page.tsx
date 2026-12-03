import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronDown, ExternalLink, LifeBuoy, Phone } from "lucide-react";
import { BookButton, CallButton, Container, CrossList, PageHeader, TextLink } from "@/components/ui";
import { faqGroups } from "@/content/faqs";
import { serviceDetails } from "@/content/serviceDetails";
import { pharmacy, serviceGroups } from "@/content/site";

// Static export: one page per service group, nothing generated on request.
export const dynamicParams = false;

const tints = ["bg-peach", "bg-ice", "bg-leaf", "bg-sand"];


export function generateStaticParams() {
  return serviceDetails.map((d) => ({ slug: d.id }));
}

function find(slug: string) {
  const group = serviceGroups.find((g) => g.id === slug);
  const detail = serviceDetails.find((d) => d.id === slug);
  return group && detail ? { group, detail } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const found = find(slug);
  if (!found) return {};
  return {
    title: found.group.title,
    description: `${found.detail.summary} ${pharmacy.name}, Success WA.`,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = find(slug);
  if (!found) notFound();
  const { group, detail } = found;

  const allFaqs = faqGroups.flatMap((g) => g.faqs.map((f) => ({ ...f, group: g.id })));
  const faqs = allFaqs.filter(
    (f) => detail.faqGroups?.includes(f.group) || detail.faqQuestions?.includes(f.q),
  );
  const others = serviceGroups.filter((g) => g.id !== slug);

  return (
    <>
      <PageHeader title={group.title} intro={detail.summary} parents={[{ href: "/services", label: "Services" }]}>
        <CallButton />
      </PageHeader>

      <Container className="grid gap-14 py-12 sm:py-16 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-14">
          <section aria-labelledby="explain">
            <h2 id="explain" className="text-3xl font-bold">
              How we can help
            </h2>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {detail.explainers.map((e, i) => (
                <div key={e.title} className={`rounded-[1.75rem] p-6 sm:p-7 ${tints[i % tints.length]}`}>
                  <dt className="font-display text-xl font-bold">{e.title}</dt>
                  <dd className="mt-2 text-lg text-ink-soft">{e.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="full-list">
            <h2 id="full-list" className="text-3xl font-bold">
              Everything in this area
            </h2>
            <CrossList items={group.items} className="mt-5 text-lg sm:columns-2 sm:gap-10 [&>li]:break-inside-avoid" />
          </section>

          {detail.tips && detail.tips.length > 0 && (
            <section aria-labelledby="tips">
              <h2 id="tips" className="text-3xl font-bold">
                Good to know
              </h2>
              <CrossList items={detail.tips} className="mt-5 max-w-prose text-lg" />
            </section>
          )}

          {detail.getHelp && detail.getHelp.length > 0 && (
            <section aria-labelledby="get-help" className="rounded-2xl border border-amber/50 bg-[#fff4e3] p-6 sm:p-8">
              <h2 id="get-help" className="flex items-center gap-3 text-2xl font-bold">
                <LifeBuoy className="size-6 shrink-0 text-amber-deep" aria-hidden />
                When to get help
              </h2>
              <ul className="mt-4 max-w-prose space-y-3 text-lg">
                {detail.getHelp.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </section>
          )}

          {faqs.length > 0 && (
            <section aria-labelledby="faqs">
              <h2 id="faqs" className="text-3xl font-bold">
                Common questions
              </h2>
              <div className="mt-6 divide-y divide-line overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-line">
                {faqs.map((f) => (
                  <details key={f.q} className="group">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-lg font-bold transition-colors hover:bg-mist/60 [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <ChevronDown
                        className="size-5 shrink-0 text-blue transition-transform duration-200 group-open:rotate-180"
                        aria-hidden
                      />
                    </summary>
                    <div className="px-6 pb-6">
                      <p className="max-w-prose text-lg text-ink-soft">{f.a}</p>
                    </div>
                  </details>
                ))}
              </div>
              <p className="mt-4">
                <TextLink href="/faqs">See all questions</TextLink>
              </p>
            </section>
          )}
        </div>

        <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[2rem] bg-ink p-7 text-white">
            <h2 className="text-2xl font-bold">Ask a pharmacist</h2>
            <p className="mt-2 text-white/75">
              Not sure if we can help? Call us or drop in. We’re open until 8pm on weekdays.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <CallButton variant="light" />
              <BookButton />
            </div>
          </div>

          {detail.contacts && detail.contacts.length > 0 && (
            <div>
              <h2 className="text-xl font-bold">Useful contacts</h2>
              <ul className="mt-3 space-y-4">
                {detail.contacts.map((c) => (
                  <li key={c.name} className="rounded-xl border border-line p-4">
                    <p className="font-bold">{c.name}</p>
                    <p className="mt-1 text-ink-soft">{c.detail}</p>
                    <div className="mt-2 flex flex-wrap gap-x-5">
                      {c.phone && (
                        <a
                          href={`tel:${c.phone.replace(/\s/g, "")}`}
                          className="inline-flex min-h-11 items-center gap-2 font-bold text-blue underline decoration-sky decoration-2 underline-offset-4"
                        >
                          <Phone className="size-4" aria-hidden />
                          <span className="tel">{c.phone}</span>
                        </a>
                      )}
                      {c.href && (
                        <a
                          href={c.href}
                          target="_blank"
                          rel="noopener"
                          className="inline-flex min-h-11 items-center gap-1.5 font-bold text-blue underline decoration-sky decoration-2 underline-offset-4"
                        >
                          Visit website
                          <ExternalLink className="size-3.5" aria-hidden />
                          <span className="sr-only">for {c.name} (opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {detail.related && detail.related.length > 0 && (
            <div>
              <h2 className="text-xl font-bold">Related</h2>
              <ul className="mt-2">
                {detail.related.map((r) => (
                  <li key={r.href}>
                    <TextLink href={r.href}>{r.label}</TextLink>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <nav aria-label="Other services">
            <h2 className="text-xl font-bold">Other services</h2>
            <ul className="mt-2">
              {others.map((g) => (
                <li key={g.id}>
                  <TextLink href={`/services/${g.id}`}>{g.title}</TextLink>
                </li>
              ))}
              <li>
                <TextLink href="/vaccinations">Vaccinations</TextLink>
              </li>
              <li>
                <TextLink href="/sleep-apnoea">Sleep apnoea and CPAP</TextLink>
              </li>
            </ul>
          </nav>
        </aside>
      </Container>
    </>
  );
}
