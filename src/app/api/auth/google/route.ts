import { NextRequest, NextResponse } from "next/server";
import { getRequestContext } from "@cloudflare/next-on-pages";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  let env: any;
  try {
    env = getRequestContext().env;
  } catch (e) {
    env = typeof process !== 'undefined' ? process.env : {};
  }
  const clientId = env?.GOOGLE_CLIENT_ID;
  const redirectUri = new URL("/api/auth/google/callback", req.url).toString();
  
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", clientId || "");
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "openid email profile");
  url.searchParams.set("access_type", "online");
  
  // State parameter for CSRF protection
  const state = Math.random().toString(36).substring(2, 15);
  url.searchParams.set("state", state);
  
  // We would typically set a cookie here with the state to verify it in the callback
  const response = NextResponse.redirect(url);
  response.cookies.set("oauth_state", state, {
    httpOnly: true,
    secure: true, // Always true in production since CF Pages is HTTPS
    path: "/",
    maxAge: 60 * 10 // 10 minutes
  });
  
  return response;
}
