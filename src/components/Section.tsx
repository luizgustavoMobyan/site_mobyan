const tones = {
  white: "text-ink",
  paper: "bg-paper text-ink",
  dark: "bg-charcoal text-white",
  brand: "bg-brand text-ink",
  signal: "bg-signal text-ink",
  line: "bg-line text-ink",
  linetwo: "bg-linetwo text-ink",
};

export function Section({ id, className, title, intro, tone = "white", align = "left", wideTitle = false, wideIntro = false, compact = false, children }: {
  id?: string; className?: string; title?: React.ReactNode; intro?: React.ReactNode; tone?: keyof typeof tones; align?: "left" | "center"; wideTitle?: boolean; wideIntro?: boolean; compact?: boolean; children?: React.ReactNode;
}) {
  const introMaxW = wideIntro ? "max-w-3xl" : "max-w-2xl";
  const center = align === "center";
  const maxW = wideTitle ? "max-w-none" : "max-w-3xl";
  const py = compact ? "py-8 md:py-10" : "py-16 md:py-20";
  const introColor = tone === "dark" ? "text-white/75" : "text-ink/70";
  return (
    <section id={id} className={`${py} ${tones[tone]} ${className || ""}`}>
      <div className={`container-page ${center ? "text-center" : ""}`}>
        {title && <h2 className={`${maxW} text-3xl font-bold md:text-4xl ${center ? "mx-auto" : ""}`}>{title}</h2>}
        {intro && <p className={`mt-4 ${introMaxW} text-base ${introColor} ${center ? "mx-auto" : ""}`}>{intro}</p>}
        {children && <div className={title ? "mt-10" : ""}>{children}</div>}
      </div>
    </section>
  );
}

export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="bg-ink py-16 text-white">
      <div className="container-page">
        <h1 className="max-w-3xl text-4xl font-bold md:text-4xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-white/75">{intro}</p>}
      </div>
    </div>
  );
}
