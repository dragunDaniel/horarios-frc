import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db/client';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const materiaId = searchParams.get('materiaId');
    const nivel = searchParams.get('nivel');
    const search = searchParams.get('search');

    const db = getDB();
    
    let query = `
      SELECT 
        c.id, 
        c.materia_id,
        c.periodo_id,
        c.nombre, 
        c.docente, 
        c.aula_oficial, 
        c.activa, 
        m.nombre as materia_nombre,
        m.nivel as materia_nivel,
        (SELECT COUNT(*) FROM inscripciones i WHERE i.comision_id = c.id) as inscritos_count
      FROM comisiones c
      JOIN materias m ON c.materia_id = m.id
      WHERE 1=1
    `;
    const params: any[] = [];
    
    if (materiaId) {
      query += ` AND c.materia_id = ?`;
      params.push(Number(materiaId));
    }

    if (nivel) {
      query += ` AND m.nivel = ?`;
      params.push(Number(nivel));
    }

    if (search) {
      query += ` AND (c.nombre LIKE ? OR c.docente LIKE ? OR m.nombre LIKE ?)`;
      const s = `%${search}%`;
      params.push(s, s, s);
    }
    
    query += ` ORDER BY m.nivel ASC, m.nombre ASC, c.nombre ASC`;

    const { results: rawComisiones } = await db.prepare(query).bind(...params).all();
    
    // Obtener bloques horarios para todas las comisiones encontradas
    const comisionIds = (rawComisiones as any[]).map((c) => c.id);
    let bloquesMap: Record<number, any[]> = {};

    if (comisionIds.length > 0) {
      const { results: bloques } = await db.prepare(`
        SELECT id, comision_id, dia_semana, hora_inicio, hora_fin, aula
        FROM bloques_horarios
        ORDER BY dia_semana ASC, hora_inicio ASC
      `).all();

      (bloques as any[]).forEach((b) => {
        if (!bloquesMap[b.comision_id]) {
          bloquesMap[b.comision_id] = [];
        }
        bloquesMap[b.comision_id].push(b);
      });
    }

    const comisionesConBloques = (rawComisiones as any[]).map((c) => ({
      ...c,
      bloques: bloquesMap[c.id] || [],
    }));
    
    return NextResponse.json(comisionesConBloques);
  } catch (error: any) {
    console.error("Error en GET /api/admin/comisiones:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = getDB();
    const body = (await request.json()) as {
      materia_id: number;
      nombre: string;
      docente?: string;
      aula_oficial?: string;
      periodo_id?: number;
      activa?: number;
      bloques?: Array<{
        dia_semana: number;
        hora_inicio: string;
        hora_fin: string;
        aula?: string;
      }>;
    };

    const { materia_id, nombre, docente = '', aula_oficial = '', periodo_id = 1, activa = 1, bloques = [] } = body;

    if (!materia_id || !nombre) {
      return NextResponse.json({ error: 'La materia y el nombre de comisión son obligatorios' }, { status: 400 });
    }

    // Insertar la comisión
    const insertComision = await db.prepare(`
      INSERT INTO comisiones (materia_id, periodo_id, nombre, docente, aula_oficial, activa)
      VALUES (?, ?, ?, ?, ?, ?)
    `).bind(materia_id, periodo_id, nombre.trim(), docente.trim(), aula_oficial.trim(), activa).run();

    const comisionId = insertComision.meta.last_row_id;

    // Insertar los bloques de horarios con sus aulas específicas
    if (bloques && bloques.length > 0) {
      for (const bloque of bloques) {
        if (bloque.dia_semana && bloque.hora_inicio && bloque.hora_fin) {
          await db.prepare(`
            INSERT INTO bloques_horarios (comision_id, dia_semana, hora_inicio, hora_fin, aula)
            VALUES (?, ?, ?, ?, ?)
          `).bind(
            comisionId,
            bloque.dia_semana,
            bloque.hora_inicio.trim(),
            bloque.hora_fin.trim(),
            bloque.aula ? bloque.aula.trim() : null
          ).run();
        }
      }
    }

    return NextResponse.json({ 
      success: true, 
      comisionId, 
      message: 'Comisión y horarios creados correctamente' 
    }, { status: 201 });
  } catch (error: any) {
    console.error("Error en POST /api/admin/comisiones:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const db = getDB();
    const body = (await request.json()) as { 
      id: number; 
      activa?: number;
      nombre?: string;
      docente?: string;
      aula_oficial?: string;
      bloques?: Array<{
        dia_semana: number;
        hora_inicio: string;
        hora_fin: string;
        aula?: string;
      }>;
    };
    const { id, activa, nombre, docente, aula_oficial, bloques } = body;

    if (!id) {
      return NextResponse.json({ error: 'ID de comisión no especificado' }, { status: 400 });
    }

    // Toggle rápido de activa
    if (activa !== undefined && nombre === undefined && docente === undefined) {
      await db.prepare('UPDATE comisiones SET activa = ? WHERE id = ?').bind(activa, id).run();
      return NextResponse.json({ success: true, message: `Estado actualizado a ${activa === 1 ? 'Activa' : 'Inactiva'}` });
    }

    // Edición completa
    const updates: string[] = [];
    const params: any[] = [];

    if (nombre !== undefined) {
      updates.push("nombre = ?");
      params.push(nombre.trim());
    }
    if (docente !== undefined) {
      updates.push("docente = ?");
      params.push(docente.trim());
    }
    if (aula_oficial !== undefined) {
      updates.push("aula_oficial = ?");
      params.push(aula_oficial.trim());
    }
    if (activa !== undefined) {
      updates.push("activa = ?");
      params.push(activa);
    }

    if (updates.length > 0) {
      params.push(id);
      await db.prepare(`UPDATE comisiones SET ${updates.join(', ')} WHERE id = ?`).bind(...params).run();
    }

    // Si se enviaron bloques para actualizar, reemplazar
    if (bloques !== undefined) {
      await db.prepare('DELETE FROM bloques_horarios WHERE comision_id = ?').bind(id).run();
      for (const bloque of bloques) {
        if (bloque.dia_semana && bloque.hora_inicio && bloque.hora_fin) {
          await db.prepare(`
            INSERT INTO bloques_horarios (comision_id, dia_semana, hora_inicio, hora_fin, aula)
            VALUES (?, ?, ?, ?, ?)
          `).bind(
            id,
            bloque.dia_semana,
            bloque.hora_inicio.trim(),
            bloque.hora_fin.trim(),
            bloque.aula ? bloque.aula.trim() : null
          ).run();
        }
      }
    }
    
    return NextResponse.json({ success: true, message: 'Comisión actualizada correctamente' });
  } catch (error: any) {
    console.error("Error en PATCH /api/admin/comisiones:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID de comisión no especificado' }, { status: 400 });
    }

    const db = getDB();
    
    // Eliminar bloques e inscripciones dependientes
    await db.prepare('DELETE FROM bloques_horarios WHERE comision_id = ?').bind(Number(id)).run();
    await db.prepare('DELETE FROM inscripciones WHERE comision_id = ?').bind(Number(id)).run();
    await db.prepare('DELETE FROM notas_aula WHERE comision_id = ?').bind(Number(id)).run();
    await db.prepare('DELETE FROM comisiones WHERE id = ?').bind(Number(id)).run();

    return NextResponse.json({ success: true, message: 'Comisión eliminada con éxito' });
  } catch (error: any) {
    console.error("Error en DELETE /api/admin/comisiones:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
