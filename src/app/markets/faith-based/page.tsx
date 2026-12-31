import { MarketPage } from "@/components/MarketPage";

const solutions = [
  {
    title: "Member Management Systems",
    description: "Comprehensive member databases that track attendance, involvement, and spiritual journey progress.",
    features: ["Member profiles and history", "Attendance tracking", "Small group management", "Spiritual milestone tracking"]
  },
  {
    title: "Event Planning & Coordination",
    description: "Streamline church events, conferences, and community gatherings with integrated planning tools.",
    features: ["Event registration", "Volunteer coordination", "Resource management", "Communication tools"]
  },
  {
    title: "Online Giving Platforms",
    description: "Secure and user-friendly giving solutions that make it easy for members to support your mission.",
    features: ["Recurring donations", "Campaign tracking", "Tax receipt generation", "Mobile giving options"]
  },
  {
    title: "Community Communication",
    description: "Foster stronger connections within your congregation through integrated communication platforms.",
    features: ["Newsletter automation", "Prayer request sharing", "Announcement systems", "Social media integration"]
  }
];

export default function FaithBasedPage() {
  return (
    <MarketPage
      title="Faith-Based Organizations"
      intro="Supporting religious communities with digital tools that enhance worship, strengthen community bonds, and expand outreach efforts to serve more people effectively."
      challenge={{
        title: "Modern Challenges for Faith Communities",
        description: "Faith-based organizations are adapting to new ways of connecting with their communities while maintaining the personal touch that makes them special. Technology can enhance rather than replace the human connection.",
      }}
      solutionsIntro="We provide technology solutions that respect the unique needs of faith communities while helping them grow, connect, and serve their members more effectively."
      solutions={solutions}
      cta={{
        title: "Ready to Strengthen Your Faith Community?",
        description: "Let's discuss how our technology solutions can help your organization serve your community more effectively.",
      }}
    />
  );
}
