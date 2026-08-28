import { NextRequest, NextResponse } from "next/server";
import { getDB } from "@/lib/db/client";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const sessionToken = req.cookies.get("session_token")?.value;
  if (!sessionToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  
  const userId = sessionToken.replace("jwt_placeholder_id_", "");

  try {
    const db = getDB();
    const query = `
      SELECT 
        nombre_visible, 
        foto_url, 
        legajo
      FROM usuarios 
      WHERE id = ?
    `;
    const result = await db.prepare(query).bind(userId).first();

    if (!result) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const sessionToken = req.cookies.get("session_token")?.value;
  if (!sessionToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  
  const userId = sessionToken.replace("jwt_placeholder_id_", "");

  try {
    const body = await req.json() as { nombre_visible?: string; foto_url?: string };
    const { nombre_visible, foto_url } = body;
    
    if (!nombre_visible) {
      return NextResponse.json({ error: "nombre_visible is required" }, { status: 400 });
    }

    const db = getDB();
    const query = `
      UPDATE usuarios 
      SET nombre_visible = ?, foto_url = ?
      WHERE id = ?
    `;
    await db.prepare(query).bind(nombre_visible, foto_url || null, userId).run();

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
