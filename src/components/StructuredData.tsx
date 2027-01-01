import { getDictionary } from '@/i18n';
import { SITE_URL as url, type LangProps } from '@/i18n/config';

const buildSchema = (description: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${url}/#organization`,
      name: 'Doqtra Technologies',
      alternateName: 'DOQTRA',
      url,
      logo: `${url}/doqtra-logo.png`,
      image: `${url}/og.jpg`,
      description,
      telephone: '+918904445302',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Mangalore',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
      areaServed: { '@type': 'Place', name: 'Worldwide' },
      sameAs: [
        'https://instagram.com/doqtra',
        'https://x.com/doqtra',
        'https://linkedin.com/company/doqtra',
      ],
      knowsAbout: [
        'Custom Web Development',
        'ERP Systems',
        'Full Stack Development',
        'Workflow Automation',
        'AI Integration',
        'Chatbots',
      ],
    },
    {
      '@type': 'WebSite',
      name: 'Doqtra Technologies',
      url,
      publisher: { '@id': `${url}/#organization` },
    },
  ],
});

export function StructuredData({ lang }: LangProps) {
  const schema = buildSchema(getDictionary(lang).meta.organization);
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
