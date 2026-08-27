import { NextRequest, NextResponse } from "next/server";
import { getRequestContext } from "@cloudflare/next-on-pages";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  try {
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
    response.headers.append(
      "Set-Cookie", 
      `oauth_state=${state}; HttpOnly; Secure; Path=/; Max-Age=600`
    );
    
    return response;
  } catch (error: any) {
    return new Response(`Error in /api/auth/google: ${error.message}\n${error.stack}`, { status: 500 });
  }
}
