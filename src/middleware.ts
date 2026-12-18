import { NextResponse, type NextRequest } from "next/server";
import { isGuestDemoActive } from "@/lib/auth/config";

/** Give each guest-demo browser a stable anonymous id cookie. */
export function middleware(request: NextRequest) {
  if (!isGuestDemoActive() || request.cookies.get("sr-guest")) {
    return NextResponse.next();
  }
  const guestId = crypto.randomUUID();
  // Set it on the incoming request as well as the response, so the very
  // first page render and API calls already see the stable id instead of
  // a shared anonymous scope that changes on reload.
  request.cookies.set("sr-guest", guestId);
  const response = NextResponse.next({ request: { headers: request.headers } });
  response.cookies.set("sr-guest", guestId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return response;
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
