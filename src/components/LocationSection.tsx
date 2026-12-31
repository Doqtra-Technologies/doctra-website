import { Icon } from './ui';

export function LocationSection() {
  return (
    <section className="mx-auto max-w-[112rem] px-5 pb-24 sm:px-8 lg:pb-32">
      <div className="grid gap-8 border-t border-line pt-14 lg:grid-cols-2">
        <h2 className="max-w-[9em] text-[clamp(2.4rem,4.6vw,4.1rem)]">Based in Mangalore, Karnataka</h2>
        <div className="max-w-[36rem] lg:justify-self-end">
          <p className="text-lg leading-relaxed text-body">
            Located in the beautiful coastal city of Mangalore, Karnataka, India, we serve clients globally while maintaining our roots in this vibrant tech hub.
          </p>
          <a href="https://en.wikipedia.org/wiki/Mangalore" className="mt-7 inline-flex items-center gap-3 border-b border-ink pb-1 font-medium hover:border-sky hover:text-sky">
            <Icon name="pin" />
            Mangalore, Karnataka, India
          </a>
        </div>
      </div>
    </section>
  );
}
