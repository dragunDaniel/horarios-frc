import { NextRequest, NextResponse } from "next/server";
import { SignJWT } from "jose";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = (await req.json()) as any;

    const adminUser = process.env.ADMIN_USERNAME || "admin";
    const adminPass = process.env.ADMIN_PASSWORD || "secreto123";

    if (username === adminUser && password === adminPass) {
      // Create JWT for admin
      const secret = new TextEncoder().encode(process.env.JWT_SECRET || "fallback_secret_for_development_only");
      const token = await new SignJWT({ rol: "administrador" })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("24h")
        .sign(secret);

      const response = NextResponse.json({ success: true });
      response.headers.append(
        "Set-Cookie",
        `admin_session=${token}; HttpOnly; Secure; Path=/; Max-Age=86400` // 24 hours
      );
      
      return response;
    }

    return NextResponse.json({ success: false, error: "Credenciales inválidas" }, { status: 401 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
