
import Link from "next/link";
import { site, solutions } from "@/lib/site";
import Image from "next/image";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";

const col = "mb-3 font-display text-base font-semibold text-white";
const link = "block py-1 hover:text-white";
const bcorpHref = "https://www.bcorporation.net/en-us/";
const bcorpExternal = bcorpHref.startsWith("http");

export function Footer() {
  return (
    <footer className="bg-ink py-10 text-sm text-white/70">
      <div className="container-page grid gap-8 md:grid-cols-[2.3fr_1.1fr_1.3fr_1.4fr_1.2fr]">
        <div>
          <div className="grid grid-cols-[minmax(0,1fr)_100px] gap-x-5 items-start">
            <div className="mt-3 max-w-md">
              <Image
                src="/mobyan_logo_branco.svg"
                alt={site.name}
                width={110}
                height={28}
                className="h-7"
              />

              <p className="mt-2 max-w-md">
                Soluções inteligentes, escaláveis e centradas no ser humano para
                dispositivos de pagamento. Oferecendo excelência técnica em todo
                o Brasil com cobertura nacional.
              </p>

              <div className="mt-3 flex gap-4">
                <a href={site.social.linkedin} className="hover:text-white"> LinkedIn </a>
                <a href={site.social.youtube} className="hover:text-white"> YouTube </a>
              </div>
            </div>

            <div className="mt-3 translate-x-0">
              <Link
                href={bcorpHref}
                target={bcorpExternal ? "_blank" : undefined}
                rel={bcorpExternal ? "noopener noreferrer" : undefined}
                aria-label="Empresa B Certificada"
                className="block transition-opacity hover:opacity-80"
              >
                <Image
                  src="/Empresa-B-Certificada-Logo-White-RGB.svg"
                  alt="Empresa B Certificada"
                  width={112}
                  height={112}
                  className="h-32 w-auto border-4 border-neutral-200 border-x-neutral-500 rounded-lg"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-2">
          <h2 className={col}> Empresa </h2>
          <Link className={link} href="/quem-somos"> Quem somos </Link>
          <Link className={link} href="https://vagasmobyan.gupy.io/" target="_blank" rel="noopener noreferrer"> Trabalhe conosco </Link>
          <Link className={link} href="/parcerias"> Parcerias </Link>
          <Link className={link} href="/programa-de-indicacao"> Programa de Indicação </Link>
          <Link className={link} href="/contato"> Contato </Link>
        </div>

        <div className="mt-2">
          <Link href="/solucoes"> <h2 className={col}>Soluções</h2> </Link>
          {solutions.map((s) => (<Link key={s.slug} className={link} href={`/solucoes/${s.slug}`}> {s.title} </Link> ))}
        </div>

        <div className="mt-2">
          <Link href="/sustentabilidade"> <h2 className={col}>Sustentabilidade</h2> </Link>
          <Link className={link} href="/sustentabilidade/relatorios-e-politicas"> Relatórios e Políticas </Link>
          <Link className={link} href="/sustentabilidade/gestao-gee"> Gestão de emissões (GEE) </Link>
          <Link className={link} href="/sustentabilidade/responsabilidade-social"> Responsabilidade Social </Link>
        </div>

        <div className="mt-2">
          <h2 className={col}>Institucional</h2>
          <a className={link} href="/politica-de-privacidade"> Política de Privacidade </a>
          <a className={link} href="/Código de Conduta MobyanV6 - Atualizado 10.2026.pdf" target="_blank" rel="noopener noreferrer"> Código de conduta </a>
          <a className={link} href="https://www.helloethics.com/mobyan/pt/main.html" target="_blank" rel="noopener noreferrer"> Canal de denúncias </a>
          <CookieSettingsButton className="block py-1 text-left hover:text-white" />
          <a className={link} href="/Relatorio Salarial.pdf" target="_blank" rel="noopener noreferrer"> Relatório de Transparência salarial </a>
        </div>
      </div>

      <div className="container-page text-center mt-10 border-t border-white/15 pt-5">
      © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
      </div>

    </footer>
  );
}
