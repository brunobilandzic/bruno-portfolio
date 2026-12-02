import { absolute, isIndexable } from '../lib/seo';

export const dynamic = 'force-static';

export default function robots() {
  return {
    // Let crawlers fetch the noindex meta tag on non-production pages.
    rules: { userAgent: '*', allow: '/' },
    ...(isIndexable && { sitemap: absolute('/sitemap.xml') }),
  };
}
