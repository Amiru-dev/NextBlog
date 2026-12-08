import Link from "next/link";
import { auth } from "@/auth";

export default async function BlogLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  return (
    <div style={{ display: "flex", minHeight: "100vh", flexDirection: "column" }}>
      <header className="glass-header"><nav id="site-navigation" className="page-shell site-nav" aria-label="Main navigation">
        <Link href="/" className="brand-mark" aria-label="Nocturne home"><span className="brand-icon" aria-hidden="true">✳</span><span>nocturne<span className="gradient-text">.</span></span></Link>
        <div className="nav-links"><Link href="/">Home</Link><Link href="/blog" aria-label="Journal">Journal</Link>{session?.user ? session.user.role === "admin" ? <Link href="/admin">Studio ↗</Link> : <span style={{ color: "#aaa9b7" }}>{session.user.name || session.user.email || "Account"}</span> : <Link className="nav-cta" href="/login">Sign in <span aria-hidden="true">↗</span></Link>}</div>
      </nav></header>
      <main id="main-content" className="page-shell" style={{ flex: 1, paddingTop: 56, paddingBottom: 80 }}>{children}</main>
      <footer className="footer-rule"><div className="page-shell" style={{ display: "flex", minHeight: 72, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, color: "#7e7d8e", fontSize: 11 }}><Link href="/" className="brand-mark" style={{ fontSize: 13 }}><span className="brand-icon" style={{ width: 26, height: 26, borderRadius: 9, fontSize: 13 }} aria-hidden="true">✳</span>nocturne<span className="gradient-text">.</span></Link><span>© 2026 Nocturne. Space to think differently.</span></div></footer>
    </div>
  );
}