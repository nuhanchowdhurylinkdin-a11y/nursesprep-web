import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_ROUTES = [
  "/", 
  "/login", 
  "/register", 
  "/forgot-password", 
  "/reset-password", 
  "/verify-email", 
  "/contact", 
  "/about", 
  "/terms", 
  "/privacy", 
  "/faq"
];
const SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "fallback_secret_key");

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

  // 1. Skip if it's a public route
  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  // 2. Get token from cookies
  const token = request.cookies.get("accessToken")?.value;
  console.log(token,"token");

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
    '/((?!api|_next/static|_next/image|favicon.ico|images|icons).*)',
  ],
};