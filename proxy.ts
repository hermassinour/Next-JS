import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const localizedRewrites: Record<string, string> = {
  "/fr/a-propos": "/fr/about",
  "/fr/projets": "/fr/projects",
  "/en/skills": "/en/engineering",
  "/fr/competences": "/fr/engineering",
  "/en/learning": "/en/blog",
  "/fr/formations": "/fr/blog",
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const match = Object.entries(localizedRewrites).find(([publicPath]) => pathname === publicPath || pathname.startsWith(`${publicPath}/`));
  if (!match) {
    return NextResponse.next();
  }

  const [publicPath, internalPath] = match;
  const rewrittenPath = pathname.replace(publicPath, internalPath);
  const url = request.nextUrl.clone();
  url.pathname = rewrittenPath;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/en/:path*", "/fr/:path*"],
};
