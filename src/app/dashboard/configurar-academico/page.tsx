"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, Hourglass, Lock } from "lucide-react";
import { AcademicPlanSkeleton } from "@/components/ui/LoadingState";

export default function ConfigurarAcademicoPage() {
  const [materias, setMaterias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Reutilizamos el endpoint que hicimos para SubjectGraph
  useEffect(() => {
    fetch("/api/progress")
      .then(res => res.json())
      .then((data: any) => {
        if (data.materias) {
          setMaterias(data.materias);
        }
        setLoading(false);
      });
  }, []);
  const router = useRouter();
  
  const handleUpdate = async (materia_id: number, estado: string) => {
    // Actualización optimista
    setMaterias(prev => prev.map(m => m.id === materia_id ? { ...m, estado } : m));

    await fetch("/api/progress/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ materia_id, estado })
    });
    
    // Forzar a Next.js a purgar el caché del router en el cliente
    // para que cuando volvamos al dashboard, el grafo se recargue con fetch
    router.refresh();
  };

  const handleUpdateNivel = async (nivel: number, estado: string) => {
    // Optimistic update: Only update obligatorias when batch approving a year
    setMaterias(prev => prev.map(m => (m.nivel === nivel && m.tipo !== 'electiva') ? { ...m, estado } : m));

    const materia_ids = materias.filter(m => m.nivel === nivel && m.tipo !== 'electiva').map(m => m.id);
    await fetch("/api/progress/update-batch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ materia_ids, estado })
    });
    
    router.refresh();
  };

  // Agrupar por nivel
  const niveles = Array.from(new Set(materias.map(m => m.nivel))).sort();

  const getStatusButtonClass = (currentStatus: string, targetStatus: string) => {
    const isSelected = currentStatus === targetStatus;
    const base = "flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-bold transition-colors border w-full sm:w-auto";
    
    if (!isSelected) return `${base} border-transparent text-on-surface-variant hover:bg-surface-container-highest`;

    switch (targetStatus) {
      case 'aprobada': return `${base} bg-green-500/10 border-green-500/40 text-green-700 dark:bg-green-400/20 dark:border-green-400 dark:text-green-400`;
      case 'regular': return `${base} bg-yellow-500/10 border-yellow-500/40 text-yellow-700 dark:bg-yellow-400/20 dark:border-yellow-400 dark:text-yellow-400`;
      case 'cursando': return `${base} bg-blue-500/10 border-blue-500/40 text-blue-700 dark:bg-blue-400/20 dark:border-blue-400 dark:text-blue-400`;
      default: return `${base} bg-surface-container-highest border-outline-variant text-on-surface`;
    }
  };

  return (
    <div className="max-w-5xl mx-auto min-h-screen flex flex-col p-10 pb-20 pt-10">
      <div className="mb-8 shrink-0">
        <h1 className="font-headline-md text-3xl font-bold text-on-surface mb-2">Estado Académico</h1>
        <p className="font-body-md text-on-surface-variant">Actualiza el estado de tus materias para reflejarlos en tu grafo.</p>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 sm:pr-4 space-y-6 sm:space-y-8">
        {loading ? (
          <AcademicPlanSkeleton />
        ) : (
          niveles.map(nivel => {
            const materiasNivel = materias.filter(m => m.nivel === nivel);
            return (
              <details key={nivel} open={nivel === 1} className="group bg-surface-container border border-outline-variant rounded-xl overflow-hidden shadow-sm shadow-black/20">
                <summary className="list-none cursor-pointer bg-surface-container-high px-6 py-4 border-b border-outline-variant flex justify-between items-center select-none hover:bg-surface-container-highest transition-colors">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-on-surface-variant transition-transform group-open:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <h3 className="font-bold text-lg text-primary">Nivel {nivel}</h3>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.preventDefault(); // Evita que se cierre/abra el detail al clickear el botón
                      handleUpdateNivel(nivel, 'aprobada');
                    }}
                    className="text-[10px] sm:text-xs bg-[#4ade80]/10 text-[#4ade80] px-3 py-1.5 rounded font-bold hover:bg-[#4ade80]/20 transition-colors border border-[#4ade80]/30"
                  >
                    Marcar Obligatorias Aprobadas
                  </button>
                </summary>
                <div className="divide-y divide-outline-variant/50">
                  {materiasNivel.map(m => (
                    <div key={m.id} className="p-4 sm:p-6 flex flex-col xl:flex-row xl:items-center justify-between hover:bg-surface-container-high/50 transition-colors gap-4">
                      <div className="shrink-0 mb-2 xl:mb-0">
                        <h4 className="font-bold text-on-surface text-base sm:text-lg">{m.nombre}</h4>
                        <div className="flex gap-2 text-xs text-on-surface-variant mt-1 flex-wrap">
                          {m.codigo ? (
                            <span className="bg-surface-container-lowest border border-outline-variant/50 px-2 py-0.5 rounded">Cód: {m.codigo}</span>
                          ) : null}
                          {m.tipo === 'electiva' ? (
                            <span className="bg-purple-500/15 text-purple-600 dark:text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded font-bold">
                              Electiva • +{m.creditos || 3} cr
                            </span>
                          ) : (
                            <span className="bg-surface-container-lowest border border-outline-variant/50 px-2 py-0.5 rounded">{m.modalidad === 'A' ? 'Anual' : 'Cuatrimestral'}</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 bg-surface-container-lowest p-2 rounded-lg border border-outline-variant/50 shrink-0">
                        <button 
                          onClick={() => handleUpdate(m.id, 'aprobada')}
                          className={getStatusButtonClass(m.estado, 'aprobada')}
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" /> Aprobada
                        </button>
                        <button 
                          onClick={() => handleUpdate(m.id, 'regular')}
                          className={getStatusButtonClass(m.estado, 'regular')}
                        >
                          <Hourglass className="w-4 h-4 shrink-0" /> Regular
                        </button>
                        <button 
                          onClick={() => handleUpdate(m.id, 'cursando')}
                          className={getStatusButtonClass(m.estado, 'cursando')}
                        >
                          <Clock className="w-4 h-4 shrink-0" /> Cursando
                        </button>
                        <button 
                          onClick={() => handleUpdate(m.id, 'pendiente')}
                          className={getStatusButtonClass(m.estado, 'pendiente')}
                        >
                          <Lock className="w-4 h-4 shrink-0" /> Pendiente
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </details>
            );
          })
        )}
      </div>
    </div>
  );
}
