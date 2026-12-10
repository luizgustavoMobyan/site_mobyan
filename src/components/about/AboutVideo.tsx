type Props = {
  src: string | null;        // arquivo em public/, ex.: "/quem-somos/institucional.mp4"
  poster: string | null;     // imagem de capa, ex.: "/quem-somos/capa.webp"
  youtubeId: string | null;  // só o código do vídeo, ex.: "abc123XYZ_0"
  title: string;             // descrição para leitores de tela
  className?: string;
};

export function AboutVideo({ src, poster, youtubeId, title, className = "" }: Props) {
  const box = `relative aspect-video w-full overflow-hidden bg-charcoal ${className}`;

  // Opção 1: vídeo do YouTube
  if (youtubeId) {
    return (
      <div className={box}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
          title={title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  // Opção 2: arquivo próprio
  if (src) {
    return (
      <div className={box}>
        <video
          className="absolute inset-0 h-full w-full object-cover"
          controls
          playsInline
          preload="metadata"
          poster={poster ?? undefined}
          aria-label={title}
        >
          <source src={src} type={src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
          Seu navegador não suporta a reprodução de vídeo.
        </video>
      </div>
    );
  }

  // Enquanto não há vídeo: bloco de cor com ícone de play
  return (
    <div className={`${box} grid place-items-center bg-gradient-to-br from-brand to-charcoal`} aria-hidden>
      <svg viewBox="0 0 64 64" className="h-16 w-16 text-white/90">
        <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M26 20l20 12-20 12z" fill="currentColor" />
      </svg>
    </div>
  );
}