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
    const { materia_id, estado } = (await req.json()) as any; // estado: 'aprobada' | 'regular' | 'cursando' | 'pendiente'
    const db = getDB();

    if (estado === 'pendiente') {
      // Eliminar el registro si es pendiente
      await db.prepare(`
        DELETE FROM situacion_academica WHERE usuario_id = ? AND materia_id = ?
      `).bind(userId, materia_id).run();
    } else {
      // Usar REPLACE INTO o actualizar
      const exists = await db.prepare("SELECT id FROM situacion_academica WHERE usuario_id = ? AND materia_id = ?").bind(userId, materia_id).first() as any;
      
      if (exists) {
        await db.prepare(`
          UPDATE situacion_academica SET estado = ? WHERE id = ?
        `).bind(estado, exists.id).run();
      } else {
        await db.prepare(`
          INSERT INTO situacion_academica (usuario_id, materia_id, estado) VALUES (?, ?, ?)
        `).bind(userId, materia_id, estado).run();
      }
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
