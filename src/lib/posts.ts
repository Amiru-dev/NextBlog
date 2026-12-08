import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

/**
 * Build a slug that is unique across posts. Non-Latin titles become
 * "post", "post-2", etc. instead of an empty slug.
 */
export async function uniquePostSlug(
  title: string,
  excludePostId?: number
): Promise<string> {
  const base = slugify(title);
  let slug = base;
  let suffix = 2;

  while (true) {
    const existing = await prisma.post.findUnique({
      where: { slug },
      select: { id: true },
    });

    if (!existing || existing.id === excludePostId) {
      return slug;
    }

    slug = `${base}-${suffix++}`;
  }
}
