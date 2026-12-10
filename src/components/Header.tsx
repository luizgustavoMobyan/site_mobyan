"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { nav, site, whatsappLink } from "@/lib/site";
import { usePathname } from "next/navigation";

// Tira o #âncora do endereço para comparar só o caminho
const pathOf = (href: string) => href.split("#")[0] || "/";

// "/" só é ativo na home; os demais valem também para as subpáginas
function isActive(pathname: string, href: string) {
  const p = pathOf(href);
  return p === "/" ? pathname === "/" : pathname === p || pathname.startsWith(p + "/");
}

export function Header() {
const pathname = usePathname();
const [closedMenu, setClosedMenu] = useState<string | null>(null);

// Fecha o submenu depois de um clique (ou da tecla Esc)
function closeSub(href: string) {
  setOpen(false);
  setClosedMenu(href);
  (document.activeElement as HTMLElement | null)?.blur();
}
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-charcoal text-white [&_a:focus-visible]:outline-white [&_button:focus-visible]:outline-white">
      <div className="container-page flex h-16 items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex items-center">
          <Image src="/mobyan_logo_branco.svg" alt={site.name} width={140} height={36} priority className="h-9" />
        </Link>

        <button
          className="rounded-lg border border-white/30 px-3 py-2 text-sm md:hidden"
          aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}
        >
          {open ? "Fechar" : "Menu"}
        </button>

        <nav id="menu" aria-label="Principal"
          className={`${open ? "block" : "hidden"} absolute left-0 right-0 top-16 border-b border-white/10 bg-charcoal p-5 md:static md:block md:border-0 md:p-0`}>
          <ul className="flex text-base flex-col gap-1 md:flex-row md:items-center">
            {nav.map((item) => {
  const exact = pathname === pathOf(item.href);
  const active = isActive(pathname, item.href) || !!item.children?.some((c) => isActive(pathname, c.href));
  const suppressed = closedMenu === item.href;

  return (
    <li
      key={item.href}
      className="group relative"
      onMouseLeave={() => setClosedMenu(null)}
      onKeyDown={(e) => { if (e.key === "Escape") closeSub(item.href); }}
    >
      <Link
        href={item.href}
        onClick={() => closeSub(item.href)}
        aria-current={exact ? "page" : undefined}
        className={`block rounded-lg px-3 py-2 font-semibold tracking-wide hover:bg-white/10 ${active ? "text-brand" : ""}`}
      >
        {item.label}
      </Link>

      {item.children && (
        <ul
          className={`pl-4 text-sm font-medium md:invisible md:absolute md:left-0 md:top-full md:min-w-60 md:rounded-xl md:border md:border-white/10 md:bg-charcoal md:p-2 md:opacity-0 md:shadow-lg md:transition ${
            suppressed
              ? ""
              : "group-focus-within:md:visible group-focus-within:md:opacity-100 group-hover:md:visible group-hover:md:opacity-100"
          }`}
        >
          {item.children.map((c) => {
            const childActive = pathname === pathOf(c.href);
            return (
              <li key={c.href}>
                <Link
                  href={c.href}
                  onClick={() => closeSub(item.href)}
                  aria-current={childActive ? "page" : undefined}
                  className={`block rounded-lg px-3 py-2 font-medium hover:bg-white/10 ${childActive ? "text-brand" : ""}`}>
                            {c.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
            <li className="mt-2 md:hidden">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn gap-2 px-3 py-3 text-sm">
                <Image src="/icone-novo-cliente.svg" alt="" width={20} height={20} className="h-5 w-5" />
                QUERO SER CLIENTE
              </a>
            </li>
          </ul>
        </nav>
         <div className="hidden justify-self-end md:block">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn gap-2 px-3 py-3 text-sm">
            <Image src="/icone-novo-cliente.svg" alt="" width={20} height={20} className="h-5 w-5" />
            QUERO SER CLIENTE
          </a>
         </div>
      </div>
    </header>
  );
}
