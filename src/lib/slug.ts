/**
 * Create a URL-friendly slug. Falls back to "post" for titles that contain
 * only non-Latin characters, so the caller can still make it unique.
 */
export function slugify(input: string): string {
  const slug = input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || "post";
}
