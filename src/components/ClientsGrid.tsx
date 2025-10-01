import { ClientCard } from "./ClientCard";

export function ClientsGrid() {
  const clients = [
    {
      logo: "/Project/fileTailored.png",
      logoType: "image" as const,
      category: "SMALL TO MID-SIZED ENTERPRISES",
      title: "File Tailored",
      description: "Custom File Formatting – You're in Control! A comprehensive solution for Excel file management and formatting with advanced customization options.",
      features: [
        "Fit your entire Excel sheet onto a single page for compact viewing",
        "Set a threshold for how much content appears per page (e.g., define max rows per page while preventing table cuts)",
        "Fit one structured table per page or specify how many tables you want per page",
        "Scaling options for your files",
        "Specify if the table columns or rows are to be cut or not",
        "Advanced more options coming soon"
      ]
    },
    {
      logo: "/Project/Dailydine.png",
      logoType: "image" as const,
      category: "SMALL TO MID-SIZED ENTERPRISES",
      title: "DailyDine",
      description: "DailyDine is a smart restaurant reservation platform that helps customers skip long waiting times by pre-booking tables and meals while giving restaurants powerful tools to manage rush hours, increase visibility, and optimize operations.",
      features: [
        "Smart reservation system for restaurants",
        "Pre-booking tables and meals",
        "Rush hour management tools",
        "Increased restaurant visibility",
        "Operations optimization",
        "Customer wait time reduction"
      ]
    },
    {
      logo: "S",
      category: "SMALL TO MID-SIZED ENTERPRISES",
      title: "SahayaSetu",
      description: "SahayaSetu is your trusted local service partner, connecting you with skilled professionals for all your daily needs—from home repairs and cleaning to beauty, wellness, and more. With just a few taps, book verified experts at your convenience and enjoy reliable, hassle-free services right at your doorstep.",
      features: [
        "Local service marketplace",
        "Verified professional network",
        "Home repairs and cleaning services",
        "Beauty and wellness services",
        "Easy booking with just a few taps",
        "Hassle-free doorstep services"
      ]
    }
  ];

  return (
    <section className="py-20 bg-doqtra-beige">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {clients.map((client, index) => (
              <ClientCard
                key={index}
                logo={client.logo}
                logoType={client.logoType}
                category={client.category}
                title={client.title}
                description={client.description}
                features={client.features}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
