import { BookButton } from './BookButton';
import { ScenePanel } from './ScenePanel';

interface CallToActionProps {
  title: string;
  description: string;
  buttonText: string;
}

export function CallToAction({ title, description, buttonText }: CallToActionProps) {
  return (
    <section className="mx-auto max-w-[112rem] px-5 pb-24 sm:px-8 lg:pb-32">
      <ScenePanel view="reeds" className="flex min-h-[30rem] flex-col items-start justify-center p-8 sm:p-14">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-night/85 via-night/50 to-transparent to-70%" />
        <h2 className="max-w-[11em] text-[clamp(2.4rem,4.6vw,4.1rem)]">{title}</h2>
        <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-white/90">{description}</p>
        <BookButton tone="white" icon className="mt-9">{buttonText}</BookButton>
      </ScenePanel>
    </section>
  );
}
