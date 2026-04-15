import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_ROUTES = [
  "/", 
  "/login", 
  "/signup", 
  "/verify",
  "/forgot-password", 
  "/reset-password", 
  "/verify-email", 
  "/contact", 
  "/about", 
  "/terms-and-condition", 
  "/privacy-policy", 
  "/faq",
  "/faqs",
  "/pricing",
  "/help-center",

];

const isPublicRoute = (pathname: string) => {
  return PUBLIC_ROUTES.includes(pathname);
};

const isAdminRoute = (pathname: string) => {
  return pathname.startsWith("/admin");
};

const isUserRoute = (pathname: string) => {
  return pathname.startsWith("/user");
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Skip if it's a public route or a static file
  if (isPublicRoute(pathname) || pathname.includes(".")) {
    return NextResponse.next();
  }

  // 2. Get token from cookies
  const token = request.cookies.get("accessToken")?.value;
  // console.log(token,"token");

  // 3. If no token, redirect to login
  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// CRITICAL: Exclude static assets and internal Next.js paths
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images (public images)
     * - icons (public icons)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)',
  ],
};