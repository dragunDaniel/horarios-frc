import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  // In a real implementation running on Cloudflare Pages, we'd extract the env via getRequestContext
  // but for local Next.js dev or polyfilled edge, process.env works.
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const redirectUri = new URL("/api/auth/google/callback", req.url).toString();
  
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", clientId || "");
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "openid email profile");
  url.searchParams.set("access_type", "online");
  
  // State parameter for CSRF protection
  const state = crypto.randomUUID();
  url.searchParams.set("state", state);
  
  // We would typically set a cookie here with the state to verify it in the callback
  const response = NextResponse.redirect(url);
  response.cookies.set("oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 10 // 10 minutes
  });
  
  return response;
}
