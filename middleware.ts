import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(_req: NextRequest) {
  // example: redirect if not logged in
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
