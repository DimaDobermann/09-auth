import { NextRequest, NextResponse } from "next/server";
import { parseSetCookie } from "cookie";
import { checkSession } from "./lib/api/serverApi";

const privateRoutes = ["/notes", "/profile"];
const publicRoutes = ["/sign-in", "/sign-up"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  let isAuthenticated = Boolean(accessToken);
  let refreshedCookies: string[] = [];

  if (!accessToken && refreshToken) {
    try {
      const session = await checkSession(request.cookies.toString());

      isAuthenticated = session.data.success;

      const setCookie = session.headers["set-cookie"];

      refreshedCookies = setCookie
        ? Array.isArray(setCookie)
          ? setCookie
          : [setCookie]
        : [];
    } catch {
      isAuthenticated = false;
    }
  }

  const isPrivateRoute = privateRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  const isPublicRoute = publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  let response: NextResponse;

  if (isPrivateRoute && !isAuthenticated) {
    response = NextResponse.redirect(new URL("/sign-in", request.url));
  } else if (isPublicRoute && isAuthenticated) {
    response = NextResponse.redirect(new URL("/profile", request.url));
  } else {
    response = NextResponse.next();
  }

  refreshedCookies.forEach((cookie) => {
    const parsedCookie = parseSetCookie(cookie);

    if (parsedCookie?.value !== undefined) {
      response.cookies.set({
        ...parsedCookie,
        value: parsedCookie.value,
      });
    }
  });

  return response;
}

export const config = {
  matcher: ["/profile/:path*", "/notes/:path*", "/sign-in", "/sign-up"],
};
