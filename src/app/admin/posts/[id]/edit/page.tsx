import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { updatePost } from "../../_actions/update-post";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (session.user.role !== "admin") redirect("/blog");

  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) notFound();

  return (
    <div>
      <p style={{ marginBottom: "var(--space-lg)", font: "500 var(--text-sm)/1.6 var(--font-display)" }}>
        <Link href="/admin/posts">Back to stories</Link>
      </p>
      <header className="opens" style={{ marginBottom: "var(--space-xl)" }}>
        <h1 style={{ fontSize: "var(--text-section)" }}>Refine your story</h1>
      </header>
      <form action={updatePost.bind(null, post.id)} className="well" style={{ maxWidth: "48rem" }}>
        <div style={{ marginBottom: "var(--space-lg)" }}>
          <label htmlFor="title" className="field-label">Title</label>
          <input id="title" name="title" type="text" required maxLength={191} defaultValue={post.title} className="field" placeholder="Enter post title" />
        </div>
        <div style={{ marginBottom: "var(--space-lg)" }}>
          <label htmlFor="content" className="field-label">Content</label>
          <textarea id="content" name="content" required rows={10} defaultValue={post.content} className="field" placeholder="Write your post content..." />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-xs)", marginBottom: "var(--space-xl)" }}>
          <input type="checkbox" name="published" id="published" value="true" defaultChecked={post.published} style={{ width: 16, height: 16, accentColor: "var(--color-accent)" }} />
          <label htmlFor="published" className="field-label" style={{ marginBottom: 0 }}>Publish immediately</label>
        </div>
        <div style={{ display: "flex", gap: "var(--space-sm)", flexWrap: "wrap" }}>
          <button type="submit" className="btn">Save changes</button>
          <Link href="/admin/posts" className="btn btn--quiet">Cancel</Link>
        </div>
      </form>
    </div>
  );
}

