import Link from 'next/link';
import { getDictionary } from '@/i18n';
import { localePath, type LangProps } from '@/i18n/config';
import { CurrentYear } from './CurrentYear';
import { Hills } from './Hills';
import { Logo } from './Logo';
import { Icon, type IconName } from './ui';

const socials: { name: string; href: string; icon: IconName }[] = [
  { name: 'Instagram', href: 'https://instagram.com/doqtra', icon: 'instagram' },
  { name: 'X (Twitter)', href: 'https://x.com/doqtra', icon: 'x' },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/doqtra', icon: 'linkedin' },
];

export function Footer({ lang }: LangProps) {
  const { footer: text, nav } = getDictionary(lang);
  const columns = [
    {
      title: text.navigation,
      links: [
        [nav.about, '/about'],
        [nav.work, '/clients'],
        [nav.services, '/services'],
        [text.contact, '/contact'],
      ],
    },
    {
      title: nav.markets,
      links: [
        [nav.nonprofits, '/markets/nonprofits'],
        [nav.faithBased, '/markets/faith-based'],
        [nav.enterprises, '/markets/enterprises'],
      ],
    },
    {
      title: nav.services,
      links: [
        [text.webDevelopment, '/services#web-development'],
        [text.erp, '/services#erp-systems'],
        [text.automation, '/services#automated-workflows'],
        [text.ai, '/services#ai-integration'],
        [text.allServices, '/services'],
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-blush text-ink" itemScope itemType="https://schema.org/Organization">
      <div className="mx-auto max-w-[80rem] px-5 pt-20 sm:px-8 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-[5fr_7fr]">
          <div>
            <h2 className="text-title">{text.title}</h2>
            <p className="mt-5 max-w-[26rem] leading-relaxed text-body">
              {text.text}
            </p>
            <h3 className="sr-only">{text.follow}</h3>
            <ul className="mt-8 flex gap-3">
              {socials.map((social) => (
                <li key={social.href}>
                  <a href={social.href} aria-label={`${text.followOn} ${social.name}`} target="_blank" rel="noopener noreferrer" itemProp="sameAs" className="flex size-11 items-center justify-center rounded-full border border-ink/20 transition-colors hover:bg-fern hover:text-cream">
                    <Icon name={social.icon} className="size-6" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={`Footer: ${column.title}`}>
                <h3 className="text-sm text-fern">{column.title}</h3>
                <ul className="mt-2 text-sm lg:mt-4 lg:space-y-2.5">
                  {column.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={localePath(lang, href)} className="inline-block py-2.5 leading-snug hyphens-auto wrap-anywhere underline-offset-4 hover:underline lg:inline lg:py-0">{label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mt-16 flow-root">
        <span itemProp="name" className="sr-only">Doqtra Technologies</span>
        <Logo className="mx-auto w-[82%]" />
        <div className="-mb-[17%] -mt-[7%]">
          <Hills />
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine via-pine/85 to-transparent pt-24 text-cream">
          <div className="mx-auto flex max-w-[80rem] flex-col gap-2 px-5 pb-5 md:gap-4 md:pb-8 text-sm sm:px-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p itemProp="description">{text.tagline}</p>
              <p className="mt-1">© <CurrentYear /> Doqtra Technologies. {text.rights}</p>
            </div>
            <nav className="flex gap-6" aria-label={text.legal}>
              <Link href={localePath(lang, '/terms')} prefetch={false} className="py-2.5 underline-offset-4 md:py-0 hover:underline">{text.terms}</Link>
              <Link href={localePath(lang, '/privacy')} prefetch={false} className="py-2.5 underline-offset-4 md:py-0 hover:underline">{text.privacy}</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
