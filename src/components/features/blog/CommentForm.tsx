"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { addComment } from "@/app/blog/[slug]/_actions/add-comment";

export function CommentForm({ postId }: { postId: number }) {
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const text = content.trim();
    if (!text) {
      setError("Write a comment first.");
      return;
    }
    startTransition(async () => {
      try {
        await addComment(postId, text);
        setContent("");
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not post your comment.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="comment-content" className="field-label">Your response</label>
      <textarea
        id="comment-content"
        name="content"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        required
        maxLength={5000}
        rows={4}
        placeholder="Share your thoughts..."
        className="field"
        disabled={isPending}
      />
      {error && <p role="alert" className="field-error" style={{ marginTop: "var(--space-2xs)" }}>{error}</p>}
      <button type="submit" disabled={isPending} className="btn" style={{ marginTop: "var(--space-md)" }}>
        {isPending ? "Posting..." : "Post response"}
      </button>
    </form>
  );
}

