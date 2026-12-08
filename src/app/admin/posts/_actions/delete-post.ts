"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/authz";

export async function deletePost(id: number) {
  await requireAdmin();

  const postId = Number(id);
  if (!Number.isInteger(postId) || postId <= 0) {
    throw new Error("Invalid post id");
  }

  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: { slug: true },
  });

  if (!post) {
    throw new Error("Post not found");
  }

  await prisma.post.delete({
    where: { id: postId },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/posts");
  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);

  return { success: true };
}
