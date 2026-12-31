import { MarketPage } from "@/components/MarketPage";

const solutions = [
  {
    title: "Business Process Automation",
    description: "Streamline operations and reduce manual work with intelligent automation solutions tailored to your business needs.",
    features: ["Workflow automation", "Document processing", "Data integration", "Task management"]
  },
  {
    title: "Custom Web Applications",
    description: "Build scalable web applications that grow with your business and provide competitive advantages.",
    features: ["Custom development", "Scalable architecture", "User management", "Performance optimization"]
  },
  {
    title: "Data Analytics & Reporting",
    description: "Transform your data into actionable insights with powerful analytics and reporting tools.",
    features: ["Real-time dashboards", "Custom reports", "Data visualization", "Business intelligence"]
  },
  {
    title: "Integration Solutions",
    description: "Connect your existing systems and tools to create a unified, efficient technology ecosystem.",
    features: ["API development", "System integration", "Data synchronization", "Legacy system modernization"]
  }
];

export default function EnterprisesPage() {
  return (
    <MarketPage
      title="Small to Mid-Sized Enterprises"
      intro="Helping growing businesses scale efficiently with custom technology solutions, process automation, and digital transformation strategies that drive growth and competitive advantage."
      challenge={{
        title: "Growth Challenges for SMEs",
        description: "Small to mid-sized enterprises face unique challenges as they scale. From managing increasing complexity to maintaining efficiency, the right technology solutions can make the difference between growth and stagnation.",
      }}
      solutionsIntro="We provide comprehensive technology solutions designed to help SMEs scale efficiently, improve operations, and gain competitive advantages in their markets."
      solutions={solutions}
      cta={{
        title: "Ready to Scale Your Business?",
        description: "Let's discuss how our technology solutions can help your enterprise grow efficiently and competitively.",
      }}
    />
  );
}
