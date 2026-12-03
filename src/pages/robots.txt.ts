import type { APIRoute } from 'astro';
import { isStaging } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const body = isStaging(site)
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
