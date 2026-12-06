


/* NOTE:
   Don't rely on the proxy alone
    Treat proxy as a convenience for redirects, not your only security layer. 
    Also check the session inside the protected page or server action itself:
    == code ==

        const session = await auth.api.getSession({ headers: await headers() });
        if (!session) redirect("/auth/login");

    == code ==

    ** ONCE GO AND SEE profile/page.tsx
*/

import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/auth";
import { headers } from "next/headers";

export async function proxy(request: NextRequest) {
    const { nextUrl } = request;
    const protectedRoute = ["/profile", "/admin/dashboard"]
    const session = await auth.api.getSession({
        headers: await headers()
    })
    const isLoggedin = !!session;
    const isProtectedRoute = protectedRoute.includes(nextUrl.pathname)
    if (isProtectedRoute && !isLoggedin)
        return NextResponse.redirect(new URL("/auth/login", request.url))

    const isAuthRoute = nextUrl.pathname.startsWith("/auth")

    if (isAuthRoute && isLoggedin)
        return NextResponse.redirect(new URL("/profile", request.url))

    return NextResponse.next()
}

export const config = {
    // matcher: ["/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)"], // === [4.1]
    matcher: ["/profile/:path*", "/auth/:path*", "/admin/:path*"],
};