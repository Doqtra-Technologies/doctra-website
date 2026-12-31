import Link from 'next/link';
import { ServiceIcon, type ServiceIconName } from './ServiceIcon';
import { Icon } from './ui';

const services: { title: string; description: string; icon: ServiceIconName; href: string }[] = [
  {
    title: 'Custom Web Development',
    description: 'Company websites, booking and enquiry flows, and content you can edit yourself. Designed for your brand and built to be fast.',
    icon: 'website',
    href: '/services#web-development',
  },
  {
    title: 'ERP Systems',
    description: 'Replace scattered spreadsheets with one system for inventory, orders, finance and staff, shaped around your process.',
    icon: 'erp',
    href: '/services#erp-systems',
  },
  {
    title: 'Automated Workflows',
    description: 'We map the repetitive work in your business and hand it to automations that connect the apps you already use.',
    icon: 'workflow',
    href: '/services#automated-workflows',
  },
  {
    title: 'AI Integration',
    description: 'Chatbots that answer from your own content, and custom AI models built into your website or internal tools.',
    icon: 'assistant',
    href: '/services#ai-integration',
  },
];

export function OurServicesSection() {
  return (
    <section className="mx-auto max-w-[112rem] px-5 pb-24 sm:px-8 lg:pb-32">
      <h2 className="max-w-[12em] text-[clamp(2.4rem,4.6vw,4.1rem)]">What would you like us to build?</h2>
      <ul className="mt-12 border-t border-line">
        {services.map((service) => (
          <li key={service.title} className="border-b border-line">
            <Link href={service.href} className="group grid items-center gap-x-8 gap-y-4 py-8 transition-colors hover:text-sky sm:grid-cols-[auto_1fr] lg:grid-cols-[auto_4fr_6fr_auto] lg:py-10">
              <ServiceIcon name={service.icon} />
              <h3 className="text-2xl font-medium tracking-tight lg:text-3xl">{service.title}</h3>
              <p className="max-w-[38rem] leading-relaxed text-body sm:col-start-2 lg:col-start-auto">{service.description}</p>
              <Icon name="arrow" className="hidden size-6 transition-transform group-hover:translate-x-1 lg:block" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
