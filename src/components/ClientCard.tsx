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
        <div className="flex h-44 w-full max-w-80 items-center justify-center rounded-[1.25rem] bg-cream p-8 shadow-float">
          <Image src={logo} alt={`${title} ${logoLabel}`} className="max-h-full w-auto max-w-full object-contain" />
        </div>
      </ScenePanel>
      <div className="self-center">
        <h2 className="text-title">{title}</h2>
        <p className="mt-3 font-medium text-fern">{category}</p>
        <p className="mt-5 max-w-[40rem] text-lead text-body">{text}</p>
        <h3 className="mb-3 mt-8">{featuresTitle}</h3>
        <FeatureList items={features} />
      </div>
    </article>
  );
}
