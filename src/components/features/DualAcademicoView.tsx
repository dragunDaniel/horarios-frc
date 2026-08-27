"use client";

import { useState } from "react";
import HorizontalMap from "./HorizontalMap";
import SubjectGraph from "./SubjectGraph";

export default function DualAcademicoView() {
  const [view, setView] = useState<"map" | "graph">("map");

  return (
    <div className="flex flex-col h-full bg-background relative pt-4 md:pt-8">
      {/* Page Header & Controls */}
      <div className="px-gutter pt-stack-md pb-stack-sm flex flex-col md:flex-row justify-between items-start md:items-end border-b border-[#333] gap-4">
        <div>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight mb-2 text-primary">Mapa académico</h2>
          <p className="text-on-surface-variant font-body-sm text-body-sm mb-4">Visualizá tu progreso y recorrido dentro del plan de estudios.</p>
          <div className="flex items-center gap-4">
            <div className="progress-bar-bg hidden md:block">
              <div className="progress-bar-fill"></div>
            </div>
            <span className="font-mono text-[11px] text-on-surface-variant">Progreso estimado</span>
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
