import { getCollection, type CollectionEntry } from 'astro:content';

export type Video = CollectionEntry<'videos'>;

export const CHANNEL_URL = 'https://www.youtube.com/@ConstituencyOf_One';
export const CHANNEL_NAME = 'Constituency of One';

// Order series appear in on the Videos page. Any new series is added after these.
export const SERIES_ORDER = [
  'Dear Constituent',
  "Nobody's Fault, Everyone's Problem",
  'Paper Explained',
  'Ground Up',
];

export async function getVideos() {
  const all = await getCollection('videos', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDuration(secs?: number) {
  if (!secs) return '';
  const m = Math.floor(secs / 60);
  const s = String(secs % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function isoDuration(secs?: number) {
  if (!secs) return undefined;
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `PT${m}M${s}S`;
}

export function thumbnail(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function watchUrl(v: Video) {
  return v.data.format === 'Short'
    ? `https://www.youtube.com/shorts/${v.data.youtubeId}`
    : `https://www.youtube.com/watch?v=${v.data.youtubeId}`;
}

export function formatDate(date: Date, month: 'short' | 'long' = 'short') {
  return date.toLocaleDateString('en-IN', { day: 'numeric', month, year: 'numeric' });
}
