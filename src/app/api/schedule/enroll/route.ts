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
    const { comision_id, enroll } = (await req.json()) as any;
    const db = getDB();

    if (enroll) {
      // Inscribir: Verificar que no esté ya inscrito en esa materia (en otra comisión)
      // Primero obtener la materia_id de esta comisión
      const comision = await db.prepare("SELECT materia_id FROM comisiones WHERE id = ?").bind(comision_id).first() as any;
      if (!comision) return NextResponse.json({ error: "Comisión no encontrada" }, { status: 404 });

      // Eliminar inscripciones previas a esta misma materia (para evitar duplicados)
      await db.prepare(`
        DELETE FROM inscripciones 
        WHERE usuario_id = ? AND comision_id IN (
          SELECT id FROM comisiones WHERE materia_id = ?
        )
      `).bind(userId, comision.materia_id).run();

      // Insertar nueva inscripción
      await db.prepare(`
        INSERT INTO inscripciones (usuario_id, comision_id) VALUES (?, ?)
      `).bind(userId, comision_id).run();

    } else {
      // Desinscribir
      await db.prepare(`
        DELETE FROM inscripciones WHERE usuario_id = ? AND comision_id = ?
      `).bind(userId, comision_id).run();
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
