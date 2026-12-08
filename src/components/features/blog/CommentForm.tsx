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
        setError(
          err instanceof Error ? err.message : "Could not post your comment."
        );
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
        required
        maxLength={5000}
        rows={4}
        placeholder="Share your thoughts..."
        aria-label="Write your comment"
        className="field-input"
        disabled={isPending}
      />
      {error && <p role="alert" className="text-sm" style={{ color: "#fca5a5" }}>{error}</p>}
      <button
        type="submit"
        disabled={isPending}
        className="gradient-button"
      >
        {isPending ? "Posting..." : "Post Comment"}
      </button>
    </form>
  );
}
