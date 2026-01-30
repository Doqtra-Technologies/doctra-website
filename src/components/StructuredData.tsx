'use client';

export function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'DOQTRA',
    alternateName: 'DOQTRA Digital Solutions',
    url: 'https://doqtratechnology.netlify.app',
    logo: 'https://doqtratechnology.netlify.app/logo.png',
    description: 'Transform your digital presence with expert tech solutions. DOQTRA provides web development, AI integration, and automated workflows for nonprofits, faith-based organizations, and enterprises.',
    sameAs: [
      'https://instagram.com/doqtra',
      'https://x.com/doqtra',
      'https://linkedin.com/company/doqtra'
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      availableLanguage: 'English'
    },
    areaServed: {
      '@type': 'Place',
      name: 'Worldwide'
    },
    knowsAbout: [
      'Web Development',
      'AI Integration',
      'Automated Workflows',
      'Digital Transformation',
      'Nonprofit Technology Solutions',
      'Enterprise Software Development'
    ]
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DOQTRA',
    url: 'https://doqtratechnology.netlify.app',
    description: 'DOQTRA provides innovative digital solutions including web development, AI integration, and automated workflows.',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://doqtratechnology.netlify.app/search?q={search_term_string}'
      },
      'query-input': 'required name=search_term_string'
    }
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'DOQTRA',
    image: 'https://doqtratechnology.netlify.app/logo.png',
    '@id': 'https://doqtratechnology.netlify.app',
    url: 'https://doqtratechnology.netlify.app',
    telephone: '',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'US'
    },
    geo: {
      '@type': 'GeoCoordinates',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday'
      ],
      opens: '09:00',
      closes: '17:00'
    },
    sameAs: [
      'https://instagram.com/doqtra',
      'https://x.com/doqtra',
      'https://linkedin.com/company/doqtra'
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
    </>
  );
}
