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
  "/blog",
];

const isPublicRoute = (pathname: string) => {
  if (PUBLIC_ROUTES.includes(pathname)) return true;
  // Landing blog list + individual posts are public.
  if (pathname === "/blog" || pathname.startsWith("/blog/")) return true;
  return false;
};

const isAdminRoute = (pathname: string) => {
  return pathname.startsWith("/admin");
};

const isUserRoute = (pathname: string) => {
  return pathname.startsWith("/user");
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const secPurpose = request.headers.get("sec-purpose") || "";
  const purpose = request.headers.get("purpose") || "";
  const isRscRequest = request.headers.get("rsc") === "1";
  const hasNextRouterState = request.headers.has("next-router-state-tree");
  const isNextRouterPrefetchHeader = request.headers.get("next-router-prefetch") === "1";
  const isNextInternalNav = isRscRequest || hasNextRouterState || isNextRouterPrefetchHeader;

  const isPrefetch =
    request.headers.get("x-middleware-prefetch") === "1" ||
    isNextRouterPrefetchHeader ||
    purpose.toLowerCase() === "prefetch" ||
    secPurpose.toLowerCase().includes("prefetch") ||
    secPurpose.toLowerCase().includes("prerender");

  const accept = request.headers.get("accept") || "";
  const isDocumentRequest = accept.includes("text/html");

  // 1. Skip if it's a public route or a static file
  if (isPublicRoute(pathname) || pathname.includes(".")) {
    return NextResponse.next();
  }

  // 2. Get token from cookies
  const token = request.cookies.get("accessToken")?.value;
  // console.log(token,"token");

  // 3. If no token, redirect to login
  if (!token) {
    // IMPORTANT: Don't redirect prefetch/prerender requests.
    // Some browsers/Next prefetches may omit cookies, which can cause the router
    // to cache a login redirect for a protected page.
    if (isPrefetch) {
      return NextResponse.next();
    }

    // Also avoid redirecting Next.js internal navigation (RSC/Flight) requests.
    // Client-side navigation can issue these requests without cookies in some cases;
    // redirecting them causes sidebar navigation to bounce to /login.
    // We still redirect on full document requests so direct URL loads remain protected.
    if (isNextInternalNav && !isDocumentRequest) {
      const response = NextResponse.next();
      response.headers.set("Vary", "Cookie");
      response.headers.set("x-middleware-cache", "no-cache");
      return response;
    }

    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    const response = NextResponse.redirect(loginUrl);
    // Avoid caching redirects at the edge/CDN; must vary by cookie.
    response.headers.set("Cache-Control", "no-store, must-revalidate");
    response.headers.set("Vary", "Cookie");
    response.headers.set("x-middleware-cache", "no-cache");
    return response;
  }

  const response = NextResponse.next();
  response.headers.set("Vary", "Cookie");
  return response;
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