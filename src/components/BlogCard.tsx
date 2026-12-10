import Link from "next/link";
import { posts } from "@/lib/site";

export function BlogCard({ post }: { post: (typeof posts)[number] }) {
  const date = new Date(post.date).toLocaleDateString("pt-BR", { day: "numeric", month: "short", year: "numeric" });
  return (
    <article className="rounded-2xl border border-line bg-white p-5">
      <div className="mb-4 h-32 rounded-xl bg-paper" aria-hidden />
      <p className="text-sm text-ink/60">{date}, {post.read} de leitura</p>
      <h3 className="mt-1 text-lg font-bold"><Link href={`/blog#${post.slug}`} className="hover:underline">{post.title}</Link></h3>
      <p className="mt-2 text-ink/70">{post.excerpt}</p>
    </article>
  );
}
