import { projects } from '../content/projects';
import { locales } from '../content/site';
import { absolute, alternatesFor, isIndexable } from '../lib/seo';

export const dynamic = 'force-static';

export default function sitemap() {
  if (!isIndexable) return [];

  const homePages = locales.map((locale) => sitemapEntry(locale));
  const projectPages = projects.flatMap(({ slug }) => locales.map((locale) => sitemapEntry(locale, slug)));
  return [
    { url: absolute('/'), alternates: { languages: alternatesFor('hr').languages } },
    ...homePages,
    ...projectPages,
  ];
}

function sitemapEntry(locale, slug) {
  const { canonical, languages } = alternatesFor(locale, slug);
  return { url: canonical, alternates: { languages } };
}
