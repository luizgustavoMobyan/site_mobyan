import type { Metadata } from "next";
import { GeeBanner } from "@/components/sustainability/gee/GeeBanner";
import { Initiatives } from "@/components/sustainability/gee/Initiatives";
import { Strategy } from "@/components/sustainability/gee/Strategy";
import { Inventories } from "@/components/sustainability/gee/Inventories";
import { geePage } from "@/lib/sustainability-pages";

export const metadata: Metadata = {
  title: geePage.meta.title,
  description: geePage.meta.description,
};

export default function GestaoGee() {
  return (
    <>
      <GeeBanner />
      <Initiatives />
      <Strategy />
      <Inventories />
    </>
  );
}
