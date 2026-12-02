import { copy, education, locales, pathFor, person, studio, technologies } from '../content/site';
import { absolute } from './seo';

const websiteId = absolute('/#website');
const personId = absolute('/#bruno');

const author = {
  '@type': 'Person',
  '@id': personId,
  name: person.name,
  url: absolute(pathFor('hr')),
};

function personSchema(locale) {
  return {
    ...author,
    alternateName: person.alternateName,
    sameAs: [person.github],
    jobTitle: copy[locale].role,
    homeLocation: { '@type': 'City', name: 'Split', containedInPlace: { '@type': 'Country', name: 'Croatia' } },
    alumniOf: Object.values(education).map((school) => ({ '@type': 'EducationalOrganization', name: school[locale] })),
    knowsAbout: technologies,
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    name: person.name,
    url: absolute('/'),
    inLanguage: locales,
    author,
  };
}

export function profileSchema(locale) {
  const url = absolute(pathFor(locale));
  return {
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: copy[locale].seo.title,
        description: copy[locale].seo.description,
        inLanguage: locale,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
        mentions: { '@type': 'Brand', name: studio.name, url: studio.url },
      },
      personSchema(locale),
    ],
  };
}

export function projectSchema(locale, project) {
  const t = copy[locale];
  const data = project[locale];
  const url = absolute(pathFor(locale, project.slug));
  const projectUrl = absolute(pathFor('hr', project.slug));
  const appId = `${projectUrl}#application`;
  const breadcrumbId = `${url}#breadcrumb`;

  return {
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: data.seo.title,
        description: data.seo.description,
        inLanguage: locale,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': appId },
        breadcrumb: { '@id': breadcrumbId },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': appId,
        name: project.title,
        description: data.intro,
        url: project.demo ?? projectUrl,
        author: { '@id': personId },
        featureList: data.features,
        ...(project.socialImage && { image: absolute(project.socialImage) }),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.projects, item: absolute(`${pathFor(locale)}#work`) },
          { '@type': 'ListItem', position: 2, name: project.title, item: url },
        ],
      },
      ...(project.github ? [{
        '@type': 'SoftwareSourceCode',
        name: project.title,
        codeRepository: project.github,
        author: { '@id': personId },
        targetProduct: { '@id': appId },
      }] : []),
      author,
    ],
  };
}
