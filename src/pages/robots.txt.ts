import type { APIRoute } from 'astro';
import { withBase } from '../utils/paths';

export const GET: APIRoute = ({ site }) => {
  const origin = site?.toString().replace(/\/+$/, '') || 'https://moderathor12.github.io';
  const sitemapPath = withBase('sitemap-index.xml');
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${origin}${sitemapPath}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
