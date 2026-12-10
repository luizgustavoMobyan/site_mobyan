import Image from "next/image";

type Props = {
  title: string; // use **trecho** para destacar com a cor da marca
  paragraphs: string[];
  image: { src: string | null; alt: string };
  children?: React.ReactNode; // botões abaixo do texto
};

// Banner com imagem de fundo, usado no topo das páginas internas de Sustentabilidade
export function Banner({ title, paragraphs, image, children }: Props) {
  const heading = title.split("**").map((part, i) =>
    i % 2 ? <span key={i} className="text-brand">{part}</span> : part
  );

  return (
    <section className="relative overflow-hidden bg-charcoal text-white">
      {image.src && (
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover object-right" />
      )}
      {/* <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/75 to-charcoal/40 lg:from-charcoal lg:via-charcoal/70 lg:to-transparent" /> */}

      <div className="container-page relative z-10 flex min-h-[26rem] items-center py-10 md:min-h-[32rem]">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-normal md:text-6xl" style={{ lineHeight: '1.3' }}>
            {heading}
          </h1>
          <div className="mt-6 max-w-xl space-y-4 text-base text-white/90">
            {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
