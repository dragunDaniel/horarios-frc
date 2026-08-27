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
      <div className="px-0 lg:px-gutter pt-0 lg:pt-stack-md lg:pb-stack-sm flex flex-col lg:flex-row justify-end lg:justify-between items-start lg:items-end lg:border-b border-[#333] gap-4 absolute lg:relative top-2 lg:top-auto right-2 lg:right-auto z-20">
        <div className="hidden lg:block">
          <h2 className="font-headline-lg font-bold tracking-tight mb-2 text-primary">Situación Académica</h2>
          <p className="text-on-surface-variant font-body-sm mb-4">Visualizá tu progreso y recorrido dentro del plan de estudios.</p>
          <div className="flex items-center gap-3">
            <div className="w-48 h-1.5 bg-[#111] rounded-full overflow-hidden border border-[#333] hidden lg:block">
              <div 
                className="h-full bg-primary transition-all duration-1000 ease-out" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-widest">{progress}% Completado</span>
          </div>
        </div>
        
        {/* Toggle */}
        <div className="flex bg-[#111] p-1 rounded border border-[#333] shadow-md shadow-black/50">
          <button 
            onClick={() => setView("map")}
            className={`px-3 lg:px-4 py-1.5 font-mono text-[11px] rounded transition-colors ${view === "map" ? "bg-[#222] text-primary shadow-sm border border-[#444]" : "text-on-surface-variant hover:text-primary border border-transparent"}`}
          >
            Mapa
          </button>
          <button 
            onClick={() => setView("graph")}
            className={`px-3 lg:px-4 py-1.5 font-mono text-[11px] rounded transition-colors ${view === "graph" ? "bg-[#222] text-primary shadow-sm border border-[#444]" : "text-on-surface-variant hover:text-primary border border-transparent"}`}
          >
            Grafo
          </button>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 w-full h-full relative overflow-hidden">
        {view === "map" ? <HorizontalMap /> : <div className="p-0 lg:p-gutter h-full"><SubjectGraph /></div>}
      </div>
    </div>
  );
}
