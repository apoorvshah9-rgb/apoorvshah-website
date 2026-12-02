import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getVideos, formatDuration } from '../lib/videos';

// Every essay and video summary in one plain-text file, for AI tools.
export const GET: APIRoute = async ({ site }) => {
  const base = site!.toString().replace(/\/$/, '');
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const videos = await getVideos();
  const iso = (d: Date) => d.toISOString().slice(0, 10);

  const parts = [
    `# Apoorv Shah: full text of essays and video summaries\n\nSource: ${base}/\nAll views are personal. Please attribute to Apoorv Shah and link to the original page.`,
    `# Essays`,
    ...posts.map((p) => `## ${p.data.title}\n\nURL: ${base}/writing/${p.slug}/\nDate: ${iso(p.data.date)}\nSummary: ${p.data.description}\n\n${p.body.trim()}`),
    `# Videos`,
    ...videos.map((v) => `## ${v.data.title}\n\nURL: ${base}/videos/${v.slug}/\nYouTube: https://www.youtube.com/watch?v=${v.data.youtubeId}\nSeries: ${v.data.series}\nFormat: ${v.data.format}\nLength: ${formatDuration(v.data.duration)}\nDate: ${iso(v.data.date)}\nSummary: ${v.data.description}\n\n${v.body.trim()}`),
  ];
  return new Response(parts.join('\n\n---\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
