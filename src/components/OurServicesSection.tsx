import Link from 'next/link';
import { getDictionary } from '@/i18n';
import { localePath, type LangProps } from '@/i18n/config';
import { ServiceIcon, type ServiceIconName } from './ServiceIcon';
import { Icon } from './ui';

const services: { key: 'web' | 'erp' | 'automation' | 'ai'; icon: ServiceIconName; href: string }[] = [
  { key: 'web', icon: 'website', href: '/services#web-development' },
  { key: 'erp', icon: 'erp', href: '/services#erp-systems' },
  { key: 'automation', icon: 'workflow', href: '/services#automated-workflows' },
  { key: 'ai', icon: 'assistant', href: '/services#ai-integration' },
];

export function OurServicesSection({ lang }: LangProps) {
  const { build: text } = getDictionary(lang);
  return (
    <section className="mx-auto max-w-[112rem] px-5 pb-24 sm:px-8 lg:pb-32">
      <h2 className="max-w-[12em] text-[clamp(2.4rem,4.6vw,4.1rem)]">{text.title}</h2>
      <ul className="mt-12 border-t border-line">
        {services.map((service) => (
          <li key={service.key} className="border-b border-line">
            <Link href={localePath(lang, service.href)} className="group grid items-center gap-x-8 gap-y-4 py-8 transition-colors hover:text-fern sm:grid-cols-[auto_1fr] lg:grid-cols-[auto_4fr_6fr_auto] lg:py-10">
              <ServiceIcon name={service.icon} />
              <h3 className="text-2xl font-medium tracking-tight lg:text-3xl">{text[service.key].title}</h3>
              <p className="max-w-[38rem] leading-relaxed text-body sm:col-start-2 lg:col-start-auto">{text[service.key].text}</p>
              <Icon name="arrow" className="hidden size-6 transition-transform group-hover:translate-x-1 lg:block" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
