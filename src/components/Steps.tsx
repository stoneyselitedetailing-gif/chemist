import { Container } from "./ui";

export type Step = { title: string; text: string };

const tints = ["bg-peach", "bg-ice", "bg-leaf", "bg-sand"];
const dots = ["bg-amber text-ink", "bg-blue text-white", "bg-lime text-ink", "bg-ink text-white"];

/** A numbered "how it works" strip. Only use it for a real sequence of steps. */
export function Steps({ id, title, steps }: { id: string; title: string; steps: Step[] }) {
  return (
    <section aria-labelledby={id} className="py-14 sm:py-16">
      <Container>
        <h2 id={id} className="text-[2rem] font-bold sm:text-[2.5rem]">
          {title}
        </h2>
        <ol className={`mt-8 grid gap-4 sm:grid-cols-2 ${steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {steps.map((s, i) => (
            <li key={s.title} className={`rounded-[1.75rem] p-6 ${tints[i % tints.length]}`}>
              <span
                aria-hidden
                className={`grid size-11 place-items-center rounded-full font-display text-xl font-bold ${dots[i % dots.length]}`}
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
