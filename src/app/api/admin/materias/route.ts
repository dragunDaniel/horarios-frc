import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db/client';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const nivel = searchParams.get('nivel');
    const tipo = searchParams.get('tipo');
    const search = searchParams.get('search');

    const db = getDB();

    let query = `
      SELECT 
        m.id, 
        m.plan_id,
        m.numero_plan,
        m.nombre, 
        m.nivel, 
        m.modalidad, 
        m.tipo, 
        m.carga_horaria_semanal, 
        m.creditos, 
        m.activa,
        (SELECT COUNT(*) FROM comisiones c WHERE c.materia_id = m.id) as comisiones_count
      FROM materias m
      WHERE 1=1
    `;
    const params: any[] = [];

    if (nivel) {
      query += ` AND m.nivel = ?`;
      params.push(Number(nivel));
    }

    if (tipo) {
      query += ` AND m.tipo = ?`;
      params.push(tipo);
    }

    if (search) {
      query += ` AND m.nombre LIKE ?`;
      params.push(`%${search}%`);
    }

    query += ` ORDER BY m.nivel ASC, m.tipo DESC, m.nombre ASC`;

    const { results } = await db.prepare(query).bind(...params).all();
    
    return NextResponse.json(results);
  } catch (error: any) {
    console.error("Error en GET /api/admin/materias:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = getDB();
    const body = (await request.json()) as {
      nombre: string;
      nivel: number;
      modalidad?: string;
      tipo?: 'obligatoria' | 'electiva';
      carga_horaria_semanal?: number;
      creditos?: number;
      numero_plan?: number;
      plan_id?: number;
      activa?: number;
    };

    const { 
      nombre, 
      nivel, 
      modalidad = 'A', 
      tipo = 'obligatoria', 
      carga_horaria_semanal = 4, 
      creditos = 0,
      numero_plan = null,
      plan_id = 1,
      activa = 1
    } = body;

    if (!nombre || !nivel) {
      return NextResponse.json({ error: 'El nombre y el nivel son obligatorios' }, { status: 400 });
    }

    const insertResult = await db.prepare(`
      INSERT INTO materias (plan_id, numero_plan, nombre, nivel, modalidad, tipo, carga_horaria_semanal, creditos, activa)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      plan_id,
      numero_plan,
      nombre.trim(),
      Number(nivel),
      modalidad,
      tipo,
      carga_horaria_semanal ? Number(carga_horaria_semanal) : null,
      tipo === 'electiva' ? Number(creditos || 0) : null,
      activa
    ).run();

    return NextResponse.json({
      success: true,
      materiaId: insertResult.meta.last_row_id,
      message: 'Materia registrada exitosamente'
    }, { status: 201 });
  } catch (error: any) {
    console.error("Error en POST /api/admin/materias:", error);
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
      nivel?: number;
      modalidad?: string;
      tipo?: 'obligatoria' | 'electiva';
      carga_horaria_semanal?: number;
      creditos?: number;
    };
    const { id, activa, nombre, nivel, modalidad, tipo, carga_horaria_semanal, creditos } = body;

    if (id === undefined) {
      return NextResponse.json({ error: 'ID de materia no especificado' }, { status: 400 });
    }

    // Toggle rápido de activa
    if (activa !== undefined && nombre === undefined) {
      await db.prepare('UPDATE materias SET activa = ? WHERE id = ?').bind(activa, id).run();
      return NextResponse.json({ success: true, message: `Materia ${activa === 1 ? 'activada' : 'desactivada'}` });
    }

    // Edición general
    const updates: string[] = [];
    const params: any[] = [];

    if (nombre !== undefined) {
      updates.push("nombre = ?");
      params.push(nombre.trim());
    }
    if (nivel !== undefined) {
      updates.push("nivel = ?");
      params.push(Number(nivel));
    }
    if (modalidad !== undefined) {
      updates.push("modalidad = ?");
      params.push(modalidad);
    }
    if (tipo !== undefined) {
      updates.push("tipo = ?");
      params.push(tipo);
    }
    if (carga_horaria_semanal !== undefined) {
      updates.push("carga_horaria_semanal = ?");
      params.push(Number(carga_horaria_semanal));
    }
    if (creditos !== undefined) {
      updates.push("creditos = ?");
      params.push(Number(creditos));
    }
    if (activa !== undefined) {
      updates.push("activa = ?");
      params.push(activa);
    }

    if (updates.length > 0) {
      params.push(id);
      await db.prepare(`UPDATE materias SET ${updates.join(', ')} WHERE id = ?`).bind(...params).run();
    }
    
    return NextResponse.json({ success: true, message: 'Materia actualizada correctamente' });
  } catch (error: any) {
    console.error("Error en PATCH /api/admin/materias:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
