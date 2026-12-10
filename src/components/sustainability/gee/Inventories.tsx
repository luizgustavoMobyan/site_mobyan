import { Section } from "@/components/Section";
import { DocLinkList } from "../DocLinkList";
import { geePage as p } from "@/lib/sustainability-pages";
import { Photo } from "@/components/about/Photo";

export function Inventories() {
  return (
    <Section id="inventarios" className="bg-paper py-8 md:py-9">
      <div className="grid items-start gap-2 lg:grid-cols-2">
        <div className="mt-8">
          <h2 className="text-3xl font-bold tracking-normal md:text-[2.025rem]">{p.inventories.title}</h2>
          <p className="mt-6 text-ink/80">{p.inventories.text}</p>
          <div className="mt-6">
            <DocLinkList items={p.inventories.items} />
          </div>
        </div>
        <Photo src={p.inventories.image.src} alt={p.inventories.image.alt} className="aspect-[6/5] w-full -bottom-8 md:-bottom-9" />
      </div>
    </Section>
  );
}
