import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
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
    
    const response = NextResponse.redirect(url);
    response.headers.append(
      "Set-Cookie", 
      `oauth_state=${state}; HttpOnly; Secure; Path=/; Max-Age=600`
    );
    
    return response;
  } catch (error: any) {
    return new Response(`[DEBUG ERROR]: ${error.message}\n${error.stack}`, { status: 200 });
  }
}
