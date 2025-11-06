import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Studio Horizon’s multidisciplinary practice and collaborative approach to visual storytelling.",
};

const values = [
  {
    title: "Intentional Craft",
    description:
      "Every project begins with research and strategy to make sure the visuals feel inevitable. Nothing ornamental, everything purposeful.",
  },
  {
    title: "Collaborative Dialogue",
    description:
      "We build in open feedback loops and shared tools so teams stay aligned from exploration to launch.",
  },
  {
    title: "Inclusive Design",
    description:
      "Accessibility standards aren’t a checklist—they’re the baseline for crafting experiences that welcome everyone.",
  },
];

const capabilities = [
  "Brand Naming & Narrative",
  "Art Direction & Campaign Systems",
  "Photography Production & Retouching",
  "Illustration & Motion Studies",
  "Experience Design & Prototyping",
  "Design Systems & Documentation",
];

export default function AboutPage() {
  return (
    <div className="grid gap-20">
      <section className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr),minmax(0,1.1fr)] lg:items-center lg:gap-16">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-neutral-500">
            About the studio
          </p>
          <h1 className="text-4xl font-semibold text-neutral-900 sm:text-5xl">
            From concept to launch, we build experiences that balance clarity,
            emotion, and craft.
          </h1>
          <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">
            Studio Horizon is the solo practice of creative director Lena
            Hartmann. With over a decade designing for hospitality, lifestyle,
            and technology brands, Lena partners with clients and agencies to
            produce editorial-grade visuals and digital experiences that move
            audiences. The studio collaborates with a network of producers,
            writers, and developers to match the needs of each engagement.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80"
            alt="Creative studio space with mood boards and natural light"
            width={1600}
            height={1067}
            className="h-full w-full object-cover"
            sizes="(min-width: 1024px) 540px, 100vw"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-8 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">
              Snapshot
            </p>
            <p className="mt-2 text-lg font-semibold">
              Berlin-based, working globally across time zones.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-10 rounded-3xl border border-neutral-200 bg-white/80 p-10 shadow-sm backdrop-blur lg:p-14">
        <div className="flex flex-wrap justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-neutral-500">
              Values
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-neutral-900 sm:text-4xl">
              Principles that guide every engagement
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-neutral-600">
            We combine tactile processes with digital precision. Workshops,
            field research, and prototyping happen alongside mood boards, design
            systems, and testing to keep the work grounded in both vision and
            reality.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {values.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-neutral-200 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-lg font-semibold text-neutral-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr),minmax(0,1.1fr)] lg:items-center lg:gap-14">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-neutral-500">
            Approach
          </p>
          <h2 className="text-3xl font-semibold text-neutral-900 sm:text-4xl">
            A considered process built around clarity and rhythm.
          </h2>
          <ul className="space-y-4 text-sm text-neutral-600">
            <li>
              <strong className="font-semibold text-neutral-900">
                01 · Discovery
              </strong>{" "}
              – Alignment workshops, stakeholder interviews, and brand audits
              frame the opportunity.
            </li>
            <li>
              <strong className="font-semibold text-neutral-900">
                02 · Exploration
              </strong>{" "}
              – Mood boarding, creative direction, and prototyping to define
              the visual and experiential direction.
            </li>
            <li>
              <strong className="font-semibold text-neutral-900">
                03 · Refinement
              </strong>{" "}
              – Collaborative reviews, iterative refinements, and design system
              build-out ensure cohesion.
            </li>
            <li>
              <strong className="font-semibold text-neutral-900">
                04 · Launch & Support
              </strong>{" "}
              – Implementation guidance, QA, and rollout support keep the
              experience polished post-launch.
            </li>
          </ul>
        </div>
        <div className="grid gap-6 rounded-3xl border border-neutral-200 bg-gradient-to-br from-white via-white to-[#eef7f7] p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-neutral-500">
            Capabilities
          </p>
          <ul className="grid gap-3 text-sm text-neutral-600 sm:grid-cols-2">
            {capabilities.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-neutral-200 bg-white/90 px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
