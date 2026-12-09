import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    take: 3,
    orderBy: { createdAt: "desc" },
    include: { author: { select: { name: true } }, _count: { select: { comments: true } } },
  });

  return (
    <>
      <header className="glass-header">
        <nav id="site-navigation" className="page-shell site-nav" aria-label="Main navigation">
          <Link href="/" className="brand-mark" aria-label="NextBlog home"><span className="brand-icon" aria-hidden="true">✳</span><span>NextBlog<span className="gradient-text">.</span></span></Link>
          <div className="nav-links"><Link href="/blog">Journal</Link><Link href="/login">Sign in</Link><Link href="/register" className="nav-cta">Join the community <span aria-hidden="true">↗</span></Link></div>
        </nav>
      </header>
      <main id="main-content">
        <section className="page-shell" style={{ paddingTop: "clamp(92px, 14vw, 158px)", paddingBottom: 104 }}>
          <div className="eyebrow"><span className="eyebrow-dot" /> Independent minds, thoughtful writing</div>
          <h1 className="hero-title">Ideas worth<br />staying up <span className="gradient-text">for.</span></h1>
          <p className="hero-description">A quieter corner of the internet for curious minds. Honest perspectives, unexpected ideas, and stories with something to say.</p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 21, marginTop: 31 }}><Link href="/blog" className="gradient-button">Explore the journal <span aria-hidden="true">→</span></Link><span style={{ color: "#858595", fontSize: 12 }}>Independent writing, at your own pace.</span></div>
          <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 68, color: "#777687", fontSize: 11, letterSpacing: 1.2, textTransform: "uppercase" }}><span style={{ width: 30, height: 1, background: "linear-gradient(90deg,#a78bfa,#6ee7d2)" }} /> A little space to think differently</div>
        </section>

        <section className="page-shell" style={{ paddingBottom: 110 }}>
          <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 18, marginBottom: 23 }}><div><div className="eyebrow" style={{ marginBottom: 10 }}><span className="eyebrow-dot" /> Fresh from the journal</div><h2 className="section-heading" style={{ margin: 0 }}>The latest thoughts</h2></div><Link href="/blog" className="text-link" style={{ flexShrink: 0, color: "#b9a6ff", fontSize: 13 }}>All stories <span aria-hidden="true">→</span></Link></div>
          {posts.length === 0 ? <div className="panel"><p style={{ margin: 0, color: "#aaa9b7", lineHeight: 1.8 }}>The journal is finding its voice. Come back soon for the first stories.</p></div> : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,290px),1fr))", gap: 15 }}>{posts.map((post, i) => <article key={post.id} className="post-card"><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 24 }}><span className="eyebrow" style={{ fontSize: 9, letterSpacing: 1.15 }}><span className="eyebrow-dot" style={{ width: 5, height: 5 }} /> Story No. {String(i + 1).padStart(2, "0")}</span><span style={{ color: "#858595", fontSize: 11 }}>{new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(post.createdAt)}</span></div><h3 style={{ margin: "0 0 11px", fontFamily: "Manrope,sans-serif", fontSize: 19, fontWeight: 650, letterSpacing: "-.5px", lineHeight: 1.45 }}><Link className="text-link" href={`/blog/${post.slug}`}>{post.title}</Link></h3><p style={{ display: "-webkit-box", overflow: "hidden", WebkitBoxOrient: "vertical", WebkitLineClamp: 2, margin: "0 0 20px", color: "#a09faf", fontSize: 13, lineHeight: 1.8 }}>{post.content}</p><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginTop: "auto", paddingTop: 12, borderTop: "1px solid var(--line)", color: "#a09faf", fontSize: 11 }}><span>{post.author.name || "Anonymous"}</span><span>{post._count.comments} {post._count.comments === 1 ? "response" : "responses"}</span></div></article>)}</div>}
        </section>
      </main>
      <footer className="footer-rule"><div className="page-shell" style={{ display: "flex", minHeight: 76, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, color: "#7e7d8e", fontSize: 11 }}><span>© 2026 NextBlog. Made for the thoughtful ones.</span><Link className="text-link" href="/blog">Take a moment. Read something good. ↗</Link></div></footer>
    </>
  );
}