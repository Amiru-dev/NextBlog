import Link from "next/link";

interface PostCardProps {
  id: number;
  title: string;
  content: string;
  slug: string;
  authorName: string | null;
  commentCount: number;
}

export function PostCard({ title, content, slug, authorName, commentCount }: PostCardProps) {
  return (
    <article className="post-row">
      <div className="post-row-main">
        <h2 style={{ fontSize: "var(--text-title)" }}>
          <Link href={`/blog/${slug}`} style={{ textDecorationColor: "transparent" }}>{title}</Link>
        </h2>
        <p style={{ marginTop: "var(--space-sm)" }}>{content.slice(0, 220)}</p>
      </div>
      <div className="post-row-side">
        <span style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)" }}>
          {authorName || "Anonymous"}, {commentCount} {commentCount === 1 ? "response" : "responses"}
        </span>
      </div>
    </article>
  );
}
