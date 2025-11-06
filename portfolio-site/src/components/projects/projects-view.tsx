"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/data/projects";
import { CategoryFilter } from "./category-filter";
import { ProjectCard } from "./project-card";

type ProjectsViewProps = {
  projects: Project[];
  categories: ProjectCategory[];
};

export function ProjectsView({ projects, categories }: ProjectsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "All">("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((project) =>
      project.categories.includes(selectedCategory)
    );
  }, [projects, selectedCategory]);

  return (
    <div className="space-y-12">
      <CategoryFilter
        categories={categories}
        value={selectedCategory}
        onChange={setSelectedCategory}
      />

      <p className="text-sm text-neutral-500">
        Displaying{" "}
        <span className="font-semibold text-neutral-700">
          {filteredProjects.length.toString().padStart(2, "0")}
        </span>{" "}
        project{filteredProjects.length === 1 ? "" : "s"}
        {selectedCategory === "All" ? "" : ` in ${selectedCategory}`}.
      </p>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
