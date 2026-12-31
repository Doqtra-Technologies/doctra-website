import dailydineLogo from "../../public/Project/logos/dailydine.png";
import fileTailoredLogo from "../../public/Project/logos/file-tailored.png";
import gourmeticaLogo from "../../public/Project/logos/gourmetica.png";
import { ClientCard } from "./ClientCard";

export function ClientsGrid() {
  const clients = [
    {
      logo: gourmeticaLogo,
      category: "Hospitality Marketing Agency, UK",
      title: "Gourmetica",
      description: "Gourmetica is a growth marketing agency that helps restaurants and hospitality brands build their brand and win more customers. We built the website that presents their services, products and client results.",
      features: [
        "Dedicated pages for each marketing service",
        "Client stories that visitors can search by industry",
        "Client portfolio with links to their websites",
        "Product pages with video",
        "News articles and FAQs",
        "Booking form for discovery calls"
      ]
    },
    {
      logo: fileTailoredLogo,
      category: "Small to Mid-Sized Enterprises",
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
      logo: dailydineLogo,
      category: "Small to Mid-Sized Enterprises",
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
    }
  ];

  return (
    <section className="mx-auto max-w-[112rem] space-y-24 px-5 py-24 sm:px-8 lg:space-y-32 lg:py-32">
      {clients.map((client) => (
        <ClientCard key={client.title} {...client} />
      ))}
    </section>
  );
}
