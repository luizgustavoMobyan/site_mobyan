// Ícone em SVG que assume a cor do texto (use text-ink, text-brand, etc.).
// Como usa o arquivo só como "máscara", a cor interna do SVG não importa.
export function Icon({ src, className = "" }: { src: string; className?: string }) {
  const mask = `url(${src})`;
  return (
    <span
      aria-hidden
      className={`inline-block bg-current ${className}`}
      style={{
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}
