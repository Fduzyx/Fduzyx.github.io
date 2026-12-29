import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n';

/** Entries are stored as `<locale>/<slug>.md`. */
export const projectSlug = (project: CollectionEntry<'research'>) => project.id.split('/')[1];
export const getProjects = async (locale: Locale) =>
  (await getCollection('research', ({ id }) => id.startsWith(`${locale}/`))).sort((a, b) => a.data.order - b.data.order);
