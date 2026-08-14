import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE_NAME } from "@/lib/constants";

const adminRoutes = ["/dashboard", "/horarios", "/servicos", "/reservas"];
const authRoutes = ["/login", "/cadastro"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession = Boolean(request.cookies.get(AUTH_COOKIE_NAME)?.value);

  const isAdminRoute = adminRoutes.some(
    (route) =>
      pathname === route ||
      (route === "/dashboard" && pathname.startsWith("/dashboard/")) ||
      (route === "/horarios" && pathname.startsWith("/horarios/")),
  );
  const isAuthRoute = authRoutes.some((route) => pathname === route);

  if (isAdminRoute && !hasSession) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirectTo", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute && hasSession) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/horarios/:path*",
    "/servicos",
    "/reservas",
    "/login",
    "/cadastro",
  ],
};
