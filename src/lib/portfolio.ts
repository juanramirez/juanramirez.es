import type { CollectionEntry } from "astro:content";

type Project = CollectionEntry<"portfolio">;

// Active work first, then finished projects, then ideas.
const statusOrder: Record<Project["data"]["status"], number> = {
  "in-alpha": 0,
  "in-development": 1,
  published: 2,
  planned: 3,
};

export const compareProjects = (a: Project, b: Project) =>
  statusOrder[a.data.status] - statusOrder[b.data.status] ||
  a.data.name.localeCompare(b.data.name);
