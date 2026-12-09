import Link from "next/link";
import { auth, signOut } from "@/auth";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export async function Header() {
  const session = await auth();
  return (
    <header className="site-header">
      <nav id="site-navigation" className="container site-nav" aria-label="Main navigation">
        <Link href="/" className="brand no-underline" aria-label="NextBlog home">NextBlog</Link>
        <div className="nav-links">
          <Link href="/blog">Journal</Link>
          {session?.user ? (
            <>
              {session.user.role === "admin" && <Link href="/admin">Studio</Link>}
              <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}>
                <button type="submit">Sign out</button>
              </form>
            </>
          ) : <Link href="/login">Sign in</Link>}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
