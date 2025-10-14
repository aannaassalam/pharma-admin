import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
    // Extract the token from cookies
    const token = request.cookies.get("token")?.value;
    // If token is not found and the user is not already on the login page, redirect them
    // if (!token && !request.nextUrl.pathname.startsWith("/auth/login")) {
    //     const url = request.nextUrl.clone();
    //     url.pathname = "/auth/login";
    //     const response = NextResponse.redirect(url);
    //     response.headers.set("x-middleware-cache", "no-cache");
    //     return response;
    // }
    // if (token && request.nextUrl.pathname.startsWith("/auth/login")) {
    //     const url = request.nextUrl.clone();
    //     url.pathname = "/";
    //     const response = NextResponse.redirect(url);
    //     response.headers.set("x-middleware-cache", "no-cache");
    //     return response;
    // }
    // Allow the request to proceed if token exists or user is on the login page
    return NextResponse.next();
}

// Apply middleware to all routes except static files
export const config = {
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico|assets|sitemap.xml).*)",
    ],
};
