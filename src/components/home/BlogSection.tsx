import Link from "next/link";
import { Section } from "@/components/Section";
import { BlogCard } from "@/components/BlogCard";
import { posts } from "@/lib/site";

export function BlogSection() {
  return (
    <Section title="Insights para a sua operação" intro="Tendências e boas práticas sobre logística, manutenção e ESG.">
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((p) => <BlogCard key={p.slug} post={p} />)}
      </div>
      <Link href="/blog" className="btn btn-outline mt-8">Ver todos os artigos</Link>
    </Section>
  );
}