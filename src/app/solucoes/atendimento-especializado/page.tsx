import type { Metadata } from "next";
import { SolutionDetail } from "@/components/solution-detail/SolutionDetail";
import { solutionDetails } from "@/lib/solution-details";

const data = solutionDetails["atendimento-especializado"];

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
};

export default function Page() {
  return <SolutionDetail data={data} />;
}
