import { BookButton } from './BookButton';
import { ScenePanel } from './ScenePanel';

interface CallToActionProps {
  title: string;
  text: string;
  button: string;
}

export function CallToAction({ title, text, button }: CallToActionProps) {
  return (
    <section className="mx-auto max-w-[112rem] px-5 pb-16 sm:pb-24 sm:px-8 lg:pb-32">
      <ScenePanel view="reeds" shade={false} className="flex min-h-[26rem] flex-col items-start justify-center p-6 sm:min-h-[30rem] sm:p-14">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-blush via-blush/85 to-transparent to-75% max-sm:to-blush/50 max-sm:to-100%" />
        <h2 className="max-w-[11em] text-title">{title}</h2>
        <p className="mt-5 max-w-[30rem] text-lead text-body">{text}</p>
        <BookButton icon className="mt-9">{button}</BookButton>
      </ScenePanel>
    </section>
  );
}
