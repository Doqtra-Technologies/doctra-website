import Image, { type StaticImageData } from 'next/image';
import { ScenePanel } from './ScenePanel';
import { FeatureList } from './ui';

interface ClientCardProps {
  logo: StaticImageData;
  category: string;
  title: string;
  description: string;
  features?: string[];
}

export function ClientCard({ logo, category, title, description, features }: ClientCardProps) {
  return (
    <article className="grid gap-8 lg:grid-cols-[5fr_6fr] lg:gap-16">
      <ScenePanel className="flex min-h-80 items-center justify-center p-8 lg:min-h-[30rem]">
        <div className="flex h-44 w-full max-w-80 items-center justify-center bg-white p-8 shadow-2xl shadow-night/40">
          <Image src={logo} alt={`${title} logo`} className="max-h-full w-auto max-w-full object-contain" />
        </div>
      </ScenePanel>
      <div className="self-center">
        <h2 className="text-[clamp(2.2rem,3.8vw,3.4rem)]">{title}</h2>
        <p className="mt-3 font-medium text-sky">{category}</p>
        <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-body">{description}</p>
        {features && features.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-3 font-medium">Key Features</h3>
            <FeatureList items={features} />
          </div>
        )}
      </div>
    </article>
  );
}
