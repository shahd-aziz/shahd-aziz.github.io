import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

const byOrder = (a: Project, b: Project) => a.data.order - b.data.order;

/** All projects of one direction ("engineering" or "web"), in display order. */
export async function getProjects(direction?: 'engineering' | 'web') {
  const all = await getCollection('projects');
  return all.filter((p) => !direction || p.data.direction === direction).sort(byOrder);
}

/** Projects marked `featured: true`: engineering first, then web. */
export async function getFeatured() {
  const all = await getCollection('projects', (p) => p.data.featured);
  return [
    ...all.filter((p) => p.data.direction === 'engineering').sort(byOrder),
    ...all.filter((p) => p.data.direction === 'web').sort(byOrder),
  ];
}
