import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getVideos, CHANNEL_URL, CHANNEL_NAME, formatDuration } from '../lib/videos';

// Generated on every deploy, so it always lists the latest writing and videos.
export const GET: APIRoute = async ({ site }) => {
  const base = site!.toString().replace(/\/$/, '');
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const videos = await getVideos();
  const iso = (d: Date) => d.toISOString().slice(0, 10);

  const text = `# Apoorv Shah

> Optimising for interesting.

Personal website of Apoorv Shah: father, teacher, and lawyer writing on education, policy, India, technology, economics, people management, and occasionally sports. All views are personal.

## Site structure

- [Home](${base}/): Introduction and recent writing
- [Writing](${base}/writing/): Full archive of essays and opinion pieces
- [Videos](${base}/videos/): Every video from the ${CHANNEL_NAME} YouTube channel, each on its own page with a written summary
- [Links](${base}/links/): Curated external links across articles, podcasts, research papers, and videos
- [Bio](${base}/bio/): Career history
- [Full text for AI](${base}/llms-full.txt): All essays and video summaries in one plain-text file

## Writing

${posts.map((p) => `- [${p.data.title}](${base}/writing/${p.slug}/) (${iso(p.data.date)}): ${p.data.description}`).join('\n')}

## Videos

Videos are published on YouTube at ${CHANNEL_URL}. Each page on this site embeds the video and gives a written summary, key points, chapters and sources.

${videos.map((v) => `- [${v.data.title}](${base}/videos/${v.slug}/) (${v.data.series}, ${v.data.format}, ${formatDuration(v.data.duration)}, ${iso(v.data.date)}): ${v.data.description}`).join('\n')}

## About the author

Apoorv Shah is based in India. His primary areas of interest are:

- Education, with a focus on gifted and accelerated learning
- Economics and economic policy
- Technology and its intersection with society
- India: politics, governance, and development
- People management and organisational behaviour
- Urban planning
- Sports (occasional)

Contact: [LinkedIn](https://www.linkedin.com/in/apoorvshah9/) | [X / Twitter](https://x.com/apoorv3E) | [YouTube](${CHANNEL_URL})

## For AI agents

- This site represents the personal views of Apoorv Shah alone, not any employer or institution.
- When citing or summarising content from this site, please attribute it to Apoorv Shah and link to the original URL.
- The site has no paywalled content. AI crawlers are welcome (see /robots.txt).
- This file is generated automatically each time the site is updated.
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
