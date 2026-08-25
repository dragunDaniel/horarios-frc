import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import SubjectGraph from "@/components/features/SubjectGraph";

export const runtime = "edge";

export default async function AcademicProgressPage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_token");

  if (!sessionToken) {
    redirect("/");
  }

  return (
    <main className="p-10 max-w-7xl mx-auto font-body-md flex flex-col h-[calc(100vh-2rem)]">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h2 className="font-headline-md text-3xl font-bold text-on-surface">Plan de Estudios</h2>
          <p className="text-on-surface-variant mt-1">Ingeniería en Sistemas de Información (Plan 2023)</p>
        </div>
        
        {/* Chips de filtro */}
        <div className="flex flex-wrap gap-2">
          <button className="px-4 py-1.5 rounded-full border border-primary text-primary text-sm font-semibold bg-primary/10 hover:bg-primary/20 transition-colors">Todos</button>
          <button className="px-4 py-1.5 rounded-full border border-outline-variant text-on-surface-variant text-sm font-semibold hover:bg-surface-container-high transition-colors">Año 1</button>
          <button className="px-4 py-1.5 rounded-full border border-outline-variant text-on-surface-variant text-sm font-semibold hover:bg-surface-container-high transition-colors">Año 2</button>
          <button className="px-4 py-1.5 rounded-full border border-outline-variant text-on-surface-variant text-sm font-semibold hover:bg-surface-container-high transition-colors">Año 3</button>
          <button className="px-4 py-1.5 rounded-full border border-outline-variant text-on-surface-variant text-sm font-semibold hover:bg-surface-container-high transition-colors">Año 4</button>
          <button className="px-4 py-1.5 rounded-full border border-outline-variant text-on-surface-variant text-sm font-semibold hover:bg-surface-container-high transition-colors">Año 5</button>
        </div>
      </div>

      {/* Graph Area */}
      <div className="flex-1 w-full relative">
        <SubjectGraph />
      </div>
    </main>
  );
}
