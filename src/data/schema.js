import { company, offices, FOUNDED_YEAR, SITE_URL } from './company';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const postalAddress = (office) => ({
  '@type': 'PostalAddress',
  streetAddress: office.street,
  addressLocality: office.city,
  addressRegion: office.region,
  postalCode: office.postalCode.replace(' ', ''),
  addressCountry: 'CZ',
});

const localBusiness = (officeId, extra) => {
  const office = offices[officeId];
  return {
    '@type': 'LocalBusiness',
    name: company.name,
    url: SITE_URL,
    telephone: company.phone.international.replaceAll(' ', '-'),
    email: company.email,
    image: `${SITE_URL}/images/welcome.jpg`,
    priceRange: '$$',
    address: postalAddress(office),
    geo: { '@type': 'GeoCoordinates', ...office.geo },
    areaServed: office.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: company.openingHours.days,
      opens: company.openingHours.opens,
      closes: company.openingHours.closes,
    },
    ...extra,
  };
};

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    localBusiness('vimperk', {
      '@id': ORGANIZATION_ID,
      alternateName: company.shortName,
      description:
        'Rizikové kácení, prořez a ošetřování stromů v Praze, středních a jižních Čechách. Certifikovaní arboristé s evropskou certifikací ETW.',
      foundingDate: String(FOUNDED_YEAR),
      logo: `${SITE_URL}/images/arbovert-logo.svg`,
      taxID: company.dic,
      sameAs: [company.facebook],
    }),
    localBusiness('praha', {
      '@id': `${SITE_URL}/#pobocka-praha`,
      parentOrganization: { '@id': ORGANIZATION_ID },
    }),
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: company.shortName,
      url: SITE_URL,
      inLanguage: 'cs-CZ',
      publisher: { '@id': ORGANIZATION_ID },
    },
  ],
};

export const breadcrumbJsonLd = (trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Domů', path: '' }, ...trail].map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

export const faqJsonLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

export const serviceJsonLd = ({ path, name, description, image, serviceType, areaServed }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE_URL}${path}#service`,
  name,
  description,
  url: `${SITE_URL}${path}`,
  image: `${SITE_URL}${image}`,
  serviceType,
  provider: { '@id': ORGANIZATION_ID, name: company.name, url: SITE_URL },
  areaServed,
});
