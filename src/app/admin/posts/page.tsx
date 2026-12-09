import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { DeletePostButton } from "@/components/features/admin/DeletePostButton";

export default async function PostsPage() {
  const session = await auth();

  if (!session?.user) {
    return (
      <div>
        <p>Please log in to access this page.</p>
        <Link href="/login">Go to login</Link>
      </div>
    );
  }

  const posts = await prisma.post.findMany({
    include: { author: { select: { name: true } }, _count: { select: { comments: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "var(--space-md)", marginBottom: "var(--space-lg)" }}>
        <h1 style={{ fontSize: "var(--text-section)" }}>Manage stories</h1>
        <Link href="/admin/posts/new" className="btn">Create new post</Link>
      </div>

      {posts.length === 0 ? (
        <p style={{ color: "var(--color-muted)" }}>No posts yet.</p>
      ) : (
        <div className="admin-list">
          {posts.map((post) => (
            <div key={post.id} className="admin-row">
              <div style={{ minWidth: 0 }}>
                <h3 style={{ fontSize: "var(--text-title)" }}>{post.title}</h3>
                <p style={{ marginTop: "var(--space-2xs)", color: "var(--color-muted)", fontSize: "var(--text-sm)" }}>
                  By {post.author.name || "Anonymous"}, {new Date(post.createdAt).toLocaleDateString()}
                </p>
                <p style={{ marginTop: "var(--space-2xs)", color: "var(--color-muted)", fontSize: "var(--text-sm)" }}>
                  {post.published ? "Published" : "Draft"}, {post._count.comments} comments
                </p>
              </div>
              <div className="admin-actions">
                {post.published ? <Link href={`/blog/${post.slug}`}>View</Link> : <span style={{ color: "var(--color-muted)" }}>Draft</span>}
                <Link href={`/admin/posts/${post.id}/edit`}>Edit</Link>
                <DeletePostButton postId={post.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

