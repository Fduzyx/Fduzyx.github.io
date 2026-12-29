import type { APIRoute } from 'astro';
import { alternates } from '../i18n';
import { withBase } from '../lib/paths';
import { getProjects, projectSlug } from '../lib/research';
export const GET: APIRoute = async ({ site }) => {
  const paths = ['', 'credits/', ...(await getProjects('en')).map(project => `research/${projectSlug(project)}/`)];
  const url = (href: string) => new URL(href, site).href;
  const entries = paths.flatMap(path => {
    const pages = alternates(withBase(path));
    const links = pages.map(page => `<xhtml:link rel="alternate" hreflang="${page.tag}" href="${url(page.href)}"/>`).join('');
    return pages.map(page => `<url><loc>${url(page.href)}</loc>${links}</url>`);
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
