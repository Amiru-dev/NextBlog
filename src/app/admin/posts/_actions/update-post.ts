"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/authz";

export async function updatePost(id: number, formData: FormData) {
  await requireAdmin();

  const postId = Number(id);
  if (!Number.isInteger(postId) || postId <= 0) {
    throw new Error("Invalid post id");
  }

  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const published = formData.get("published") === "true";

  if (!title) {
    throw new Error("Title is required");
  }

  if (!content) {
    throw new Error("Content is required");
  }

  const existing = await prisma.post.findUnique({
    where: { id: postId },
    select: { slug: true },
  });

  if (!existing) {
    throw new Error("Post not found");
  }

  await prisma.post.update({
    where: { id: postId },
    data: {
      title,
      content,
      published,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/posts");
  revalidatePath("/blog");
  revalidatePath(`/blog/${existing.slug}`);

  redirect("/admin/posts");
}
