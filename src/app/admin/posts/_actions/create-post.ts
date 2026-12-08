"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/authz";
import { uniquePostSlug } from "@/lib/posts";

export async function createPost(formData: FormData) {
  const session = await requireAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const published = formData.get("published") === "true";

  if (!title) {
    throw new Error("Title is required");
  }

  if (!content) {
    throw new Error("Content is required");
  }

  const authorId = Number(session.user.id);
  if (!Number.isInteger(authorId) || authorId <= 0) {
    throw new Error("Invalid session");
  }

  const slug = await uniquePostSlug(title);

  await prisma.post.create({
    data: {
      title,
      content,
      slug,
      published,
      authorId,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/posts");
  revalidatePath("/blog");

  redirect("/admin/posts");
}
