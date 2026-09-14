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
    
    // Primero obtener el plan_id del usuario
    const user = await db.prepare("SELECT plan_id FROM usuarios WHERE id = ?").bind(userId).first() as any;
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    // Obtener todas las materias del plan
    const { results: materias } = await db.prepare(`
      SELECT id, nombre, nivel, numero_plan as codigo, carga_horaria_semanal, modalidad, tipo, creditos
      FROM materias
      WHERE plan_id = ? AND activa = 1
      ORDER BY nivel, nombre
    `).bind(user.plan_id).all();

    // Obtener todas las comisiones de esas materias
    const { results: comisiones } = await db.prepare(`
      SELECT c.id, c.materia_id, c.nombre, c.docente, c.aula_oficial
      FROM comisiones c
      JOIN materias m ON c.materia_id = m.id
      WHERE m.plan_id = ? AND c.activa = 1
    `).bind(user.plan_id).all();

    // Obtener los bloques horarios de esas comisiones
    const { results: bloques } = await db.prepare(`
      SELECT b.id, b.comision_id, b.dia_semana, b.hora_inicio, b.hora_fin, COALESCE(b.aula, c.aula_oficial) as aula
      FROM bloques_horarios b
      JOIN comisiones c ON b.comision_id = c.id
      JOIN materias m ON c.materia_id = m.id
      WHERE m.plan_id = ?
    `).bind(user.plan_id).all();

    // Obtener inscripciones actuales del usuario
    const { results: inscripciones } = await db.prepare(`
      SELECT comision_id FROM inscripciones WHERE usuario_id = ?
    `).bind(userId).all();
    const enrolledComisionIds = inscripciones.map((i: any) => i.comision_id);

    // Agrupar todo
    const subjectsWithDetails = materias.map((m: any) => {
      const subjectComisiones = comisiones.filter((c: any) => c.materia_id === m.id).map((c: any) => {
        let sortedBlocks = bloques.filter((b: any) => b.comision_id === c.id).sort((a:any, b:any) => {
          if (a.dia_semana !== b.dia_semana) return a.dia_semana - b.dia_semana;
          return a.hora_inicio.localeCompare(b.hora_inicio);
        });

        const mergedBlocks: any[] = [];
        sortedBlocks.forEach((row: any) => {
          const last = mergedBlocks.length > 0 ? mergedBlocks[mergedBlocks.length - 1] : null;
          if (last && last.dia_semana === row.dia_semana) {
            const [h1, m1] = last.hora_fin.split(':').map(Number);
            const [h2, m2] = row.hora_inicio.split(':').map(Number);
            const diff = (h2 * 60 + m2) - (h1 * 60 + m1);
            if (diff <= 30 && diff >= 0) {
              last.hora_fin = row.hora_fin;
              return;
            }
          }
          mergedBlocks.push({ ...row });
        });

        return {
          ...c,
          isEnrolled: enrolledComisionIds.includes(c.id),
          horarios: mergedBlocks
        };
      });

      return {
        ...m,
        comisiones: subjectComisiones
      };
    });

    return NextResponse.json(subjectsWithDetails);
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
