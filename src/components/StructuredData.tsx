import { getDictionary } from '@/i18n';
import { localePath, SITE_URL as url, type LangProps } from '@/i18n/config';

const ORGANIZATION = { '@id': `${url}/#organization` };
const WEBSITE = { '@id': `${url}/#website` };

const Script = ({ graph }: { graph: object[] }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }}
  />
);

/** The company and the website, described once on every page. */
export function StructuredData({ lang }: LangProps) {
  return (
    <Script
      graph={[
        {
          '@type': 'ProfessionalService',
          ...ORGANIZATION,
          name: 'Doqtra Technologies',
          alternateName: ['DOQTRA', 'Doqtra'],
          url,
          logo: { '@type': 'ImageObject', url: `${url}/doqtra-logo.png`, width: 1200, height: 600 },
          image: `${url}/og.jpg`,
          description: getDictionary(lang).meta.organization,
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
            'n8n',
            'AI Integration',
            'Chatbots',
          ],
        },
        { '@type': 'WebSite', ...WEBSITE, name: 'Doqtra Technologies', alternateName: 'Doqtra', url, inLanguage: ['en', 'de'], publisher: ORGANIZATION },
      ]}
    />
  );
}

interface PageDataProps extends LangProps {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  /** Pages between the home page and this one. */
  parents?: { name: string; path: string }[];
  service?: boolean;
  faqs?: { question: string; answer: string }[];
}

/** One page: what it is, where it sits in the site and, for services, the offer and its questions. */
export function PageData({ lang, path, name, description, type = 'WebPage', parents = [], service, faqs }: PageDataProps) {
  const address = (to: string) => url + localePath(lang, to);
  const page = address(path);
  const trail = [{ name: getDictionary(lang).servicePages.home, path: '/' }, ...parents, { name, path }];
  const graph: object[] = [
    {
      '@type': type,
      '@id': `${page}#webpage`,
      url: page,
      name,
      description,
      inLanguage: lang,
      isPartOf: WEBSITE,
      about: service ? { '@id': `${page}#service` } : ORGANIZATION,
      breadcrumb: { '@id': `${page}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${page}#breadcrumb`,
      itemListElement: trail.map((step, i) => ({ '@type': 'ListItem', position: i + 1, name: step.name, item: address(step.path) })),
    },
  ];
  if (service) {
    graph.push({ '@type': 'Service', '@id': `${page}#service`, name, serviceType: name, description, url: page, provider: ORGANIZATION, areaServed: { '@type': 'Place', name: 'Worldwide' } });
  }
  if (faqs) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${page}#faq`,
      inLanguage: lang,
      mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
    });
  }
  return <Script graph={graph} />;
}
