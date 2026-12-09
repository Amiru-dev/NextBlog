"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deletePost } from "@/app/admin/posts/_actions/delete-post";

export function DeletePostButton({ postId }: { postId: number }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleDelete() {
    if (!window.confirm("Delete this post? This cannot be undone.")) {
      return;
    }
    startTransition(async () => {
      try {
        await deletePost(postId);
        router.refresh();
      } catch (error) {
        window.alert(error instanceof Error ? error.message : "Failed to delete post");
      }
    });
  }

  return (
    <button type="button" onClick={handleDelete} disabled={isPending} className="btn btn--danger" style={{ minHeight: 0, padding: "0 var(--space-sm)", fontSize: "var(--text-sm)" }}>
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}

