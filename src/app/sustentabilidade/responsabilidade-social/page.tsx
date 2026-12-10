import type { Metadata } from "next";
import { SocialBanner } from "@/components/sustainability/social/SocialBanner";
import { SocialInitiatives } from "@/components/sustainability/social/SocialInitiatives";
import { Program } from "@/components/sustainability/social/Program";
import { socialPage } from "@/lib/sustainability-pages";

export const metadata: Metadata = {
  title: socialPage.meta.title,
  description: socialPage.meta.description,
};

export default function ResponsabilidadeSocial() {
  return (
    <>
      <SocialBanner />
      <SocialInitiatives />
      <Program />
    </>
  );
}
