import Link from "next/link";

interface PostCardProps {
  id: number;
  title: string;
  content: string;
  slug: string;
  authorName: string | null;
  commentCount: number;
}

export function PostCard({
  id,
  title,
  content,
  slug,
  authorName,
  commentCount,
}: PostCardProps) {
  return (
    <article className="post-card">
      <span className="eyebrow" style={{ marginBottom: 17, fontSize: 10 }}><span className="eyebrow-dot" style={{ width: 5, height: 5 }} /> FEATURED STORY</span>
      <h2 style={{ margin: "0 0 11px", fontFamily: "Manrope,sans-serif", fontSize: 21, lineHeight: 1.45 }}>
        <Link href={`/blog/${slug}`} className="text-link">
          {title}
        </Link>
      </h2>
      <p style={{ margin: "0 0 18px", color: "#a09faf", fontSize: 13, lineHeight: 1.8 }} className="line-clamp-3">{content}</p>
      <div style={{ marginTop: "auto", paddingTop: 12, borderTop: "1px solid var(--line)", color: "#a09faf", fontSize: 11 }}>
        <span>By {authorName || "Anonymous"}</span>
        <span className="mx-2" aria-hidden="true">·</span>
        <span>{commentCount} comments</span>
      </div>
    </article>
  );
}
