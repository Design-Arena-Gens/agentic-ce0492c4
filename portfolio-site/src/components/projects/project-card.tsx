import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-within:-translate-y-1 focus-within:shadow-lg">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          width={project.coverImage.width}
          height={project.coverImage.height}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          sizes="(min-width: 1280px) 420px, (min-width: 768px) 50vw, 100vw"
          priority={false}
        />
        <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700 shadow-sm backdrop-blur">
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 px-6 py-6">
        <div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
            {project.categories.map((category) => (
              <span key={category}>{category}</span>
            ))}
          </div>
          <h3 className="mt-3 text-xl font-semibold text-neutral-900 transition-colors group-hover:text-[color:var(--accent)]">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            {project.excerpt}
          </p>
        </div>

        <div className="mt-auto">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--accent)] transition hover:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2"
          >
            View Project
            <span aria-hidden>⟶</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
