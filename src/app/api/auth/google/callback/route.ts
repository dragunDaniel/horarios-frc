import { NextRequest, NextResponse } from "next/server";
import { getRequestContext } from "@cloudflare/next-on-pages";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  
  // 1. Validar el parámetro state para prevenir ataques CSRF
  const storedState = req.cookies.get("oauth_state")?.value;
  if (!code || !state || !storedState || state !== storedState) {
    return NextResponse.redirect(new URL("/?error=invalid_state", req.url));
  }

  // 2. Extraer variables de entorno (Bindings de Cloudflare)
  let env: CloudflareEnv;
  try {
    env = getRequestContext().env as CloudflareEnv;
  } catch (e) {
    // Fallback para entorno de desarrollo local con 'next dev'
    env = process.env as unknown as CloudflareEnv;
  }

  const clientId = env.GOOGLE_CLIENT_ID;
  const clientSecret = env.GOOGLE_CLIENT_SECRET;
  
  // 3. Intercambiar el Authorization Code por el Access Token
  const redirectUri = new URL("/api/auth/google/callback", req.url).toString();
  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });

  const tokens = await tokenResponse.json() as any;
  if (!tokens.access_token) {
    return NextResponse.redirect(new URL("/?error=oauth_failed", req.url));
  }

  // 4. Obtener información del perfil del usuario en Google
  const userResponse = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
    headers: { Authorization: `Bearer ${tokens.access_token}` },
  });
  const googleUser = await userResponse.json() as any;
  const googleId = googleUser.id;
  const email = googleUser.email;
  const picture = googleUser.picture;

  // 5. Interactuar con D1 nativamente utilizando la query tipada
  const db = env.DB;
  
  // Buscamos si el usuario ya existe en nuestra base de datos
  const userResult = await db.prepare("SELECT id, rol FROM usuarios WHERE google_id = ?")
                             .bind(googleId)
                             .first() as any;

  let response: NextResponse;

  if (userResult) {
    // Escenario A: El usuario ya está registrado
    response = NextResponse.redirect(new URL("/dashboard", req.url));
    
    // TODO: Firmar un JWT real con env.SESSION_SECRET usando Web Crypto API u oslo
    response.cookies.set("session_token", `jwt_placeholder_id_${userResult.id}`, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7 // 1 semana
    });
  } else {
    // Escenario B: Usuario NUEVO.
    // Según nuestro esquema, 'usuarios' requiere 'legajo' y 'plan_id' obligatorios (NOT NULL).
    // Como no podemos insertarlo aún, lo redirigimos a una pantalla de Onboarding.
    response = NextResponse.redirect(new URL("/onboarding", req.url));
    
    // Almacenamos temporalmente los datos provistos por Google en una cookie para 
    // que el frontend de Onboarding pueda leerlos y enviarlos en el paso final.
    const tempOnboardingData = JSON.stringify({ googleId, email, picture });
    
    // TODO: En producción, esto debe estar cifrado (JWE) para evitar su manipulación.
    response.cookies.set("onboarding_data", tempOnboardingData, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 30 // 30 minutos
    });
  }

  // Limpiamos la cookie de estado OAuth ya que solo es de un solo uso
  response.cookies.delete("oauth_state");
  
  return response;
}
