"use client";

import { useState } from "react";
import HorizontalMap from "./HorizontalMap";
import SubjectGraph from "./SubjectGraph";
import { BookOpen, Network, Sparkles } from "lucide-react";

export default function DualAcademicoView() {
  const [view, setView] = useState<"graph" | "map">("graph");

  return (
    <div className="flex flex-col h-full bg-background relative select-none">
      {/* Top Header Controls */}
      <div className="px-3 sm:px-4 lg:px-6 pt-2 landscape:pt-1 pb-2 landscape:pb-1 border-b border-slate-200/80 dark:border-slate-800/80 bg-surface/80 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-2 landscape:gap-1.5 shrink-0 z-20">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">
              Plan 2023 · UTN FRC
            </span>
          </div>
          <h1 className="font-headline-md text-base sm:text-xl font-bold text-on-surface leading-tight">
            {view === "graph" ? "Árbol Dinámico de Correlativas" : "Avance Académico y Materias"}
          </h1>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex bg-surface-container p-1 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-inner self-start sm:self-auto">
          <button 
            onClick={() => setView("graph")}
            className={`px-3.5 py-1.5 font-mono text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
              view === 'graph' 
                ? 'bg-primary text-white shadow-md shadow-blue-500/20' 
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>Grafo Interactivo</span>
          </button>
          <button 
            onClick={() => setView("map")}
            className={`px-3.5 py-1.5 font-mono text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
              view === 'map' 
                ? 'bg-primary text-white shadow-md shadow-blue-500/20' 
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Lista de Materias</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 w-full h-full relative overflow-hidden">
        {view === "map" ? (
          <HorizontalMap />
        ) : (
          <div className="w-full h-full">
            <SubjectGraph />
          </div>
        )}
      </div>
    </div>
  );
}

