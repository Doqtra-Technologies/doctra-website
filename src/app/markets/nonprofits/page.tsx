import { MarketPage } from "@/components/MarketPage";

const solutions = [
  {
    title: "Donor Management Systems",
    description: "Streamline donor relationships with comprehensive CRM solutions that track contributions, engagement, and communication history.",
    features: ["Donor profiles and history", "Automated thank you messages", "Campaign tracking", "Reporting and analytics"]
  },
  {
    title: "Volunteer Coordination",
    description: "Efficiently manage volunteer programs with scheduling, communication, and impact tracking tools.",
    features: ["Volunteer scheduling", "Skill matching", "Event coordination", "Impact measurement"]
  },
  {
    title: "Grant Management",
    description: "Simplify the grant application and reporting process with automated workflows and compliance tracking.",
    features: ["Application tracking", "Deadline management", "Compliance monitoring", "Progress reporting"]
  },
  {
    title: "Community Engagement",
    description: "Build stronger connections with your community through digital platforms and engagement tools.",
    features: ["Event management", "Newsletter automation", "Social media integration", "Feedback collection"]
  }
];

export default function NonprofitsPage() {
  return (
    <MarketPage
      title="Nonprofits & Charities"
      intro="Empowering mission-driven organizations with technology solutions that amplify their impact, streamline operations, and help them serve their communities more effectively."
      challenge={{
        title: "Challenges Facing Nonprofits Today",
        description: "Nonprofit organizations face unique challenges in today's digital landscape. From managing donor relationships to coordinating volunteers and tracking impact, the need for efficient technology solutions has never been greater.",
      }}
      solutionsIntro="We provide comprehensive technology solutions designed specifically for nonprofit organizations, helping them operate more efficiently and maximize their impact."
      solutions={solutions}
      cta={{
        title: "Ready to Transform Your Nonprofit?",
        description: "Let's discuss how our technology solutions can help your organization achieve its mission more effectively.",
      }}
    />
  );
}
