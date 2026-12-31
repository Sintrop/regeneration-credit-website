import { TType } from "@/types/t";
import { Header } from "@/components/Header/Header";

interface Props {
  t: TType;
  title: string;
  lead?: string;
}

export function PageHero({ t, title, lead }: Props) {
  return (
    <div className="bg-hero-forest w-full flex flex-col">
      <Header t={t} />

      <section className="container mx-auto px-5 lg:px-20 pt-4 pb-14 lg:pt-10 lg:pb-24">
        <h1 className="text-white font-semibold text-4xl md:text-5xl">
          {title}
        </h1>
        {lead && (
          <p className="mt-4 text-white/80 text-lg max-w-2xl">{lead}</p>
        )}
      </section>
    </div>
  );
}
