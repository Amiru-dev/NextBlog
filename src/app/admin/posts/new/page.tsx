import Link from "next/link";
import { createPost } from "../_actions/create-post";

export default function NewPostPage() {
  return (
    <div>
      <p style={{ marginBottom: "var(--space-lg)", font: "500 var(--text-sm)/1.6 var(--font-display)" }}>
        <Link href="/admin/posts">Back to stories</Link>
      </p>
      <header className="opens" style={{ marginBottom: "var(--space-xl)" }}>
        <h1 style={{ fontSize: "var(--text-section)" }}>Create a new story</h1>
      </header>
      <form action={createPost} className="well" style={{ maxWidth: "48rem" }}>
        <div style={{ marginBottom: "var(--space-lg)" }}>
          <label htmlFor="title" className="field-label">Title</label>
          <input id="title" name="title" type="text" required maxLength={191} className="field" placeholder="Enter post title" />
        </div>
        <div style={{ marginBottom: "var(--space-lg)" }}>
          <label htmlFor="content" className="field-label">Content</label>
          <textarea id="content" name="content" required rows={10} className="field" placeholder="Write your post content..." />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-xs)", marginBottom: "var(--space-xl)" }}>
          <input type="checkbox" name="published" id="published" value="true" style={{ width: 16, height: 16, accentColor: "var(--color-accent)" }} />
          <label htmlFor="published" className="field-label" style={{ marginBottom: 0 }}>Publish immediately</label>
        </div>
        <div style={{ display: "flex", gap: "var(--space-sm)", flexWrap: "wrap" }}>
          <button type="submit" className="btn">Create post</button>
          <Link href="/admin/posts" className="btn btn--quiet">Cancel</Link>
        </div>
      </form>
    </div>
  );
}

