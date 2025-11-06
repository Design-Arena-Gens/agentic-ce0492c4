import type { Metadata } from "next";
import { ProjectsView } from "@/components/projects/projects-view";
import { projectCategories, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore photography, design, and illustration projects with filterable categories and detailed case studies.",
};

export default function ProjectsPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-neutral-500">
          Project archive
        </p>
        <h1 className="text-4xl font-semibold text-neutral-900 sm:text-5xl">
          A curated selection of campaign, brand, and editorial collaborations.
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
          Filter by category to explore projects that align with your needs. Each
          case study includes behind-the-scenes insights, galleries, and
          measurable impact.
        </p>
      </header>

      <ProjectsView projects={projects} categories={projectCategories} />
    </div>
  );
}
