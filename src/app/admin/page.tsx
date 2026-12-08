import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminDashboard() {
  const session = await auth();

  if (!session?.user) {
    return (
      <div>
        <p>Please log in to access the admin dashboard.</p>
        <Link href="/login" className="text-blue-600">
          Go to Login
        </Link>
      </div>
    );
  }

  const posts = await prisma.post.findMany({
    include: {
      _count: {
        select: {
          comments: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div>
      <div className="eyebrow"><span className="eyebrow-dot" /> Your editorial studio</div>
      <h1 className="section-heading" style={{ margin: "13px 0 25px", fontSize: "clamp(30px,6vw,42px)" }}>A space of your own.</h1>

      <div className="panel" style={{ marginBottom: 36 }}>
        <h2 style={{ margin: "0 0 9px", fontFamily: "Manrope,sans-serif", fontSize: 20, letterSpacing: "-.5px" }}>Welcome, {session.user.name || session.user.email}.</h2>
        <p style={{ margin: 0, color: "#a09faf", fontSize: 13 }}>Your corner of the journal, ready when you are.</p>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="section-heading" style={{ margin: 0 }}>Your stories</h2>
        <Link
          href="/admin/posts/new"
          className="gradient-button"
        >
          Create New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-gray-600">No posts yet.</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="panel" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 14, padding: 19 }}>
              <div>
                <h3 className="font-semibold">{post.title}</h3>
                <p style={{ margin: "7px 0 0", color: "#a09faf", fontSize: 12 }}>
                  {post.published ? "Published" : "Draft"} • {post._count.comments} comments
                </p>
              </div>
              <div className="flex items-center gap-3 text-sm">
                {post.published ? (
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-link" style={{ color: "#bba9ff" }}
                  >
                    View
                  </Link>
                ) : (
                  <span className="status-pill" style={{ color: "#d0b989" }}>Draft</span>
                )}
                <Link
                  href={`/admin/posts/${post.id}/edit`}
                  className="text-link" style={{ color: "#bba9ff" }}
                >
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
