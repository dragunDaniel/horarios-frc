import { NextRequest, NextResponse } from "next/server";
import { getDB } from "@/lib/db/client";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const sessionToken = req.cookies.get("session_token")?.value;
  if (!sessionToken) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = sessionToken.replace("jwt_placeholder_id_", "");

  try {
    const { permiso_id } = (await req.json()) as any;
    const db = getDB();
    
    // Revocar (borrado lógico) solo si pertenece al usuario que otorga
    await db.prepare(`
      UPDATE permisos_compartidos 
      SET estado = 'revocado' 
      WHERE id = ? AND usuario_otorga_id = ?
    `).bind(permiso_id, userId).run();

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
