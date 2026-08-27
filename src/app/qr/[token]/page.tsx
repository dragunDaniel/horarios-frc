import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDB } from "@/lib/db/client";

export const runtime = "edge";

export default async function QRRedemptionPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_token")?.value;

  // 1. Si no está logueado, lo mandamos al inicio
  if (!sessionToken) {
    redirect("/");
  }

  const currentUserId = sessionToken.replace("jwt_placeholder_id_", "");
  const db = getDB();

  try {
    // 2. Buscar el token en la base de datos
    const qrRecord = await db.prepare(`
      SELECT usuario_id, comparte_horario, comparte_situacion_academica, fecha_expiracion, estado
      FROM codigos_qr
      WHERE token = ?
    `).bind(token).first() as any;

    if (!qrRecord) {
      return <ErrorScreen message="El código QR no existe o es inválido." />;
    }

    if (qrRecord.estado !== 'pendiente') {
      return <ErrorScreen message="Este código QR ya fue utilizado o fue revocado." />;
    }

    const now = new Date().toISOString();
    if (qrRecord.fecha_expiracion < now) {
      return <ErrorScreen message="El código QR ha expirado." />;
    }

    // 3. Validar que no se esté escaneando su propio QR
    if (qrRecord.usuario_id.toString() === currentUserId) {
      return <ErrorScreen message="No puedes escanear tu propio código QR." />;
    }

    // 4. Crear o actualizar el permiso en la tabla permisos_compartidos
    // Primero revisamos si ya existía un permiso previo entre estos dos usuarios
    const existingPermiso = await db.prepare(`
      SELECT id FROM permisos_compartidos 
      WHERE usuario_otorga_id = ? AND usuario_recibe_id = ?
    `).bind(qrRecord.usuario_id, currentUserId).first() as any;

    if (existingPermiso) {
      // Actualizamos el permiso existente
      await db.prepare(`
        UPDATE permisos_compartidos
        SET comparte_horario = ?, comparte_situacion_academica = ?, estado = 'activo', fecha_otorgado = ?
        WHERE id = ?
      `).bind(
        qrRecord.comparte_horario, 
        qrRecord.comparte_situacion_academica, 
        now,
        existingPermiso.id
      ).run();
    } else {
      // Creamos un permiso nuevo
      await db.prepare(`
        INSERT INTO permisos_compartidos (usuario_otorga_id, usuario_recibe_id, comparte_horario, comparte_situacion_academica, estado, fecha_otorgado)
        VALUES (?, ?, ?, ?, 'activo', ?)
      `).bind(
        qrRecord.usuario_id, 
        currentUserId, 
        qrRecord.comparte_horario, 
        qrRecord.comparte_situacion_academica,
        now
      ).run();
    }

    // 5. Marcar el código QR como usado
    await db.prepare(`
      UPDATE codigos_qr SET estado = 'usado' WHERE token = ?
    `).bind(token).run();

  } catch (error) {
    console.error("Error al canjear QR:", error);
    return <ErrorScreen message="Hubo un error al procesar tu solicitud." />;
  }

  // 6. Redirigir al dashboard con un parámetro de éxito
  redirect("/dashboard/compartir?success=true");
}

import { XCircle } from "lucide-react";

function ErrorScreen({ message }: { message: string }) {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-surface">
      <div className="p-8 max-w-md w-full bg-surface-container border border-outline-variant rounded-xl text-center shadow-lg flex flex-col items-center">
        <XCircle className="w-12 h-12 text-error mb-4" />
        <h1 className="font-headline-sm text-2xl font-bold text-on-surface mb-2">Error de Acceso</h1>
        <p className="text-on-surface-variant mb-6">{message}</p>
        <a href="/dashboard" className="block w-full bg-primary text-on-primary font-bold py-2 rounded-lg hover:bg-primary/90 transition-colors text-center">
          Volver al Dashboard
        </a>
      </div>
    </div>
  );
}
