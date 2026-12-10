import { Banner } from "../Banner";
import { geePage as p } from "@/lib/sustainability-pages";

export function GeeBanner() {
  const { cta, ...banner } = p.banner;
  return (
    <Banner {...banner}>
      <a href="#inventarios" className="btn mt-8">{cta}</a>
    </Banner>
  );
}
