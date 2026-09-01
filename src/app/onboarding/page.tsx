import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDB } from "@/lib/db/client";
import OnboardingForm from "./OnboardingForm";
import { Calendar, GraduationCap, Sparkles, TrendingUp } from "lucide-react";

export const runtime = "edge";

export default async function OnboardingPage() {
  const cookieStore = await cookies();
  const onboardingCookie = cookieStore.get("onboarding_data");

  if (!onboardingCookie) {
    redirect("/"); // Si no hay flujo OAuth en curso, mandarlo a la landing page
  }

  let googleData = null;
  try {
    googleData = JSON.parse(onboardingCookie.value);
  } catch (e) {
    redirect("/");
  }

  const db = getDB();
  let planes: any[] = [];
  try {
    const { results } = await db.prepare(
      "SELECT p.id, p.nombre as plan_nombre, c.nombre as carrera_nombre FROM planes_estudio p JOIN carreras c ON p.carrera_id = c.id"
    ).all();
    planes = results;
  } catch (error) {
    console.error("No se pudieron cargar los planes", error);
  }

  return (
    <main className="flex min-h-screen bg-background text-on-surface">
      {/* Left Column (Desktop Hero) */}
      <div className="hidden lg:flex lg:w-5/12 relative bg-surface-container-lowest items-center justify-center p-12 overflow-hidden border-r border-outline-variant">
        <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/20 via-indigo-500/10 to-transparent" />
        
        <div className="relative z-10 w-full max-w-sm flex flex-col items-center text-center space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/25">
            <GraduationCap className="w-10 h-10" />
          </div>

          <div>
            <h2 className="font-headline-md text-3xl font-bold text-on-surface mb-2">
              Horarios FRC
            </h2>
            <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed">
              La plataforma inteligente para gestionar tus horarios de cursado, materias electivas del Plan 2023 y correlatividades.
            </p>
          </div>

          <div className="w-full space-y-2.5 pt-4 text-left font-mono text-xs text-on-surface-variant">
            <div className="p-3 rounded-2xl bg-surface-container border border-outline-variant/60 flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-primary shrink-0" />
              <span>Configura tu estado académico en 1 clic</span>
            </div>
            <div className="p-3 rounded-2xl bg-surface-container border border-outline-variant/60 flex items-center gap-3">
              <Calendar className="w-4 h-4 text-primary shrink-0" />
              <span>Arma tu horario semanal con docentes y aulas</span>
            </div>
            <div className="p-3 rounded-2xl bg-surface-container border border-outline-variant/60 flex items-center gap-3">
              <TrendingUp className="w-4 h-4 text-primary shrink-0" />
              <span>Calcula tu avance oficial con créditos electivos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column (Form Wizard) */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-4 sm:p-8 lg:p-12 overflow-y-auto">
        <div className="w-full max-w-lg py-6">
          {planes.length === 0 ? (
            <div className="bg-error/10 text-error p-4 rounded-2xl font-bold border border-error/20 text-center">
              Error: No hay planes cargados en la base de datos.
            </div>
          ) : (
            <OnboardingForm googleData={googleData} planes={planes} />
          )}
        </div>
      </div>
    </main>
  );
}
