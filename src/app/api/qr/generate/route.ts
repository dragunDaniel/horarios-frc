import { NextRequest, NextResponse } from "next/server";
import { getDB } from "@/lib/db/client";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const sessionToken = req.cookies.get("session_token")?.value;
  if (!sessionToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  
  const userId = sessionToken.replace("jwt_placeholder_id_", "");

  try {
    const { comparte_horario, comparte_situacion_academica } = (await req.json()) as any;
    
    // Generar un token aleatorio simple para el MVP
    const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    
    // Expiración de 15 minutos
    const expiration = new Date(Date.now() + 15 * 60000).toISOString();
    
    const db = getDB();
    
    await db.prepare(`
      INSERT INTO codigos_qr (token, usuario_id, comparte_horario, comparte_situacion_academica, fecha_expiracion)
      VALUES (?, ?, ?, ?, ?)
    `).bind(token, userId, comparte_horario ? 1 : 0, comparte_situacion_academica ? 1 : 0, expiration).run();
    
    return NextResponse.json({ token, expires: expiration });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
