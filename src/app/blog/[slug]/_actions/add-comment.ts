"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/authz";

const MAX_COMMENT_LENGTH = 5000;

export async function addComment(postId: number, content: string) {
  const session = await requireUser();

  const id = Number(postId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid post");
  }

  const text = typeof content === "string" ? content.trim() : "";
  if (!text) {
    throw new Error("Comment cannot be empty");
  }

  if (text.length > MAX_COMMENT_LENGTH) {
    throw new Error(`Comment must be at most ${MAX_COMMENT_LENGTH} characters`);
  }

  const post = await prisma.post.findUnique({
    where: { id },
    select: { slug: true, published: true },
  });

  if (!post?.published) {
    throw new Error("Post not found");
  }

  const authorId = Number(session.user.id);
  if (!Number.isInteger(authorId) || authorId <= 0) {
    throw new Error("Invalid session");
  }

  const comment = await prisma.comment.create({
    data: {
      content: text,
      postId: id,
      authorId,
    },
  });

  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);

  return { success: true, id: comment.id };
}
