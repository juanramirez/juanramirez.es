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

// Public URL slug: the entry id without its language suffix and extension
// ("coding/synapse.es.md" -> "coding/synapse"), so both languages share a path.
// project.slug keeps Astro's default ("coding/synapsees") because Remark42
// comment threads are keyed on it.
export const projectSlug = (project: Project) =>
  project.id.replace(/(\.es)?\.mdx?$/, "");

export const projectHref = (project: Project) =>
  `${project.data.lang === "es" ? "/es" : ""}/portfolio/${projectSlug(project)}/`;
