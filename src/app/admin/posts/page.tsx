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
        <Link href="/login" className="text-blue-600">
          Go to Login
        </Link>
      </div>
    );
  }

  const posts = await prisma.post.findMany({
    include: {
      author: {
        select: {
          name: true,
        },
      },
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
      <div className="flex justify-between items-center mb-6">
        <div className="eyebrow"><span className="eyebrow-dot" /> Your editorial studio</div>
        <h1 className="section-heading" style={{ margin: "13px 0 26px", fontSize: "clamp(30px,6vw,42px)" }}>Manage stories</h1>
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
            <div key={post.id} className="panel">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{post.title}</h3>
                  <p style={{ margin: "7px 0 12px", color: "#a09faf", fontSize: 12 }}>
                    By {post.author.name || "Anonymous"} •{" "}
                    {new Date(post.createdAt).toLocaleDateString()}
                  </p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="status-pill" style={{ color: post.published ? "#8fe0bd" : "#e5c88d" }}>
                      {post.published ? "Published" : "Draft"}
                    </span>
                    <span>{post._count.comments} comments</span>
                  </div>
                </div>
                <div className="ml-4 flex items-center gap-3 text-sm">
                  {post.published ? (
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-link" style={{ color: "#bba9ff" }}
                    >
                      View
                    </Link>
                  ) : (
                    <span style={{ color: "#a09faf" }}>Draft</span>
                  )}
                  <Link
                    href={`/admin/posts/${post.id}/edit`}
                    className="text-link" style={{ color: "#bba9ff" }}
                  >
                    Edit
                  </Link>
                  <DeletePostButton postId={post.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
