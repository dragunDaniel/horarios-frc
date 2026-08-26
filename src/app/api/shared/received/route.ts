import { NextRequest, NextResponse } from "next/server";
import { getDB } from "@/lib/db/client";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const sessionToken = req.cookies.get("session_token")?.value;
  if (!sessionToken) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = sessionToken.replace("jwt_placeholder_id_", "");

  try {
    const db = getDB();
    
    const { results } = await db.prepare(`
      SELECT p.id, p.usuario_otorga_id as amigo_id, u.nombre_visible, p.comparte_horario, p.comparte_situacion_academica, p.fecha_otorgado
      FROM permisos_compartidos p
      JOIN usuarios u ON p.usuario_otorga_id = u.id
      WHERE p.usuario_recibe_id = ? AND p.estado = 'activo'
    `).bind(userId).all();

    return NextResponse.json(results);
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
