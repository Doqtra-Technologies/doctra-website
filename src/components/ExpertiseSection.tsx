import { AiArt, AutomateArt, BuildArt, ErpArt } from './ServiceArt';
import { ScenePanel } from './ScenePanel';
import { SectionHeading } from './ui';

function CardText({ title, description, className = '' }: { title: string; description: string; className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-2xl font-medium tracking-tight">{title}</h3>
      <p className="mt-2.5 leading-relaxed text-white/90">{description}</p>
    </div>
  );
}

export function ExpertiseSection() {
  return (
    <section className="mx-auto max-w-[112rem] px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading
        title="We build the systems your business runs on"
        description="We start with your business goals, then deliver the website, software or automation that gets you there."
      />
      <div className="mt-14 grid gap-5 lg:grid-cols-8">
        <ScenePanel className="lg:col-span-3 flex min-h-[31rem] flex-col justify-between p-8 pt-12 text-center">
          <AutomateArt />
          <CardText
            title="Automated Workflows"
            description="Streamline operations and boost efficiency by connecting your apps with n8n."
            className="mx-auto max-w-sm"
          />
        </ScenePanel>
        <ScenePanel style={{ transitionDelay: '100ms' }} className="lg:col-span-5 flex min-h-[31rem] flex-col justify-between p-8 pt-12 text-center">
          <BuildArt />
          <CardText
            title="Custom Web Development"
            description="Professional websites and full stack applications tailored to your needs."
            className="mx-auto max-w-lg"
          />
        </ScenePanel>
        <ScenePanel view="reeds" className="lg:col-span-5 flex min-h-[31rem] flex-col justify-between p-8 pt-12">
          <AiArt />
          <CardText
            title="AI Integration"
            description="Intelligent chatbots, RAG systems and custom AI solutions, connected to the tools you already use."
            className="max-w-lg"
          />
        </ScenePanel>
        <ScenePanel style={{ transitionDelay: '100ms' }} className="lg:col-span-3 flex min-h-[31rem] flex-col justify-between p-8 pt-12 text-center">
          <ErpArt />
          <CardText
            title="ERP Systems"
            description="One system for inventory, orders, finance and people, built around how you work."
            className="mx-auto max-w-sm"
          />
        </ScenePanel>
      </div>
    </section>
  );
}
