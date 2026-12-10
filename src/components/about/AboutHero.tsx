import { aboutHero, aboutStats } from "../../lib/about";
import { CountUp } from "@/components/CountUp";
import { AboutVideo } from "./AboutVideo";

export function AboutHero() {
  return (
    <section className="bg-paper py-10 md:py-5">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl text-brand tracking-normal">{aboutHero.title}</h1>
            <div className="mt-6 space-y-4 text-sm tracking-normal max-w-[85%]">
              {aboutHero.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
          <AboutVideo {...aboutHero.video}/>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-5">
          {aboutStats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse items-center text-center">
              <dt className="mt-1 text-sm w-full">{s.label}</dt>
              <dd className="font-display text-4xl font-bold text-brand"><CountUp value={s.value} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
