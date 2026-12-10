import type { Metadata } from "next";
import { ReportsBanner } from "@/components/sustainability/reports/ReportsBanner";
import { Policies } from "@/components/sustainability/reports/Policies";
import { reportsPage } from "@/lib/sustainability-pages";

export const metadata: Metadata = {
  title: reportsPage.meta.title,
  description: reportsPage.meta.description,
};

export default function RelatoriosEPoliticas() {
  return (
    <>
      <ReportsBanner />
      <Policies />
    </>
  );
}
