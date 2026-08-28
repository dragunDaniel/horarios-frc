"use client";

import { useState, useEffect } from "react";
import HorizontalMap from "./HorizontalMap";
import SubjectGraph from "./SubjectGraph";

export default function DualAcademicoView() {
  const [view, setView] = useState<"map" | "graph">("map");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    fetch("/api/progress", { cache: "no-store" })
      .then(res => res.json())
      .then((data: any) => {
        if (data.materias && data.materias.length > 0) {
          const approved = data.materias.filter((m: any) => m.estado === "aprobada").length;
          const total = data.materias.length;
          setProgress(Math.round((approved / total) * 100));
        }
      })
      .catch(console.error);
  }, []);

  return (
    <div className="flex flex-col h-full bg-background relative pt-0 lg:pt-8">
      {/* Page Header & Controls */}
      <div className="px-0 lg:px-gutter pt-0 lg:pt-stack-md lg:pb-stack-sm flex flex-col lg:flex-row justify-end lg:justify-between items-start lg:items-end lg:border-b border-outline-variant gap-4">
        <div className="hidden lg:block">
          <h2 className="font-headline-lg font-bold tracking-tight mb-2 text-primary">Situación Académica</h2>
          <p className="text-on-surface-variant font-body-sm mb-4">Visualizá tu progreso y recorrido dentro del plan de estudios.</p>
          <div className="flex items-center gap-3">
            <div className="w-48 h-1.5 bg-surface-container rounded-full overflow-hidden border border-outline-variant hidden lg:block">
              <div 
                className="h-full bg-primary transition-all duration-1000 ease-out" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-widest">{progress}% Completado</span>
          </div>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 w-full h-full relative overflow-hidden">
        {view === "map" ? <HorizontalMap /> : <div className="p-0 lg:p-gutter h-full"><SubjectGraph /></div>}
      </div>

      {/* Floating Toggle View Mode */}
      <div className="absolute bottom-[80px] lg:bottom-10 left-1/2 -translate-x-1/2 z-30 flex bg-surface-container/90 backdrop-blur-sm p-1.5 rounded-full border border-outline-variant shadow-xl shadow-black/80">
        <button 
          onClick={() => setView("map")}
          className={`px-4 py-2 font-mono text-[11px] font-bold rounded-full transition-all flex items-center gap-2 ${view === 'map' ? 'bg-[#333] text-primary shadow-sm' : 'text-on-surface-variant hover:text-primary hover:bg-[#222]'}`}
        >
          Mapa
        </button>
        <button 
          onClick={() => setView("graph")}
          className={`px-4 py-2 font-mono text-[11px] font-bold rounded-full transition-all flex items-center gap-2 ${view === 'graph' ? 'bg-[#333] text-primary shadow-sm' : 'text-on-surface-variant hover:text-primary hover:bg-[#222]'}`}
        >
          Grafo
        </button>
      </div>
    </div>
  );
}
