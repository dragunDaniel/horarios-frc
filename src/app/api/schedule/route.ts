import { NextRequest, NextResponse } from "next/server";
import { getDB } from "@/lib/db/client";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  // Extract user ID from session_token (mocked implementation for MVP)
  const sessionToken = req.cookies.get("session_token")?.value;
  if (!sessionToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  
  const userId = sessionToken.replace("jwt_placeholder_id_", "");

  try {
    const db = getDB();
    
    // Join inscripciones, comisiones, bloques_horarios y materias
    const query = `
      SELECT 
        m.nombre as materia,
        m.tipo,
        c.docente,
        c.aula_oficial,
        b.dia_semana,
        b.hora_inicio,
        b.hora_fin
      FROM inscripciones i
      JOIN comisiones c ON i.comision_id = c.id
      JOIN materias m ON c.materia_id = m.id
      JOIN bloques_horarios b ON b.comision_id = c.id
      WHERE i.usuario_id = ?
    `;

    const { results } = await db.prepare(query).bind(userId).all();
    
    return NextResponse.json(results);
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
