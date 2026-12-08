import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { updatePost } from "../../_actions/update-post";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "admin") {
    redirect("/blog");
  }

  const { id: rawId } = await params;
  const id = Number(rawId);

  if (!Number.isInteger(id) || id <= 0) {
    notFound();
  }

  const post = await prisma.post.findUnique({
    where: { id },
  });

  if (!post) {
    notFound();
  }

  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/posts" className="text-blue-600 hover:underline">
          ← Back to Posts
        </Link>
      </div>

      <div className="eyebrow"><span className="eyebrow-dot" /> Your editorial studio</div>
      <h1 className="section-heading" style={{ margin: "14px 0 27px", fontSize: "clamp(30px,6vw,43px)" }}>Refine your story</h1>

      <form action={updatePost.bind(null, post.id)} className="panel space-y-6">
        <div>
          <label htmlFor="title" className="block mb-2 font-semibold">
            Title
          </label>
          <input
            id="title"
            type="text"
            name="title"
            required
            maxLength={191}
            defaultValue={post.title}
            className="field-input"
            placeholder="Enter post title"
          />
        </div>

        <div>
          <label htmlFor="content" className="block mb-2 font-semibold">
            Content
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows={10}
            defaultValue={post.content}
            className="field-input"
            placeholder="Write your post content..."
          />
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="published"
            id="published"
            value="true"
            defaultChecked={post.published}
            className="w-4 h-4"
          />
          <label htmlFor="published" className="font-semibold">
            Publish immediately
          </label>
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="gradient-button"
          >
            Save Changes
          </button>
          <Link
            href="/admin/posts"
            className="status-pill text-link"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
