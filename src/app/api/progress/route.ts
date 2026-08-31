import { NextRequest, NextResponse } from "next/server";
import { getDB } from "@/lib/db/client";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const sessionToken = req.cookies.get("session_token")?.value;
  if (!sessionToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  
  const userId = sessionToken.replace("jwt_placeholder_id_", "");

  try {
    const db = getDB();
    
    // Obtenemos todas las materias del plan del usuario + su estado academico
    const query = `
      SELECT 
        m.id,
        m.nombre,
        m.nivel,
        m.numero_plan as codigo,
        m.carga_horaria_semanal,
        m.modalidad,
        m.tipo,
        m.creditos,
        IFNULL(sa.estado, 'pendiente') as estado
      FROM materias m
      JOIN usuarios u ON m.plan_id = u.plan_id
      LEFT JOIN situacion_academica sa ON sa.materia_id = m.id AND sa.usuario_id = u.id
      WHERE u.id = ?
    `;

    const { results: materias } = await db.prepare(query).bind(userId).all();
    
    // Obtenemos correlativas para las conexiones del grafo
    const correlativasQuery = `
      SELECT materia_id as target, materia_requerida_id as source, estado_requerido
      FROM correlativas
    `;
    const { results: correlativas } = await db.prepare(correlativasQuery).all();

    return NextResponse.json({
      materias,
      correlativas
    });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
