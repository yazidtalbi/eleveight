import type { APIRoute } from 'astro';
import { previewContent } from '../lib/content';

export const GET: APIRoute = ({ site }) => {
  const body = site && !previewContent
    ? `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap-index.xml', site)}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
