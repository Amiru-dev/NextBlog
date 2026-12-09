import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CommentForm } from "@/components/features/blog/CommentForm";
import { CinemaModeToggle } from "@/components/cinema/CinemaModeToggle";

export const dynamic = "force-dynamic";

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, session] = await Promise.all([
    prisma.post.findUnique({
      where: { slug },
      include: {
        author: { select: { name: true } },
        comments: { include: { author: { select: { name: true } } }, orderBy: { createdAt: "desc" } },
      },
    }),
    auth(),
  ]);

  if (!post || !post.published) notFound();

  return (
    <article className="container" style={{ paddingTop: "var(--space-3xl)", paddingBottom: "var(--space-4xl)" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "var(--space-md)", marginBottom: "var(--space-xl)" }}>
        <p style={{ font: "500 var(--text-sm)/1.6 var(--font-display)" }}><Link href="/blog">Back to the journal</Link></p>
        <CinemaModeToggle />
      </div>
      <header className="opens" data-cinema="title" style={{ maxWidth: "76ch" }}>
        <h1 style={{ fontSize: "var(--text-display-s)" }}>{post.title}</h1>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-md)", alignItems: "center", marginTop: "var(--space-lg)", color: "var(--color-muted)", font: "500 var(--text-sm)/1.6 var(--font-display)" }}>
          <span>By {post.author.name || "Anonymous"}</span>
          <time dateTime={post.createdAt.toISOString()}>{new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(post.createdAt)}</time>
          <span>{post.comments.length} {post.comments.length === 1 ? "response" : "responses"}</span>
        </div>
      </header>
      <div className="prose-content" style={{ marginTop: "var(--space-2xl)" }}>
        {post.content.split(/\n{2,}/).map((paragraph, index) => <p key={index} style={{ whiteSpace: "pre-wrap" }}>{paragraph}</p>)}
      </div>
      <section style={{ marginTop: "var(--space-4xl)", borderTop: "4px solid var(--color-ink)", paddingTop: "var(--space-lg)" }} aria-labelledby="responses-heading">
        <h2 id="responses-heading" style={{ fontSize: "var(--text-section)" }}>Responses</h2>
        <p style={{ marginTop: "var(--space-sm)", color: "var(--color-muted)" }}>{post.comments.length} {post.comments.length === 1 ? "reader has responded" : "readers have responded"}</p>
        {session?.user ? (
          <div style={{ marginTop: "var(--space-xl)", maxWidth: "65ch" }}>
            <h3 style={{ marginBottom: "var(--space-md)" }}>Add your perspective</h3>
            <CommentForm postId={post.id} />
          </div>
        ) : (
          <p style={{ marginTop: "var(--space-lg)" }}><Link href="/login">Sign in to leave a response</Link>.</p>
        )}
        {post.comments.length === 0 ? (
          <p style={{ marginTop: "var(--space-xl)" }}>No responses yet. Start the conversation.</p>
        ) : (
          <div style={{ maxWidth: "65ch", marginTop: "var(--space-xl)" }}>
            {post.comments.map((comment) => (
              <article key={comment.id} className="comment-row">
                <h3 style={{ fontSize: "var(--text-title)" }}>{comment.author.name || "Anonymous"}</h3>
                <time dateTime={comment.createdAt.toISOString()} style={{ display: "block", marginTop: "var(--space-2xs)", color: "var(--color-muted)", font: "500 var(--text-sm)/1.6 var(--font-display)" }}>
                  {new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(comment.createdAt)}
                </time>
                <p style={{ marginTop: "var(--space-sm)", whiteSpace: "pre-wrap", overflowWrap: "break-word" }}>{comment.content}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </article>
  );
}

