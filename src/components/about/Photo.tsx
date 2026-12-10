import Image from "next/image";

// Mostra a foto; se ainda não houver arquivo, mostra um bloco de cor no lugar.
export function Photo({ src, alt, className = "", sizes = "(min-width: 1024px) 50vw, 100vw", priority = false, position = "" }: {
  src: string | null; alt: string; className?: string; sizes?: string; priority?: boolean;
  position?: string; // ex.: "object-top" (parte da foto que fica visível)
}) {
  const rounded = className.includes("rounded") ? "" : "rounded-2xl";
  const placeholder = src ? "" : "bg-gradient-to-br from-brand to-charcoal";

  return (
    <div className={`relative overflow-hidden ${rounded} ${placeholder} ${className}`}>
      {src && <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${position}`} />}
    </div>
  );
}