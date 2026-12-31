const url = 'https://doqtratechnology.netlify.app';

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${url}/#organization`,
      name: 'Doqtra Technologies',
      alternateName: 'DOQTRA',
      url,
      logo: `${url}/doqtra.jpg`,
      image: `${url}/doqtra.jpg`,
      description:
        'Doqtra Technologies builds custom websites, ERP systems and full stack applications, automates workflows, and integrates AI models for businesses.',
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
};

export function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
