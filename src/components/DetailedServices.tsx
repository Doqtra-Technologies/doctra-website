import { BookButton } from './BookButton';
import { ScenePanel } from './ScenePanel';
import { AiArt, AutomateArt, BuildArt, ErpArt } from './ServiceArt';
import { FeatureList } from './ui';

const services = [
  {
    id: 'web-development',
    art: <BuildArt />,
    title: 'Custom Web Development',
    description:
      'Professional websites and full stack applications tailored to your needs. We handle the design, the interface, the server and the database, so you get one complete product from one team.',
    features: [
      'Business and marketing websites',
      'Full stack web applications',
      'Content you can edit yourself (CMS)',
      'Booking, ordering and enquiry forms',
      'Responsive design and performance',
    ],
  },
  {
    id: 'erp-systems',
    art: <ErpArt />,
    title: 'ERP Systems',
    description:
      'Run your business from one place. We build ERP systems around the way your teams already work, and connect them to the software you want to keep.',
    features: [
      'Inventory and purchasing',
      'Orders and customer records',
      'Finance and invoicing',
      'Staff records and access control',
      'Dashboards and reports',
    ],
  },
  {
    id: 'automated-workflows',
    art: <AutomateArt />,
    title: 'Automated Workflows',
    description:
      'Streamline operations and boost efficiency. We use tools like n8n to connect your apps and take repetitive tasks off your team.',
    features: [
      'Process automation with n8n',
      'App and API integration',
      'Data synchronization',
      'Notifications and approvals',
      'AI steps inside your workflows',
    ],
  },
  {
    id: 'ai-integration',
    view: 'reeds' as const,
    art: <AiArt />,
    title: 'AI Integration',
    description:
      'Intelligent chatbots and custom AI solutions. We integrate current AI models into your website and internal tools, using your own content and data.',
    features: [
      'Custom chatbots',
      'Retrieval-Augmented Generation (RAG)',
      'Custom AI solutions',
      'AI-powered automation',
      'Document and data processing',
    ],
  },
];

export function DetailedServices() {
  return (
    <section className="mx-auto max-w-[112rem] space-y-24 px-5 py-24 sm:px-8 lg:space-y-32 lg:py-32">
      {services.map((service, index) => (
        <div key={service.id} id={service.id} className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <ScenePanel view={service.view} className={`flex min-h-96 flex-col justify-center px-8 pb-20 pt-10 lg:min-h-[36rem] ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
            {service.art}
          </ScenePanel>
          <div className="self-center">
            <h2 className="max-w-[10em] text-[clamp(2.2rem,3.8vw,3.4rem)]">{service.title}</h2>
            <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-body">{service.description}</p>
            <h3 className="mb-3 mt-8 font-medium">Key Features</h3>
            <FeatureList items={service.features} />
            <BookButton className="mt-8">Get Started</BookButton>
          </div>
        </div>
      ))}
    </section>
  );
}
