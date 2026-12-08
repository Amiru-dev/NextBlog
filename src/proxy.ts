import { NextResponse } from "next/server";
import { auth } from "@/auth";

const protectedRoutes = ["/admin"];

export default auth((req) => {
  const { nextUrl } = req;
  const path = nextUrl.pathname;
  const isProtectedRoute = protectedRoutes.some(
    (route) => path === route || path.startsWith(`${route}/`)
  );
  const isAuthPage = path === "/login" || path === "/register";

  if (isProtectedRoute) {
    if (!req.auth) {
      const loginUrl = new URL("/login", nextUrl);
      loginUrl.searchParams.set("callbackUrl", path);
      return NextResponse.redirect(loginUrl);
    }

    if (req.auth.user?.role !== "admin") {
      return NextResponse.redirect(new URL("/blog", nextUrl));
    }
  }

  // Redirect authenticated users away from login/register.
  if (isAuthPage && req.auth) {
    const destination = req.auth.user?.role === "admin" ? "/admin" : "/blog";
    return NextResponse.redirect(new URL(destination, nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
