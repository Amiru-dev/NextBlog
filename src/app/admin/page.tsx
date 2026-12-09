import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminDashboard() {
  const session = await auth();

  if (!session?.user) {
    return (
      <div>
        <p>Please log in to access the admin dashboard.</p>
        <Link href="/login">Go to login</Link>
      </div>
    );
  }

  const posts = await prisma.post.findMany({
    include: { _count: { select: { comments: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <header className="opens" style={{ marginBottom: "var(--space-2xl)" }}>
        <h1 style={{ fontSize: "var(--text-section)" }}>A space of your own.</h1>
        <p className="standfirst" style={{ marginTop: "var(--space-md)" }}>
          Welcome back, {session.user.name || session.user.email}. Your corner of the journal, ready when you are.
        </p>
      </header>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "var(--space-md)", marginBottom: "var(--space-lg)" }}>
        <h2 style={{ fontSize: "var(--text-title)" }}>Your stories</h2>
        <Link href="/admin/posts/new" className="btn">Create new post</Link>
      </div>

      {posts.length === 0 ? (
        <p style={{ color: "var(--color-muted)" }}>No posts yet. Create the first story.</p>
      ) : (
        <div className="admin-list">
          {posts.map((post) => (
            <div key={post.id} className="admin-row">
              <div style={{ minWidth: 0 }}>
                <h3 style={{ fontSize: "var(--text-title)" }}>{post.title}</h3>
                <p style={{ marginTop: "var(--space-2xs)", color: "var(--color-muted)", fontSize: "var(--text-sm)" }}>
                  {post.published ? "Published" : "Draft"}, {post._count.comments} comments
                </p>
              </div>
              <div className="admin-actions">
                {post.published ? <Link href={`/blog/${post.slug}`}>View</Link> : <span style={{ color: "var(--color-muted)" }}>Draft</span>}
                <Link href={`/admin/posts/${post.id}/edit`}>Edit</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

