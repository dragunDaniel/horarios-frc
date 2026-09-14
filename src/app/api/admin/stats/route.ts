import { NextResponse } from 'next/server';
import { getDB } from '@/lib/db/client';

export const runtime = 'edge';

export async function GET() {
  try {
    const db = getDB();

    // 1. Conteo total de estudiantes
    const userCountRes = await db.prepare(
      "SELECT COUNT(*) as total FROM usuarios WHERE rol = 'estudiante'"
    ).first() as { total: number } | null;
    const totalUsuarios = userCountRes?.total ?? 0;

    // 2. Conteo de inscripciones totales activas
    const inscripcionesCountRes = await db.prepare(
      "SELECT COUNT(*) as total FROM inscripciones"
    ).first() as { total: number } | null;
    const totalInscripciones = inscripcionesCountRes?.total ?? 0;

    // 3. Conteo de vínculos de horarios compartidos (conexiones sociales activas)
    const permisosCountRes = await db.prepare(
      "SELECT COUNT(*) as total FROM permisos_compartidos WHERE estado = 'activo'"
    ).first() as { total: number } | null;
    const totalVinculosSociales = permisosCountRes?.total ?? 0;

    // 4. Conteo de materias aprobadas registradas
    const aprobadasCountRes = await db.prepare(
      "SELECT COUNT(*) as total FROM situacion_academica WHERE estado = 'aprobada'"
    ).first() as { total: number } | null;
    const totalMateriasAprobadas = aprobadasCountRes?.total ?? 0;

    // 5. Total de comisiones y materias activas
    const comisionesCountRes = await db.prepare(
      "SELECT COUNT(*) as total FROM comisiones WHERE activa = 1"
    ).first() as { total: number } | null;
    const totalComisiones = comisionesCountRes?.total ?? 0;

    const materiasCountRes = await db.prepare(
      "SELECT COUNT(*) as total FROM materias WHERE activa = 1"
    ).first() as { total: number } | null;
    const totalMaterias = materiasCountRes?.total ?? 0;

    // 6. Distribución de estudiantes cursando por Nivel (1° a 5° año)
    const { results: rawNiveles } = await db.prepare(`
      SELECT m.nivel, COUNT(DISTINCT i.usuario_id) as estudiantes_activos
      FROM inscripciones i
      JOIN comisiones c ON i.comision_id = c.id
      JOIN materias m ON c.materia_id = m.id
      GROUP BY m.nivel
      ORDER BY m.nivel ASC
    `).all();

    const distribucionNiveles = [1, 2, 3, 4, 5].map((lvl) => {
      const found = (rawNiveles as any[])?.find((r) => r.nivel === lvl);
      return {
        nivel: lvl,
        nombre: `${lvl}° Año`,
        estudiantes: found ? Number(found.estudiantes_activos) : 0,
      };
    });

    // 7. Top 6 materias con mayor cantidad de inscripciones
    const { results: topMaterias } = await db.prepare(`
      SELECT m.id, m.nombre, m.nivel, COUNT(i.id) as inscritos
      FROM materias m
      JOIN comisiones c ON c.materia_id = m.id
      JOIN inscripciones i ON i.comision_id = c.id
      GROUP BY m.id
      ORDER BY inscritos DESC
      LIMIT 6
    `).all();

    // 8. Top 6 comisiones con mayor demanda
    const { results: topComisiones } = await db.prepare(`
      SELECT c.id, c.nombre as comision_nombre, m.nombre as materia_nombre, m.nivel, COUNT(i.id) as inscritos
      FROM comisiones c
      JOIN materias m ON c.materia_id = m.id
      JOIN inscripciones i ON i.comision_id = c.id
      GROUP BY c.id
      ORDER BY inscritos DESC
      LIMIT 6
    `).all();

    // 9. Promedio de materias por estudiante
    const promedioInscripcionesPorAlumno = totalUsuarios > 0 
      ? Number((totalInscripciones / totalUsuarios).toFixed(1)) 
      : 0;

    return NextResponse.json({
      metricasGenerales: {
        totalUsuarios,
        totalInscripciones,
        totalVinculosSociales,
        totalMateriasAprobadas,
        totalComisiones,
        totalMaterias,
        promedioInscripcionesPorAlumno,
      },
      distribucionNiveles,
      topMaterias: topMaterias || [],
      topComisiones: topComisiones || [],
      privacyNotice: "Estadísticas 100% agregadas y anónimas. No se exponen datos personales ni registros de identidad individual.",
    });
  } catch (error: any) {
    console.error("Error en admin/stats:", error);
    return NextResponse.json({ error: error.message || "Error al calcular estadísticas" }, { status: 500 });
  }
}
