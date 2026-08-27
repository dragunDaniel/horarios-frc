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
    <div className="flex flex-col h-full bg-background relative pt-4 md:pt-8">
      {/* Page Header & Controls */}
      <div className="px-gutter pt-stack-md pb-stack-sm flex flex-col md:flex-row justify-between items-start md:items-end border-b border-[#333] gap-4">
        <div>
          <h2 className="font-headline-lg font-bold tracking-tight mb-2 text-primary">Situación Académica</h2>
          <p className="text-on-surface-variant font-body-sm mb-4">Visualizá tu progreso y recorrido dentro del plan de estudios.</p>
          <div className="flex items-center gap-3">
            <div className="w-48 h-1.5 bg-[#111] rounded-full overflow-hidden border border-[#333] hidden md:block">
              <div 
                className="h-full bg-primary transition-all duration-1000 ease-out" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-widest">{progress}% Completado</span>
          </div>
        </div>
        
        {/* Toggle */}
        <div className="flex bg-[#111] p-1 rounded border border-[#333] self-start md:self-auto">
          <button 
            onClick={() => setView("map")}
            className={`px-4 py-1.5 font-mono text-[11px] rounded transition-colors ${view === "map" ? "bg-[#222] text-primary shadow-sm border border-[#444]" : "text-on-surface-variant hover:text-primary border border-transparent"}`}
          >
            Vista Mapa
          </button>
          <button 
            onClick={() => setView("graph")}
            className={`px-4 py-1.5 font-mono text-[11px] rounded transition-colors ${view === "graph" ? "bg-[#222] text-primary shadow-sm border border-[#444]" : "text-on-surface-variant hover:text-primary border border-transparent"}`}
          >
            Vista Grafo
          </button>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 w-full relative overflow-hidden">
        {view === "map" ? <HorizontalMap /> : <div className="p-gutter h-full"><SubjectGraph /></div>}
      </div>
    </div>
  );
}
