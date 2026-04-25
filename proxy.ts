import { NextRequest, NextResponse } from "next/server";

function isServerActionPost(request: NextRequest) {
  if(request.method !== "POST") return false
  const h = request.headers
  return Boolean(h.get("Next-Action") ?? h.get("next-action"))
}

export default async function proxy(request: NextRequest) {
if (isServerActionPost(request)) {
    return NextResponse.next();
  }

  const { nextUrl } = request;
  const path = nextUrl.pathname;

  if (path === "/" || path.startsWith("/invite/")) {
    return NextResponse.next();
  }

   const {auth} = await import("./app/lib/auth/server")
   return auth.middleware({loginUrl: "/auth/sign-in"})(request)
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};