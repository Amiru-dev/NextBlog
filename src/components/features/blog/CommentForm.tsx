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
        className="w-full p-3 border rounded-lg"
        disabled={isPending}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={isPending}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Posting..." : "Post Comment"}
      </button>
    </form>
  );
}
