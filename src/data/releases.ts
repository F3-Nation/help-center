import { getCollection } from 'astro:content';

export async function getReleases() {
  const entries = await getCollection('docs', ({ data }) => Boolean(data.releaseDate));
  return entries.map(({ id, data }) => {
    const date = data.releaseDate!;
    return {
      id, date, href: `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${id}/`,
      label: new Date(date).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' }),
      title: data.title, summary: data.description,
    };
  }).sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
}
