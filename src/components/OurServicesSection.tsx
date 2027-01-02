import Link from 'next/link';
import coast from '@/assets/scenes/coconut-coast.webp';
import loneTree from '@/assets/scenes/lone-tree.webp';
import meadow from '@/assets/scenes/meadow.webp';
import teaTerraces from '@/assets/scenes/tea-terraces.webp';
import { getDictionary } from '@/i18n';
import { localePath, type LangProps } from '@/i18n/config';
import { ScenePanel } from './ScenePanel';
import { ServiceDiscs } from './ServiceDiscs';
import type { ServiceIconName } from './ServiceIcon';
import { Icon, SectionHeading, type IconName } from './ui';

/* Wide and narrow cards mirror the order used in ExpertiseSection. */
const services = [
  { key: 'web', icon: 'website', related: ['build', 'calendar'], href: '/services#web-development', scene: { image: coast }, span: 'lg:col-span-5' },
  { key: 'erp', icon: 'erp', related: ['box', 'chart'], href: '/services#erp-systems', scene: { image: teaTerraces, className: 'object-[75%_50%]' }, span: 'lg:col-span-3' },
  { key: 'automation', icon: 'workflow', related: ['mail', 'calendar'], href: '/services#automated-workflows', scene: { image: meadow }, span: 'lg:col-span-3' },
  { key: 'ai', icon: 'assistant', related: ['review', 'people'], href: '/services#ai-integration', scene: { image: loneTree, className: 'origin-top object-[10%_0%] lg:object-top' }, span: 'lg:col-span-5' },
] satisfies { key: 'web' | 'erp' | 'automation' | 'ai'; icon: ServiceIconName; related: [IconName, IconName]; href: string; scene: object; span: string }[];

export function OurServicesSection({ lang }: LangProps) {
  const { build: text } = getDictionary(lang);
  return (
    <section className="mx-auto max-w-[112rem] px-5 pb-16 sm:pb-24 sm:px-8 lg:pb-32">
      <SectionHeading title={text.title} />
      <div className="mt-9 grid sm:mt-14 gap-5 lg:grid-cols-8">
        {services.map((service, i) => (
          <ScenePanel key={service.key} scene={service.scene} style={{ transitionDelay: `${(i % 2) * 100}ms` }} className={`group flex min-h-[26rem] flex-col justify-between p-6 sm:min-h-[31rem] sm:p-8 ${service.span}`}>
            <ServiceDiscs icon={service.icon} related={service.related} />
            <div className="flex items-end justify-between gap-6 text-cream">
              <div>
                <h3 className="text-subtitle">
                  {/* The link covers the whole card. */}
                  <Link href={localePath(lang, service.href)} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4">{text[service.key].title}</Link>
                </h3>
                <p className="mt-2.5 max-w-lg leading-relaxed">{text[service.key].text}</p>
              </div>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cream text-ink transition-colors group-hover:bg-mint">
                <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </ScenePanel>
        ))}
      </div>
    </section>
  );
}
