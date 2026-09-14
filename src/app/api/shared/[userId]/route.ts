import { NextRequest, NextResponse } from "next/server";
import { getDB } from "@/lib/db/client";

export const runtime = "edge";

export async function GET(req: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
  const { userId: amigoId } = await params;
  
  const sessionToken = req.cookies.get("session_token")?.value;
  if (!sessionToken) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const myUserId = sessionToken.replace("jwt_placeholder_id_", "");

  try {
    const db = getDB();
    
    // Verificar permisos
    const permiso = await db.prepare(`
      SELECT comparte_horario, comparte_situacion_academica
      FROM permisos_compartidos
      WHERE usuario_otorga_id = ? AND usuario_recibe_id = ? AND estado = 'activo'
    `).bind(amigoId, myUserId).first() as any;

    if (!permiso) {
      return NextResponse.json({ error: "No tienes permiso para ver este perfil" }, { status: 403 });
    }

    let schedule: any[] = [];
    let progress: any = null;

    if (permiso.comparte_horario) {
      const { results } = await db.prepare(`
        SELECT m.nombre as materia, m.tipo, c.docente, COALESCE(b.aula, c.aula_oficial) as aula_oficial, b.dia_semana, b.hora_inicio, b.hora_fin
        FROM inscripciones i
        JOIN comisiones c ON i.comision_id = c.id
        JOIN materias m ON c.materia_id = m.id
        JOIN bloques_horarios b ON b.comision_id = c.id
        WHERE i.usuario_id = ?
      `).bind(amigoId).all();
      schedule = results;
    }

    if (permiso.comparte_situacion_academica) {
      const { results: materias } = await db.prepare(`
        SELECT m.id, m.nombre, m.nivel, m.numero_plan as codigo, m.carga_horaria_semanal, m.modalidad, IFNULL(sa.estado, 'pendiente') as estado
        FROM materias m
        JOIN usuarios u ON m.plan_id = u.plan_id
        LEFT JOIN situacion_academica sa ON sa.materia_id = m.id AND sa.usuario_id = u.id
        WHERE u.id = ?
      `).bind(amigoId).all();

      const { results: correlativas } = await db.prepare(`
        SELECT materia_id as target, materia_requerida_id as source, estado_requerido FROM correlativas
      `).all();

      progress = { materias, correlativas };
    }

    // Obtener datos del amigo
    const amigo = await db.prepare("SELECT nombre_visible, legajo FROM usuarios WHERE id = ?").bind(amigoId).first() as any;

    return NextResponse.json({
      amigo,
      permiso,
      schedule,
      progress
    });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
