import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session?.user) redirect("/login");
  if (session.user.role !== "admin") redirect("/blog");

  return (
    <div>
      <header className="site-header">
        <nav id="site-navigation" className="container site-nav" aria-label="Admin navigation">
          <Link href="/admin" className="brand no-underline" aria-label="NextBlog studio">NextBlog Studio</Link>
          <div className="nav-links">
            <Link href="/admin">Dashboard</Link>
            <Link href="/admin/posts">Posts</Link>
            <Link href="/blog">View journal</Link>
            <form action={async () => { "use server"; await signOut({ redirectTo: "/login" }); }}>
              <button type="submit">Sign out</button>
            </form>
          </div>
        </nav>
      </header>
      <main id="main-content" className="container" style={{ paddingTop: "var(--space-2xl)", paddingBottom: "var(--space-3xl)" }}>{children}</main>
    </div>
  );
}
