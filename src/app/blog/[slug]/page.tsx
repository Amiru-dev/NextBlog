// This page uses Server-Side Rendering (SSR)
// Individual posts and comments are fetched dynamically on each request.

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CommentForm } from "@/components/features/blog/CommentForm";

export const dynamic = "force-dynamic";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, session] = await Promise.all([
    prisma.post.findUnique({
      where: { slug },
      include: {
        author: {
          select: {
            name: true,
          },
        },
        comments: {
          include: {
            author: {
              select: {
                name: true,
              },
            },
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    }),
    auth(),
  ]);

  if (!post || !post.published) {
    notFound();
  }

  return (
    <div style={{ maxWidth: 760, marginInline: "auto" }}>
      <Link href="/blog" className="text-link" style={{ display: "inline-block", marginBottom: 27, color: "#bba9ff", fontSize: 12 }}>← Back to the journal</Link>

      <article>
        <div className="eyebrow"><span className="eyebrow-dot" /> A story from the journal</div>
        <h1 className="hero-title" style={{ marginTop: 20, marginBottom: 22, fontSize: "clamp(37px,7vw,64px)", lineHeight: 1.12, letterSpacing: "-.055em" }}>{post.title}</h1>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 9, alignItems: "center", marginBottom: 38, color: "#aaa9b7", fontSize: 12 }}><span>By {post.author.name || "Anonymous"}</span><span aria-hidden="true" style={{ color: "#646373" }}>·</span><time dateTime={post.createdAt.toISOString()}>{new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(post.createdAt)}</time><span aria-hidden="true" style={{ color: "#646373" }}>·</span><span>{post.comments.length} {post.comments.length === 1 ? "response" : "responses"}</span></div>

        <div className="prose-content" style={{ marginBottom: 60 }}>
          {post.content.split(/\n{2,}/).map((paragraph, i) => <p key={i} style={{ whiteSpace: "pre-wrap" }}>{paragraph}</p>)}
        </div>

        <section style={{ borderTop: "1px solid var(--line)", paddingTop: 30 }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}><span className="eyebrow-dot" /> The conversation</div>
          <h2 className="section-heading" style={{ margin: "0 0 23px" }}>Responses <span style={{ color: "#9291a1", fontSize: 15, fontWeight: 450 }}>({post.comments.length})</span></h2>
          {session?.user ? (
            <div className="mb-8">
              <h3 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600 }}>Add your perspective</h3>
              <CommentForm postId={post.id} />
            </div>
          ) : (
            <p style={{ marginBottom: 24, color: "#aaa9b7", fontSize: 13 }}>
              <Link href="/login" className="text-link" style={{ color: "#bba9ff" }}>
                Log in
              </Link>{" "}
              to leave a comment.
            </p>
          )}

          {post.comments.length === 0 ? (
            <p style={{ color: "#9695a5", fontSize: 13 }}>No responses yet. Start the conversation.</p>
          ) : (
            <div className="space-y-4">
              {post.comments.map((comment) => (
                <div key={comment.id} className="panel" style={{ padding: 19 }}>
                  <div style={{ marginBottom: 5, fontSize: 13, fontWeight: 600 }}>
                    {comment.author.name || "Anonymous"}
                  </div>
                  <time dateTime={comment.createdAt.toISOString()} style={{ color: "#818090", fontSize: 11 }}>{new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(comment.createdAt)}</time>
                  <p style={{ margin: "11px 0 0", color: "#c5c4cf", fontSize: 13, lineHeight: 1.8, overflowWrap: "anywhere", whiteSpace: "pre-wrap" }}>{comment.content}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </article>
    </div>
  );
}
