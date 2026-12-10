import Image from "next/image";
import { clients } from "@/lib/site";

export function ClientLogos() {
  const loop = [...clients, ...clients, ...clients, ...clients];

  return (
    <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto">
      <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {loop.map((c, i) => (
          <li
            key={`${c.name}-${i}`}
            aria-hidden={i >= clients.length}
            className="mr-6 flex h-20 w-44 shrink-0 items-center justify-center"
          >
            <Image src={c.logo} alt={c.name} width={180} height={64} className="max-h-20 w-auto object-contain" />
          </li>
        ))}
      </ul>
    </div>
  );
}