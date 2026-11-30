"use client";

import { useId, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { faqGroups } from "@/content/faqs";
import { pharmacy } from "@/content/site";
import { TextLink, Tooltip } from "./ui";

function matches(text: string, words: string[]) {
  const t = text.toLowerCase();
  return words.every((w) => t.includes(w));
}

/** Searchable list of questions, grouped by topic. Works without JavaScript too. */
export function FaqBrowser() {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const searching = words.length > 0;

  const groups = faqGroups
    .map((g) => ({ ...g, faqs: g.faqs.filter((f) => matches(`${f.q} ${f.a}`, words)) }))
    .filter((g) => g.faqs.length > 0);
  const total = faqGroups.reduce((n, g) => n + g.faqs.length, 0);
  const shown = groups.reduce((n, g) => n + g.faqs.length, 0);

  return (
    <div className="grid gap-12 lg:grid-cols-[15rem_1fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <label htmlFor={inputId} className="font-bold">
          Search the questions
        </label>
        <div className="relative mt-2">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-soft" aria-hidden />
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “parking”"
            autoComplete="off"
            className="min-h-12 w-full rounded-full border-2 border-line bg-white py-2.5 pr-11 pl-12 text-ink placeholder:text-ink-soft/70 focus:border-blue focus:outline-none"
          />
          {searching && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="group absolute top-1/2 right-0.5 grid size-11 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-mist hover:text-ink"
            >
              <X className="size-4" aria-hidden />
              <Tooltip>Clear search</Tooltip>
            </button>
          )}
        </div>
        <p className="mt-3 text-sm text-ink-soft" aria-live="polite">
          {searching ? `Showing ${shown} of ${total} questions` : `${total} questions`}
        </p>

        {!searching && (
          <nav aria-label="FAQ topics" className="mt-6">
            <p className="font-bold">Topics</p>
            <ul className="mt-2 flex flex-wrap gap-2 lg:flex-col lg:gap-0.5">
              {faqGroups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="flex min-h-11 items-center rounded-full border border-line px-4 text-sm transition-colors hover:border-blue hover:text-blue lg:min-h-10 lg:rounded-md lg:border-0 lg:px-2 lg:text-base"
                  >
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      <div className="space-y-12">
        {groups.length === 0 && (
          <div className="rounded-2xl border border-line bg-mist p-8">
            <h2 className="text-2xl font-bold">No questions match “{query.trim()}”</h2>
            <p className="mt-2 text-lg">
              Try a different word, or call us on{" "}
              <a href={pharmacy.phoneHref} className="font-bold text-blue underline underline-offset-4">
                <span className="tel">{pharmacy.phone}</span>
              </a>{" "}
              and ask a pharmacist.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="btn mt-5 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-blue px-6 py-3 font-bold text-blue hover:bg-blue hover:text-white"
            >
              <X className="size-4" aria-hidden />
              Clear search
            </button>
          </div>
        )}

        {groups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-28">
            <h2 id={`${g.id}-h`} className="text-3xl font-bold">
              {g.title}
            </h2>
            <div className="mt-5 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
              {g.faqs.map((f) => (
                <details key={f.q} className="group" open={searching || undefined}>
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-lg font-bold transition-colors hover:bg-mist/60 [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown
                      className="size-5 shrink-0 text-blue transition-transform duration-200 group-open:rotate-180"
                      aria-hidden
                    />
                  </summary>
                  <div className="px-6 pb-6">
                    <p className="max-w-2xl text-lg text-ink-soft">{f.a}</p>
                    {f.link && (
                      <p className="mt-3">
                        <TextLink href={f.link.href}>{f.link.label}</TextLink>
                      </p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
