import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "admin") {
    redirect("/blog");
  }

  return (
    <div style={{ minHeight: "100vh" }}>
      <header className="glass-header"><nav id="site-navigation" className="page-shell site-nav" aria-label="Admin navigation">
          <Link href="/admin" className="brand-mark"><span className="brand-icon" aria-hidden="true">✳</span><span>nocturne <span className="gradient-text">/ studio</span></span></Link>
          <div className="nav-links">
            <Link href="/admin" className="text-link">
              Dashboard
            </Link>
            <Link href="/admin/posts" className="text-link">
              Posts
            </Link>
            <Link href="/blog" className="text-link">
              View journal ↗
            </Link>
            {session?.user && (
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/login" });
                }}
              >
                <button className="text-link" style={{ border: 0, background: "none", padding: 0, color: "#d5a0ab", cursor: "pointer" }}>
                  Sign Out
                </button>
              </form>
            )}
          </div>
        </nav>
      </header>
      <main id="main-content" className="page-shell" style={{ paddingTop: 45, paddingBottom: 75 }}>{children}</main>
    </div>
  );
}
