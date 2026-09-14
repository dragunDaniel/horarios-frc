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
        c.id as comision_id,
        m.nombre as materia,
        m.tipo,
        c.docente,
        COALESCE(b.aula, c.aula_oficial) as aula_oficial,
        b.dia_semana,
        b.hora_inicio,
        b.hora_fin
      FROM inscripciones i
      JOIN comisiones c ON i.comision_id = c.id
      JOIN materias m ON c.materia_id = m.id
      JOIN bloques_horarios b ON b.comision_id = c.id
      WHERE i.usuario_id = ?
      ORDER BY b.dia_semana, b.hora_inicio
    `;

    const { results } = await db.prepare(query).bind(userId).all();
    
    // Merge contiguous blocks (gaps <= 30 mins)
    const mergedResults: any[] = [];
    
    results.forEach((row: any) => {
      const last = mergedResults.length > 0 ? mergedResults[mergedResults.length - 1] : null;
      
      if (last && last.comision_id === row.comision_id && last.dia_semana === row.dia_semana) {
        // Parse times to minutes
        const [h1, m1] = last.hora_fin.split(':').map(Number);
        const [h2, m2] = row.hora_inicio.split(':').map(Number);
        const diff = (h2 * 60 + m2) - (h1 * 60 + m1);
        
        // If the gap is 30 minutes or less, merge them
        if (diff <= 30 && diff >= 0) {
          last.hora_fin = row.hora_fin;
          return;
        }
      }
      mergedResults.push({ ...row });
    });
    
    return NextResponse.json(mergedResults);
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
