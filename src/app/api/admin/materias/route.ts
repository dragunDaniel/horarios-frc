import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function GET(request: Request) {
  try {
    const db = (process.env as any).DB;
    // Get all materias to toggle them
    const { results } = await db.prepare(`
      SELECT m.id, m.nombre, m.nivel, m.activa 
      FROM materias m
      ORDER BY m.nivel, m.nombre
    `).all();
    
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

    await db.prepare('UPDATE materias SET activa = ? WHERE id = ?').bind(activa, id).run();
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
