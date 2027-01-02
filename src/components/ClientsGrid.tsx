import dailydineLogo from "../../public/Project/logos/dailydine.png";
import fileTailoredLogo from "../../public/Project/logos/file-tailored.png";
import gourmeticaLogo from "../../public/Project/logos/gourmetica.png";
import shiktraLogo from "../../public/Project/logos/shiktra.png";
import { getDictionary } from "@/i18n";
import type { LangProps } from "@/i18n/config";
import { ClientCard } from "./ClientCard";

export function ClientsGrid({ lang }: LangProps) {
  const { clients: text } = getDictionary(lang);
  const clients = [
    { logo: gourmeticaLogo, title: "Gourmetica", ...text.gourmetica },
    { logo: fileTailoredLogo, title: "File Tailored", ...text.fileTailored },
    { logo: dailydineLogo, title: "DailyDine", ...text.dailyDine },
    { logo: shiktraLogo, title: "Shiktra Technologies", ...text.shiktra },
  ];

  return (
    <section className="mx-auto max-w-[80rem] space-y-24 px-5 py-16 sm:py-24 sm:px-8 lg:space-y-32 lg:py-32">
      {clients.map((client) => (
        <ClientCard key={client.title} {...client} logoLabel={text.logo} featuresTitle={text.features} />
      ))}
    </section>
  );
}
