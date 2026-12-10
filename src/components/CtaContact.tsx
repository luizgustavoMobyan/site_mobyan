import Image from "next/image";
import { ContactForm } from "./ContactForm";

export function CtaContact() {
  return (
    <section id="contato" className="relative overflow-hidden bg-line py-16 md:py-20 compact">
      {/* Decoração de fundo: canto superior esquerdo e inferior direito */}
      <Image
        src="/decoracao/asset_esquerda.svg"
        alt=""
        aria-hidden
        width={230}
        height={305}
        className="pointer-events-none absolute left-0 top-0 hidden w-40 md:block lg:w-56"
      />
      <Image
        src="/decoracao/asset_direita.svg"
        alt=""
        aria-hidden
        width={230}
        height={304}
        className="pointer-events-none absolute bottom-0 right-0 hidden w-40 md:block lg:w-56"
      />

      {/* Conteúdo acima das imagens */}
      <div className="container-page relative z-10 grid items-start gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">
            Sua operação precisa de alcance nacional e eficiência de ponta a ponta?
          </h2>
          <p className="mt-2 text-lg text-ink/80">
            Fale com um executivo pelo WhatsApp e descubra como reduzir custos e ganhar controle.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}