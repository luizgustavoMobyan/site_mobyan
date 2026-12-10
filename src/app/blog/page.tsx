import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/Section";
import { BlogCard } from "@/components/BlogCard";
import { posts } from "@/lib/site";

export const metadata: Metadata = { title: "Blog" };

export default function Blog() {
  return (
    <>
      <PageHeader title="Insights para a sua operação" />
      <Section><div className="grid gap-6 md:grid-cols-3">{posts.map((p) => <BlogCard key={p.slug} post={p} />)}</div></Section>
    </>
  );
}
