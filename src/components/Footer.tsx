import Link from 'next/link';
import { getDictionary } from '@/i18n';
import { localePath, type LangProps } from '@/i18n/config';
import { CurrentYear } from './CurrentYear';
import { Hills } from './Hills';

const socials = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/doqtra',
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" />
      </g>
    ),
  },
  {
    name: 'X (Twitter)',
    href: 'https://x.com/doqtra',
    icon: <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/doqtra',
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </g>
    ),
  },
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
    <footer className="relative overflow-hidden bg-sky text-white" itemScope itemType="https://schema.org/Organization">
      <div className="mx-auto max-w-[112rem] px-5 pt-20 sm:px-8 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-[5fr_7fr]">
          <div>
            <h2 className="text-[clamp(2.4rem,4.6vw,4.1rem)]">{text.title}</h2>
            <p className="mt-5 max-w-[26rem] leading-relaxed text-white/90">
              {text.text}
            </p>
            <h3 className="sr-only">{text.follow}</h3>
            <ul className="mt-8 flex gap-3">
              {socials.map((social) => (
                <li key={social.href}>
                  <a href={social.href} aria-label={`${text.followOn} ${social.name}`} target="_blank" rel="noopener noreferrer" itemProp="sameAs" className="flex size-11 items-center justify-center border border-white/40 transition-colors hover:bg-white hover:text-sky">
                    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">{social.icon}</svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={`Footer: ${column.title}`}>
                <h3 className="font-medium text-straw">{column.title}</h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={localePath(lang, href)} className="hyphens-auto wrap-anywhere underline-offset-4 hover:underline">{label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mt-16">
        <p itemProp="name" className="text-center font-serif text-[clamp(5rem,22vw,24rem)] font-light leading-[0.8] tracking-[-0.06em]">DOQTRA</p>
        <div className="-mb-[17%] -mt-[7%]">
          <Hills />
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06300f] via-[#06300f]/85 to-transparent pt-24">
          <div className="mx-auto flex max-w-[112rem] flex-col gap-4 px-5 pb-8 text-sm sm:px-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p itemProp="description">{text.tagline}</p>
              <p className="mt-1">© <CurrentYear /> Doqtra Technologies. {text.rights}</p>
            </div>
            <nav className="flex gap-6" aria-label={text.legal}>
              <Link href={localePath(lang, '/terms')} prefetch={false} className="underline-offset-4 hover:underline">{text.terms}</Link>
              <Link href={localePath(lang, '/privacy')} prefetch={false} className="underline-offset-4 hover:underline">{text.privacy}</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
