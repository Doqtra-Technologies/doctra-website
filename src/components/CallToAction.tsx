import { BookButton } from './BookButton';
import { ScenePanel } from './ScenePanel';

interface CallToActionProps {
  title: string;
  text: string;
  button: string;
}

export function CallToAction({ title, text, button }: CallToActionProps) {
  return (
    <section className="mx-auto max-w-[112rem] px-5 pb-24 sm:px-8 lg:pb-32">
      <ScenePanel view="reeds" shade={false} className="flex min-h-[30rem] flex-col items-start justify-center p-8 sm:p-14">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-blush via-blush/85 to-transparent to-75%" />
        <h2 className="max-w-[11em] text-[clamp(2.4rem,4.6vw,4.1rem)]">{title}</h2>
        <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-body">{text}</p>
        <BookButton icon className="mt-9">{button}</BookButton>
      </ScenePanel>
    </section>
  );
}
