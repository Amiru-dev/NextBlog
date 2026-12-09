import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";
const formatDate = new Intl.DateTimeFormat("en", { dateStyle: "long" });

export default async function BlogPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    include: { author: { select: { name: true } }, _count: { select: { comments: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="container" style={{ paddingTop: "var(--space-3xl)", paddingBottom: "var(--space-4xl)" }}>
      <header className="opens" data-cinema="title" style={{ marginBottom: "var(--space-2xl)" }}>
        <h1 style={{ fontSize: "var(--text-display-s)" }}>The journal</h1>
        <p className="standfirst" style={{ marginTop: "var(--space-lg)" }}>
          Independent perspectives for curious people. Choose a story and settle in.
        </p>
      </header>
      {posts.length === 0 ? (
        <section className="well" aria-labelledby="empty-journal">
          <h2 id="empty-journal" style={{ fontSize: "var(--text-title)" }}>The first page is still blank.</h2>
          <p style={{ marginTop: "var(--space-sm)" }}>No stories have been published yet. Check back for new writing.</p>
        </section>
      ) : (
        <div style={{ borderTop: "1px solid var(--color-rule)" }}>
          {posts.map((post) => (
            <article key={post.id} className="post-row">
              <div className="post-row-main">
                <h2 style={{ fontSize: "var(--text-title)" }}><Link href={`/blog/${post.slug}`} style={{ textDecorationColor: "transparent" }}>{post.title}</Link></h2>
                <p style={{ marginTop: "var(--space-sm)" }}>{post.content.slice(0, 260)}{post.content.length > 260 ? "…" : ""}</p>
              </div>
              <div className="post-row-side">
                <time dateTime={post.createdAt.toISOString()} style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-sm)", color: "var(--color-ink)" }}>{formatDate.format(post.createdAt)}</time>
                <span style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)" }}>
                  {post.author.name || "Anonymous"}, {post._count.comments} {post._count.comments === 1 ? "response" : "responses"}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

