import { NextResponse } from "next/server";

export function proxy(request) {
  const isLoggedIn = request.cookies.get("isLoggedIn")?.value === "true";

  const { pathname } = request.nextUrl;
  console.log("i am in", pathname);

  if (
    !isLoggedIn &&
    (pathname.startsWith("/blog") || pathname.startsWith("/addProduct"))
  ) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isLoggedIn && pathname === "/login") {
    return NextResponse.redirect(new URL("/blog", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/blog/:path*", "/addProduct/:path*", "/login"],
};
