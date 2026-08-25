import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getRequestContext } from "@cloudflare/next-on-pages";
import OnboardingForm from "./OnboardingForm";

export const runtime = "edge";

export default async function OnboardingPage() {
  const cookieStore = await cookies();
  const onboardingCookie = cookieStore.get("onboarding_data");

  if (!onboardingCookie) {
    redirect("/"); // Si no hay flujo OAuth en curso, mandarlo a la landing page
  }

  const googleData = JSON.parse(onboardingCookie.value);

  let env;
  try {
    env = getRequestContext().env as any;
  } catch (e) {
    env = process.env as any;
  }
  
  const db = env.DB;
  
  let planes = [];
  try {
    // Obtenemos los planes activos desde D1
    const { results } = await db.prepare(
      "SELECT p.id, p.nombre as plan_nombre, c.nombre as carrera_nombre FROM planes_estudio p JOIN carreras c ON p.carrera_id = c.id"
    ).all();
    planes = results;
  } catch (error) {
    console.error("No se pudieron cargar los planes", error);
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold mb-2 text-center text-gray-800">Completar Registro</h1>
        <p className="text-sm text-gray-600 mb-6 text-center">
          ¡Hola! Necesitamos un par de datos para configurar tu cuenta académica.
        </p>
        
        {planes.length === 0 ? (
          <div className="text-red-500 text-sm mb-4">Error: No hay planes cargados en la base de datos (Falta Seed).</div>
        ) : (
          <OnboardingForm 
            googleData={googleData} 
            planes={planes} 
          />
        )}
      </div>
    </main>
  );
}
