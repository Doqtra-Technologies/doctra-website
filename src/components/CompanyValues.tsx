import { Reveal } from './Reveal';
import { Icon, type IconName } from './ui';

const values: { icon: IconName; title: string; description: string; className: string; iconClass: string }[] = [
  {
    icon: 'heart',
    title: 'Dedication',
    description: 'We are committed to being your dedicated partner, providing consistent support and expertise throughout your digital transformation journey.',
    className: 'bg-sky text-white',
    iconClass: 'bg-white text-sky',
  },
  {
    icon: 'bolt',
    title: 'Innovation',
    description: 'We leverage cutting-edge technology and innovative solutions to help your organization stay ahead in the digital landscape.',
    className: 'bg-straw text-ink',
    iconClass: 'bg-night text-white',
  },
  {
    icon: 'people',
    title: 'Partnership',
    description: 'We believe in building long-term partnerships with our clients, understanding their unique needs and growing together.',
    className: 'bg-[#17500f] text-white',
    iconClass: 'bg-white text-grass',
  },
];

export function CompanyValues() {
  return (
    <section className="mx-auto max-w-[112rem] px-5 py-24 sm:px-8 lg:py-32">
      <h2 className="text-[clamp(2.4rem,4.6vw,4.1rem)]">Our Values</h2>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {values.map((value, i) => (
          <Reveal key={value.title} style={{ transitionDelay: `${i * 100}ms` }} className={`flex min-h-[24rem] flex-col justify-between p-8 ${value.className}`}>
            <span className={`flex size-16 items-center justify-center rounded-full ${value.iconClass}`}>
              <Icon name={value.icon} className="size-7" />
            </span>
            <div>
              <h3 className="text-2xl font-medium tracking-tight">{value.title}</h3>
              <p className="mt-3 leading-relaxed">{value.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
