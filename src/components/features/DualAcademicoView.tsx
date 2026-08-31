"use client";

import { useState } from "react";
import HorizontalMap from "./HorizontalMap";
import SubjectGraph from "./SubjectGraph";
import { BookOpen, Network } from "lucide-react";

export default function DualAcademicoView() {
  const [view, setView] = useState<"map" | "graph">("map");

  return (
    <div className="flex flex-col h-full bg-background relative pt-0 lg:pt-4">
      {/* Main Area */}
      <div className="flex-1 w-full h-full relative overflow-hidden">
        {view === "map" ? (
          <HorizontalMap />
        ) : (
          <div className="p-0 lg:p-gutter h-full">
            <SubjectGraph />
          </div>
        )}
      </div>

      {/* Floating Toggle View Mode */}
      <div className="absolute bottom-[84px] lg:bottom-8 left-1/2 -translate-x-1/2 z-30 flex bg-surface-container/90 backdrop-blur-md p-1.5 rounded-full border border-outline-variant shadow-xl shadow-black/30">
        <button 
          onClick={() => setView("map")}
          className={`px-4 py-2 font-mono text-xs font-bold rounded-full transition-all flex items-center gap-2 ${
            view === 'map' 
              ? 'bg-primary text-background shadow-md' 
              : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-high'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Plan</span>
        </button>
        <button 
          onClick={() => setView("graph")}
          className={`px-4 py-2 font-mono text-xs font-bold rounded-full transition-all flex items-center gap-2 ${
            view === 'graph' 
              ? 'bg-primary text-background shadow-md' 
              : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-high'
          }`}
        >
          <Network className="w-3.5 h-3.5" />
          <span>Grafo</span>
        </button>
      </div>
    </div>
  );
}
