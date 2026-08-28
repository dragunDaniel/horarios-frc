import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const materiaId = searchParams.get('materiaId');

    const db = (process.env as any).DB;
    
    let query = `
      SELECT c.id, c.nombre, c.docente, c.activa, m.nombre as materia_nombre
      FROM comisiones c
      JOIN materias m ON c.materia_id = m.id
    `;
    const params: any[] = [];
    
    if (materiaId) {
      query += ` WHERE c.materia_id = ?`;
      params.push(materiaId);
    }
    
    query += ` ORDER BY m.nivel, m.nombre, c.nombre`;

    const { results } = await db.prepare(query).bind(...params).all();
    
    return NextResponse.json(results);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const db = (process.env as any).DB;
    const body = (await request.json()) as { id: number; activa: number };
    const { id, activa } = body;

    if (id === undefined || activa === undefined) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    await db.prepare('UPDATE comisiones SET activa = ? WHERE id = ?').bind(activa, id).run();
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
