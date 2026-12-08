import Link from "next/link";
import { createPost } from "../_actions/create-post";

export default function NewPostPage() {
  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/posts" className="text-link" style={{ color: "#bba9ff" }}>
          ← Back to stories
        </Link>
      </div>

      <div className="eyebrow"><span className="eyebrow-dot" /> Your editorial studio</div>
      <h1 className="section-heading" style={{ margin: "14px 0 27px", fontSize: "clamp(30px,6vw,43px)" }}>Create a new story</h1>

      <form action={createPost} className="panel space-y-6">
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
            Create Post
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
