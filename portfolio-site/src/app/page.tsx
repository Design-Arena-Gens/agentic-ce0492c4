import Link from "next/link";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/data/projects";

export default function Home() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="grid gap-24">
      <section className="grid gap-12 lg:grid-cols-[minmax(0,1fr),minmax(0,0.8fr)] lg:items-end">
        <div className="space-y-8">
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-neutral-500">
            Studio Horizon
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-neutral-900 sm:text-5xl lg:text-6xl">
            Visual narratives for brands that believe in the power of design.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
            We craft portfolio-ready digital experiences that let your work
            lead. From campaign art direction to immersive editorial
            storytelling, every project balances clarity, depth, and nuance.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 rounded-full bg-[color:var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-[color:var(--accent)]/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2"
            >
              View Projects
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                ⟶
              </span>
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 rounded-full border border-neutral-300 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-700 transition hover:border-neutral-400 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2"
            >
              Meet the Studio
            </Link>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white p-8 shadow-xl shadow-neutral-200/70">
          <div className="flex flex-col gap-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
              Recent Highlights
            </p>
            <ul className="space-y-5 text-sm text-neutral-600">
              <li className="flex items-start gap-3">
                <span aria-hidden className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[color:var(--accent)]" />
                <span>
                  Aurora Skies campaign generated a 48% uplift in bookings
                  within the first two weeks post-launch.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span aria-hidden className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[color:var(--accent)]" />
                <span>
                  Urban Pulse editorial earned the top feature in Cityscope
                  Magazine&apos;s annual print issue.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span aria-hidden className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[color:var(--accent)]" />
                <span>
                  Terrestrial design systems deployed across three new digital
                  product launches for Terra Collective.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-neutral-500">
              Portfolio
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-neutral-900 sm:text-4xl">
              Featured collaborations
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 transition hover:text-[color:var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2"
          >
            Explore all projects
            <span aria-hidden>⟶</span>
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-neutral-200 bg-gradient-to-r from-white via-white to-[#e7f5f5] p-10 shadow-sm lg:p-14">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr),minmax(0,0.7fr)] lg:items-center">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-neutral-500">
              Services
            </p>
            <h2 className="text-3xl font-semibold text-neutral-900 sm:text-4xl">
              Strategy, storytelling, and immersive design.
            </h2>
            <p className="text-base leading-relaxed text-neutral-600">
              We guide projects from the first sketch to the final build—melding
              research, visual direction, and technical craft. Each engagement
              is designed around clear communication, agile collaboration, and
              intentional pacing.
            </p>
          </div>
          <ul className="grid gap-4 text-sm text-neutral-600 sm:grid-cols-2">
            {[
              "Art & Creative Direction",
              "Photography Production",
              "Brand & Identity Systems",
              "Interactive Editorial Design",
              "Design Systems & UI Kits",
              "Content Strategy & Copy",
            ].map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-neutral-200 bg-white/80 px-4 py-5 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-lg"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-3xl border border-neutral-200 bg-white/70 p-10 text-center shadow-sm backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-neutral-400">
          Collaboration
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-neutral-900 sm:text-4xl">
          Ready to craft a memorable visual story?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-600">
          Tell us about your next launch, campaign, or editorial. We only take
          on a handful of collaborations each quarter to keep the work focused
          and intentional.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-[color:var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-[color:var(--accent)]/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2"
          >
            Start a project
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              ⟶
            </span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-3 rounded-full border border-neutral-300 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-700 transition hover:border-neutral-400 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2"
          >
            View Case Studies
          </Link>
        </div>
      </section>
    </div>
  );
}
