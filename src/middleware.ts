import { NextResponse, type NextRequest } from "next/server";

/** Give each guest-demo browser a stable anonymous id cookie. */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  if (
    process.env.STUDYRUNWAY_GUEST_DEMO === "true" &&
    !request.cookies.get("sr-guest")
  ) {
    response.cookies.set("sr-guest", crypto.randomUUID(), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  return response;
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
