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

      <h1 className="text-4xl font-bold mb-6">Edit Post</h1>

      <form action={updatePost.bind(null, post.id)} className="space-y-6">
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
            className="w-full p-3 border rounded-lg"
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
            className="w-full p-3 border rounded-lg"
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
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Save Changes
          </button>
          <Link
            href="/admin/posts"
            className="px-6 py-3 border rounded-lg hover:bg-gray-50"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
