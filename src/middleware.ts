import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "@/i18n/routing";

const intlMiddleware = createMiddleware(routing);

const PROTECTED_SEGMENTS = ["/dashboard"];

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Mock auth guard for dashboard. Real auth lives in localStorage on the
  // client; here we read a lightweight cookie mirror set on login.
  const isProtected = PROTECTED_SEGMENTS.some((seg) =>
    pathname.replace(/^\/(es|en)/, "").startsWith(seg),
  );

  if (isProtected) {
    const session = request.cookies.get("cf_session")?.value;
    if (!session) {
      const locale = pathname.split("/")[1] || routing.defaultLocale;
      const loginUrl = new URL(`/${locale}/login`, request.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
