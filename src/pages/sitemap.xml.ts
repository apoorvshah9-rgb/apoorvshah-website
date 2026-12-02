import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getVideos } from '../lib/videos';

// Rebuilt on every deploy, so new posts and videos are listed automatically.
export const GET: APIRoute = async ({ site }) => {
  const base = site!.toString().replace(/\/$/, '');
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const videos = await getVideos();

  const urls: { loc: string; lastmod?: Date; video?: string }[] = [
    { loc: '/' },
    { loc: '/writing/' },
    { loc: '/videos/' },
    { loc: '/links/' },
    { loc: '/bio/' },
    ...posts.map((p) => ({ loc: `/writing/${p.slug}/`, lastmod: p.data.date })),
    ...videos.map((v) => ({
      loc: `/videos/${v.slug}/`,
      lastmod: v.data.date,
      video: `<video:video>
      <video:thumbnail_loc>https://i.ytimg.com/vi/${v.data.youtubeId}/hqdefault.jpg</video:thumbnail_loc>
      <video:title>${esc(v.data.title)}</video:title>
      <video:description>${esc(v.data.description)}</video:description>
      <video:player_loc>https://www.youtube.com/embed/${v.data.youtubeId}</video:player_loc>${
        v.data.duration ? `\n      <video:duration>${v.data.duration}</video:duration>` : ''
      }
      <video:publication_date>${v.data.date.toISOString().slice(0, 10)}</video:publication_date>
    </video:video>`,
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls
  .map(
    (u) => `  <url>
    <loc>${base}${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod.toISOString().slice(0, 10)}</lastmod>` : ''}${
      u.video ? `\n    ${u.video}` : ''
    }
  </url>`,
  )
  .join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
