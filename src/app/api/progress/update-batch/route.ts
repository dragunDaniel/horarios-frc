import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export const runtime = 'edge';

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('session_token');

    if (!sessionToken) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    // Usando la autenticacin temporal del MVP
    const userId = parseInt(sessionToken.value.replace("jwt_placeholder_id_", ""), 10);
    if (isNaN(userId)) {
      return NextResponse.json({ error: 'Token invlido' }, { status: 401 });
    }
    const { materia_ids, estado } = (await request.json()) as { materia_ids: number[], estado: string };

    if (!Array.isArray(materia_ids) || !estado) {
      return NextResponse.json({ error: 'Parámetros inválidos' }, { status: 400 });
    }

    const db = (process.env as any).DB;
    
    // Cloudflare D1 batching
    const statements = materia_ids.map((id: number) => {
      if (estado === 'pendiente') {
         return db.prepare(`DELETE FROM situacion_academica WHERE usuario_id = ? AND materia_id = ?`).bind(userId, id);
      } else {
         return db.prepare(`
          INSERT INTO situacion_academica (usuario_id, materia_id, estado)
          VALUES (?, ?, ?)
          ON CONFLICT(usuario_id, materia_id) DO UPDATE SET estado = excluded.estado
        `).bind(userId, id, estado);
      }
    });

    await db.batch(statements);
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
