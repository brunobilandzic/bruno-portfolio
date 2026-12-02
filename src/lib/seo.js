import { copy, locales, pathFor, person } from '../content/site';

export const siteUrl = new URL('https://brunobilandzic.from.hr/');

const vercelEnvironment = process.env.VERCEL_TARGET_ENV || process.env.VERCEL_ENV;
export const isIndexable = process.env.NODE_ENV === 'production' && (vercelEnvironment
  ? vercelEnvironment === 'production'
  : process.env.SITE_INDEXABLE === 'true');

export const absolute = (path) => new URL(path, siteUrl).href;

export function alternatesFor(locale, slug) {
  return {
    canonical: absolute(pathFor(locale, slug)),
    languages: {
      ...Object.fromEntries(locales.map((lang) => [lang, absolute(pathFor(lang, slug))])),
      'x-default': absolute(slug ? pathFor('hr', slug) : '/'),
    },
  };
}

export function metadataFor(locale, project) {
  return pageMetadata(
    locale,
    project ? project[locale].seo : copy[locale].seo,
    alternatesFor(locale, project?.slug),
    project ? 'website' : 'profile',
    project,
  );
}

export function entryMetadata() {
  return pageMetadata('hr', {
    title: `${person.name} | Portfolio`,
    description: 'Osobni portfolio Brune Bilandžića iz Splita. Projekti web aplikacija, obrazovanje i Pogon Studio na hrvatskom i engleskom.',
  }, { ...alternatesFor('hr'), canonical: absolute('/') }, 'website');
}

function pageMetadata(locale, { title, description }, alternates, type, project) {
  const image = {
    url: absolute(project?.socialImage ?? '/social.png'),
    width: 1200,
    height: 630,
    alt: (project?.socialImage && project.screenshots[0]?.alt[locale]) || copy[locale].socialAlt,
  };

  return {
    title,
    description,
    alternates,
    openGraph: {
      title, description, url: alternates.canonical, siteName: person.name,
      type,
      locale: locale === 'hr' ? 'hr_HR' : 'en_US',
      alternateLocale: [locale === 'hr' ? 'en_US' : 'hr_HR'],
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
