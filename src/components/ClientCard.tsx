import Image, { type StaticImageData } from 'next/image';
import { ScenePanel } from './ScenePanel';
import { FeatureList } from './ui';

interface ClientCardProps {
  logo: StaticImageData;
  category: string;
  title: string;
  text: string;
  features: string[];
  logoLabel: string;
  featuresTitle: string;
}

export function ClientCard({ logo, category, title, text, features, logoLabel, featuresTitle }: ClientCardProps) {
  return (
    <article className="grid gap-8 lg:grid-cols-[5fr_6fr] lg:gap-16">
      <ScenePanel className="flex min-h-80 items-center justify-center p-8 lg:min-h-[30rem]">
        <div className="flex h-44 w-full max-w-80 items-center justify-center bg-cream p-8 shadow-2xl shadow-pine/30">
          <Image src={logo} alt={`${title} ${logoLabel}`} className="max-h-full w-auto max-w-full object-contain" />
        </div>
      </ScenePanel>
      <div className="self-center">
        <h2 className="text-[clamp(2.2rem,3.8vw,3.4rem)]">{title}</h2>
        <p className="mt-3 font-medium text-fern">{category}</p>
        <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-body">{text}</p>
        <h3 className="mb-3 mt-8 font-medium">{featuresTitle}</h3>
        <FeatureList items={features} />
      </div>
    </article>
  );
}
