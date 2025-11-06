import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ShareButtons } from "@/components/projects/share-buttons";
import { projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  const url = `https://agentic-ce0492c4.vercel.app/projects/${project.slug}`;

  return {
    title: project.title,
    description: project.excerpt,
    openGraph: {
      title: project.title,
      description: project.excerpt,
      type: "article",
      url,
      images: [
        {
          url: project.coverImage.src,
          width: project.coverImage.width,
          height: project.coverImage.height,
          alt: project.coverImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.excerpt,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const shareUrl = `https://agentic-ce0492c4.vercel.app/projects/${project.slug}`;

  return (
    <article className="space-y-16">
      <header className="space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-neutral-500">
          {project.categories.join(" · ")}
        </p>
        <h1 className="text-4xl font-semibold text-neutral-900 sm:text-5xl">
          {project.title}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
          {project.description}
        </p>
        <div className="flex flex-wrap items-center gap-6 rounded-2xl border border-neutral-200 bg-white/80 p-6 text-sm text-neutral-600 shadow-sm backdrop-blur">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Client
            </p>
            <p className="mt-1 font-semibold text-neutral-900">{project.client}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Year
            </p>
            <p className="mt-1 font-semibold text-neutral-900">{project.year}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Services
            </p>
            <p className="mt-1 max-w-sm text-neutral-600">
              {project.services.join(", ")}
            </p>
          </div>
        </div>
      </header>

      <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-black">
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          width={project.coverImage.width}
          height={project.coverImage.height}
          className="h-full w-full object-cover"
          priority
          sizes="(min-width: 1280px) 1100px, 100vw"
        />
      </div>

      <section className="space-y-10">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-neutral-900 sm:text-3xl">
            Project Narrative
          </h2>
          <p className="text-base leading-relaxed text-neutral-600">
            {project.excerpt}
          </p>
        </div>

        <div className="grid gap-6 text-sm leading-relaxed text-neutral-600 md:grid-cols-2">
          <p>
            We partnered closely with internal teams to align on narrative arcs,
            audience expectations, and measurable success criteria. Direction
            workshops gave us clarity on tone while iterative prototyping let us
            validate the visual system across touchpoints early.
          </p>
          <p>
            The final launch included a responsive microsite, social templates,
            and a modular asset library enabling the client team to extend the
            story. Each deliverable balanced a minimalist layout with tactile
            textures, elevated photography, and subtle motion to keep the
            experience immersive.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-neutral-900 sm:text-3xl">
          Gallery
        </h2>
        <div className="grid gap-6">
          {project.gallery.map((image) => (
            <figure
              key={image.src}
              className="group relative overflow-hidden rounded-3xl border border-neutral-200 bg-black shadow-lg"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                sizes="(min-width: 1280px) 1100px, 100vw"
              />
            </figure>
          ))}
        </div>
      </section>

      {project.testimonial ? (
        <section className="rounded-3xl border border-neutral-200 bg-white/80 p-10 shadow-sm backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-neutral-500">
            Client testimonial
          </p>
          <blockquote className="mt-4 text-2xl font-semibold italic leading-snug text-neutral-800">
            “{project.testimonial.quote}”
          </blockquote>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">
            {project.testimonial.author}
            {project.testimonial.role ? ` · ${project.testimonial.role}` : ""}
          </p>
        </section>
      ) : null}

      <section className="rounded-3xl border border-neutral-200 bg-white/70 p-8 shadow-sm backdrop-blur">
        <ShareButtons title={project.title} url={shareUrl} />
      </section>
    </article>
  );
}
