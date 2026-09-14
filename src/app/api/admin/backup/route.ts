import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db/client';

export const runtime = 'edge';

const TABLES_ORDER = [
  'carreras',
  'planes_estudio',
  'materias',
  'correlativas',
  'requisitos_finales_especiales',
  'periodos',
  'comisiones',
  'bloques_horarios',
  'edificios',
  'usuarios',
  'verificaciones_legajo',
  'inscripciones',
  'situacion_academica',
  'notas_aula',
  'codigos_qr',
  'permisos_compartidos',
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const isHealth = searchParams.get('health') === '1' || searchParams.get('mode') === 'health';
    const isDownload = searchParams.get('download') === '1';

    const db = getDB();

    // Modo Health Check: Devuelve métricas y conteos por tabla
    if (isHealth) {
      const healthStats: Array<{ table: string; count: number; status: string }> = [];

      for (const table of TABLES_ORDER) {
        try {
          const res = await db.prepare(`SELECT COUNT(*) as count FROM ${table}`).first() as { count: number } | null;
          healthStats.push({
            table,
            count: res?.count ?? 0,
            status: 'OK',
          });
        } catch (err: any) {
          healthStats.push({
            table,
            count: 0,
            status: err.message || 'Error',
          });
        }
      }

      return NextResponse.json({
        status: 'online',
        databaseEngine: 'Cloudflare D1 (SQLite Edge)',
        timestamp: new Date().toISOString(),
        tables: healthStats,
        totalRecords: healthStats.reduce((acc, curr) => acc + curr.count, 0),
      });
    }

    // Exportación completa de Backup
    const backupData: Record<string, any[]> = {};
    let totalRecords = 0;

    for (const table of TABLES_ORDER) {
      try {
        const { results } = await db.prepare(`SELECT * FROM ${table}`).all();
        backupData[table] = results || [];
        totalRecords += results ? results.length : 0;
      } catch (err) {
        backupData[table] = [];
      }
    }

    const payload = {
      app: 'Horarios FRC',
      version: '1.0',
      exportedAt: new Date().toISOString(),
      summary: {
        totalTables: TABLES_ORDER.length,
        totalRecords,
      },
      tables: backupData,
    };

    if (isDownload) {
      const dateStr = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      return new NextResponse(JSON.stringify(payload, null, 2), {
        headers: {
          'Content-Type': 'application/json',
          'Content-Disposition': `attachment; filename="backup_horarios_frc_${dateStr}.json"`,
        },
      });
    }

    return NextResponse.json(payload);
  } catch (error: any) {
    console.error("Error en GET /api/admin/backup:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = getDB();
    const backupPayload = (await request.json()) as {
      app?: string;
      tables?: Record<string, any[]>;
    };

    if (!backupPayload || !backupPayload.tables) {
      return NextResponse.json({ error: 'Archivo de backup inválido: falta propiedad "tables"' }, { status: 400 });
    }

    const { tables } = backupPayload;
    let importedRows = 0;

    // Restauración en orden de dependencias
    for (const table of TABLES_ORDER) {
      const rows = tables[table];
      if (Array.isArray(rows) && rows.length > 0) {
        for (const row of rows) {
          const keys = Object.keys(row);
          if (keys.length === 0) continue;

          const columns = keys.join(', ');
          const placeholders = keys.map(() => '?').join(', ');
          const values = keys.map((k) => row[k]);

          try {
            await db.prepare(`
              INSERT OR REPLACE INTO ${table} (${columns})
              VALUES (${placeholders})
            `).bind(...values).run();
            importedRows++;
          } catch (insertErr: any) {
            console.warn(`Error al restaurar fila en ${table}:`, insertErr.message);
          }
        }
      }
    }

    return NextResponse.json({
      success: true,
      message: `Restauración completada. Se importaron ${importedRows} registros exitosamente.`,
      importedRows,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Error en POST /api/admin/backup:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
