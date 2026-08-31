import { NextRequest, NextResponse } from "next/server";
import { getRequestContext } from "@cloudflare/next-on-pages";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const onboardingCookie = req.cookies.get("onboarding_data");
  if (!onboardingCookie) {
    return NextResponse.json({ error: "Sesión expirada" }, { status: 401 });
  }

  let googleData;
  try {
    googleData = JSON.parse(onboardingCookie.value);
  } catch (e) {
    return NextResponse.json({ error: "Datos de sesión corruptos" }, { status: 400 });
  }

  const { googleId, email, picture } = googleData;
  const body = (await req.json()) as any;
  const { legajo, nombreVisible, planId } = body;

  if (!legajo || !nombreVisible || !planId) {
    return NextResponse.json({ error: "Faltan datos obligatorios" }, { status: 400 });
  }

  let env: any;
  try {
    env = getRequestContext().env;
  } catch (e) {
    env = typeof process !== 'undefined' ? process.env : {};
  }
  
  const db = env.DB;

  try {
    // Insertamos el usuario en D1
    const result = await db.prepare(`
      INSERT INTO usuarios (google_id, legajo, email_institucional, nombre_visible, foto_url, plan_id)
      VALUES (?, ?, ?, ?, ?, ?)
      RETURNING id
    `)
    .bind(googleId, legajo, email, nombreVisible, picture, planId)
    .first() as any;

    const response = NextResponse.json({ success: true, userId: result?.id });
    
    // 1. Limpiamos la cookie temporal
    response.cookies.delete("onboarding_data");
    
    // 2. Establecemos la cookie real de sesión
    response.cookies.set("session_token", `jwt_placeholder_id_${result?.id}`, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 90 // 90 días (3 meses de persistencia)
    });

    return response;
  } catch (error: any) {
    // Manejo específico si el legajo ya fue usado por otra cuenta
    if (error.message?.includes("UNIQUE constraint failed: usuarios.legajo")) {
      return NextResponse.json({ error: "Ese legajo ya está registrado en otra cuenta" }, { status: 400 });
    }
    return NextResponse.json({ error: "Error interno del servidor al crear usuario" }, { status: 500 });
  }
}
