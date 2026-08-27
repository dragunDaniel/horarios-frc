import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDB } from "@/lib/db/client";
import OnboardingForm from "./OnboardingForm";

export const runtime = "edge";

export default async function OnboardingPage() {
  const cookieStore = await cookies();
  const onboardingCookie = cookieStore.get("onboarding_data");

  if (!onboardingCookie) {
    redirect("/"); // Si no hay flujo OAuth en curso, mandarlo a la landing page
  }

  const googleData = JSON.parse(onboardingCookie.value);
  const db = getDB();
  
  let planes: any[] = [];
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
    <main className="flex min-h-screen bg-background">
      {/* Mitad Izquierda: Contenedor Gráfico (Para la imagen) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-surface-container-low items-center justify-center p-12 overflow-hidden border-r border-outline-variant">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(61, 139, 255, 0.4) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(250, 204, 21, 0.2) 0%, transparent 50%)' }}></div>
        
        <div className="relative z-10 w-full max-w-lg text-center flex flex-col items-center">
          <div className="w-[300px] h-[300px] bg-surface-container-high rounded-full border-4 border-outline-variant/30 flex items-center justify-center mb-10 shadow-2xl overflow-hidden relative">
            <p className="text-on-surface-variant/50 font-bold text-sm text-center px-8 z-10">
              [Espacio reservado para Imagen/Ilustración]
            </p>
            {/* Aquí puedes reemplazar el div superior por tu <img> */}
          </div>
          <h2 className="font-headline-md text-4xl font-bold text-on-surface mb-4">Bienvenido a la FRC</h2>
          <p className="font-body-md text-lg text-on-surface-variant">Gestiona tus horarios, analiza tu progreso y comparte tu situación académica con tus compañeros de forma inteligente.</p>
        </div>
      </div>

      {/* Mitad Derecha: Formulario */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="font-headline-md text-3xl font-bold text-on-surface mb-2">Completar Registro</h1>
            <p className="text-on-surface-variant font-body-md">
              Hola, <span className="font-bold text-primary">{googleData?.name?.split(' ')[0] || 'Estudiante'}</span>. 
              Necesitamos un par de datos finales para configurar tu cuenta.
            </p>
          </div>
          
          {planes.length === 0 ? (
            <div className="bg-error/10 text-error p-4 rounded-lg font-bold border border-error/20">
              Error: No hay planes cargados en la base de datos. Asegúrate de haber ejecutado el seed.
            </div>
          ) : (
            <OnboardingForm googleData={googleData} planes={planes} />
          )}
        </div>
      </div>
    </main>
  );
}
