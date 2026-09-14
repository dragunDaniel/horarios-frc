import { NextRequest, NextResponse } from "next/server";
import { getDB } from "@/lib/db/client";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const sessionToken = req.cookies.get("session_token")?.value;
  const { searchParams } = new URL(req.url);
  const isPublicRequest = searchParams.get("public") === "1" || !sessionToken;

  try {
    const db = getDB();

    // Si es solicitud pública o no hay sesión iniciada, devolvemos el Plan 2023 oficial (plan_id = 1)
    if (isPublicRequest) {
      const { results: materias } = await db.prepare(`
        SELECT 
          m.id,
          m.nombre,
          m.nivel,
          m.numero_plan as codigo,
          m.carga_horaria_semanal,
          m.modalidad,
          m.tipo,
          m.creditos,
          'pendiente' as estado
        FROM materias m
        WHERE (m.plan_id = 1 OR m.plan_id IS NULL) AND (m.activa = 1 OR m.activa IS NULL)
        ORDER BY m.nivel ASC, m.tipo DESC, m.nombre ASC
      `).all();

      const { results: correlativas } = await db.prepare(`
        SELECT materia_id as target, materia_requerida_id as source, estado_requerido
        FROM correlativas
      `).all();

      return NextResponse.json({
        isPublic: true,
        materias: materias || [],
        correlativas: correlativas || []
      });
    }

    // Usuario autenticado: obtenemos su plan y su situación académica personalizada
    const userId = sessionToken.replace("jwt_placeholder_id_", "");
    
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
      WHERE u.id = ? AND (m.activa = 1 OR m.activa IS NULL)
      ORDER BY m.nivel ASC, m.tipo DESC, m.nombre ASC
    `;

    const { results: materias } = await db.prepare(query).bind(userId).all();
    
    const { results: correlativas } = await db.prepare(`
      SELECT materia_id as target, materia_requerida_id as source, estado_requerido
      FROM correlativas
    `).all();

    return NextResponse.json({
      isPublic: false,
      materias,
      correlativas
    });
  } catch (error: any) {
    console.error("Database error en /api/progress:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
