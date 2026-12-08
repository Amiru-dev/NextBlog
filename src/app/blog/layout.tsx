import Link from "next/link";
import { auth } from "@/auth";

export default async function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="min-h-screen">
      <header className="border-b p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-xl font-bold">
            NextBlog
          </Link>
          <nav className="space-x-4">
            <Link href="/blog" className="hover:text-blue-600">
              Blog
            </Link>
            {session?.user ? (
              session.user.role === "admin" ? (
                <Link href="/admin" className="hover:text-blue-600">
                  Admin
                </Link>
              ) : (
                <span className="text-gray-500">
                  {session.user.name || session.user.email || "Account"}
                </span>
              )
            ) : (
              <Link href="/login" className="hover:text-blue-600">
                Login
              </Link>
            )}
          </nav>
        </div>
      </header>
      <main className="max-w-4xl mx-auto p-8">{children}</main>
    </div>
  );
}
