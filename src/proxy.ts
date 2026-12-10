import { auth } from "@/lib/auth";
import { NextResponse, type NextRequest } from "next/server";

export const config = {
  matcher: [
    "/learn/:path*",
    "/courses/:path*",
    "/paths/:path*",
    "/profile/:path*",
    "/settings/:path*",
    "/workspace/:path*",
    "/admin/:path*",
  ],
};

export async function proxy(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: req.headers,
  });

  const pathname = req.nextUrl.pathname;

  if (!session) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("next", `${pathname}${req.nextUrl.search}`);
    return NextResponse.redirect(loginUrl);
  }

  if (
    (pathname === "/admin" || pathname.startsWith("/admin/")) &&
    session.user.role !== "ADMIN"
  ) {
    return NextResponse.redirect(new URL("/learn", req.url));
  }

  return NextResponse.next();
}
