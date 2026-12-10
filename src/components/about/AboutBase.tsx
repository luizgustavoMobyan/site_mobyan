import { Section } from "@/components/Section";
import { aboutBase } from "@/lib/about";

export function AboutBase() {
  return (
    <Section tone="dark" align="center" tracking-tight leading-wide>
      <div className="container-page">
      <div>
        <div>
        <h1 className="text-4xl font-bold md:text-4xl text-[#9CC3D4] tracking-normal">{aboutBase.title}</h1>
        <div className="mt-6 text-base text-white/90 tracking-wide">
        {aboutBase.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>            
        </div>      
      </div>
      </div>
    </Section>
  );
}
