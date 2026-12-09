import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { HeroStage3D } from "@/components/cinema/HeroStage3D";

export const dynamic = "force-dynamic";

const formatDate = new Intl.DateTimeFormat("en", { dateStyle: "medium" });

export default async function Home() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    take: 3,
    orderBy: { createdAt: "desc" },
    include: { author: { select: { name: true } }, _count: { select: { comments: true } } },
  });

  return (
    <>
      <section className="container" style={{ paddingTop: "var(--space-3xl)", paddingBottom: "var(--space-4xl)" }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,5fr) minmax(0,7fr)", gap: "var(--space-3xl)", alignItems: "center" }}>
          <div>
            <h1 data-cinema="title" style={{ fontSize: "var(--text-display-s)", lineHeight: 1.02 }}>Ideas worth staying up for.</h1>
            <p data-cinema="title" className="standfirst" style={{ marginTop: "var(--space-lg)" }}>
              Independent writing for curious minds. Honest perspectives, unexpected ideas, and stories with something to say.
            </p>
            <div data-cinema="title" style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-sm)", marginTop: "var(--space-xl)" }}>
              <Link href="/blog" className="btn">Read the journal</Link>
              <Link href="/register" className="btn btn--quiet">Join the community</Link>
            </div>
          </div>
          <div className="hero-visual" data-cinema="title">
            <HeroStage3D />
          </div>
        </div>
      </section>

      <section style={{ background: "var(--color-paper-2)", borderTop: "1px solid var(--color-rule-2)" }}>
        <div className="container" style={{ paddingTop: "var(--space-3xl)", paddingBottom: "var(--space-3xl)" }}>
          <div className="opens" data-cinema="reveal">
            <h2>Fresh from the journal</h2>
            <p className="standfirst" style={{ marginTop: "var(--space-md)", color: "var(--color-ink-2)" }}>
              Recent writing from NextBlog contributors.
            </p>
          </div>
          {posts.length === 0 ? (
            <p style={{ marginTop: "var(--space-xl)", color: "var(--color-muted)" }}>The journal is finding its voice. Come back soon for the first stories.</p>
          ) : (
            <div style={{ marginTop: "var(--space-xl)", borderTop: "1px solid var(--color-rule)" }}>
              {posts.map((post) => (
                <article key={post.id} className="post-row">
                  <div className="post-row-main">
                    <h3><Link href={`/blog/${post.slug}`} style={{ textDecorationColor: "transparent" }}>{post.title}</Link></h3>
                    <p style={{ marginTop: "var(--space-sm)" }}>
                      {post.content.slice(0, 190)}{post.content.length > 190 ? "…" : ""}
                    </p>
                  </div>
                  <div className="post-row-side">
                    <time dateTime={post.createdAt.toISOString()} style={{ color: "var(--color-ink)" }}>{formatDate.format(post.createdAt)}</time>
                    <span style={{ color: "var(--color-muted)" }}>
                      {post.author.name || "Anonymous"}, {post._count.comments} {post._count.comments === 1 ? "response" : "responses"}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
          <p style={{ marginTop: "var(--space-xl)" }}><Link href="/blog" className="btn btn--quiet">All stories</Link></p>
        </div>
      </section>
    </>
  );
}
