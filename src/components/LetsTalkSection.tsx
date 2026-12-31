import { BookButton } from './BookButton';
import { SectionHeading } from './ui';

const steps = [
  {
    title: 'Schedule Your Free Discovery Call',
    description:
      "This is where our partnership begins. Book a complimentary call with us to discuss your vision, goals, and the challenges you're facing. We want to understand your business inside and out.",
  },
  {
    title: 'Receive a Custom Strategy & Proposal',
    description:
      'Based on our call, our expert team will develop a tailored strategy and a transparent, detailed proposal. This plan will outline the project scope, deliverables, timeline, and a clear path to success.',
  },
  {
    title: 'We Build & Deliver Your Solution',
    description:
      'Once you approve the plan, our developers and designers get to work. We build your project with precision, provide regular updates, and deliver a final product that drives growth and achieves your goals.',
  },
];

export default function LetsTalkSection() {
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-[112rem] px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading title="Let's Talk" description="Ready to transform your digital presence? Here's how we get started." />
        <ol className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-0">
          {steps.map((step, index) => (
            <li key={step.title} className="lg:pr-12">
              <div className="flex items-center lg:-mr-12">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sky text-lg font-medium text-white">{index + 1}</span>
                <span aria-hidden="true" className={`h-px flex-1 bg-sky/35 ${index === steps.length - 1 ? 'lg:hidden' : ''}`} />
              </div>
              <h3 className="mt-7 max-w-[17em] text-2xl font-medium leading-tight tracking-tight">{step.title}</h3>
              <p className="mt-4 max-w-[32rem] leading-relaxed text-body">{step.description}</p>
            </li>
          ))}
        </ol>
        <BookButton icon className="mt-14">Book a Free Call Now</BookButton>
      </div>
    </section>
  );
}
