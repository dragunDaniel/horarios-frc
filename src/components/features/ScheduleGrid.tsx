"use client";

import { useEffect, useState } from "react";
import { Calendar, List, Clock, MapPin } from "lucide-react";

interface ScheduleBlock {
  materia: string;
  tipo: string;
  docente: string;
  aula_oficial: string;
  dia_semana: number;
  hora_inicio: string;
  hora_fin: string;
}

export default function ScheduleGrid() {
  const [blocks, setBlocks] = useState<ScheduleBlock[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    fetch("/api/schedule", { cache: "no-store" })
      .then(res => res.json())
      .then((data: any) => {
        if (Array.isArray(data)) {
          setBlocks(data);
        }
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  const getLeft = (dia: number) => {
    const colIndex = dia - 2; 
    return `${(colIndex * 14.285) + 14.285}%`;
  };

  const getTop = (hora: string) => {
    const [h, m] = hora.split(":").map(Number);
    const totalMinutes = (h - 8) * 60 + m;
    const percentage = (totalMinutes / (14 * 60)) * 100;
    return `${percentage}%`;
  };

  const getHeight = (inicio: string, fin: string) => {
    const [h1, m1] = inicio.split(":").map(Number);
    const [h2, m2] = fin.split(":").map(Number);
    const diffMinutes = (h2 * 60 + m2) - (h1 * 60 + m1);
    const percentage = (diffMinutes / (14 * 60)) * 100;
    return `${percentage}%`;
  };

  const mapDiaString = (dia: number) => {
    const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    return dias[dia - 1] || "";
  };

  return (
    <div className="w-full flex flex-col h-full bg-background pt-0 lg:pt-8 lg:px-0">
      {/* Controls Row */}
      <div className="px-0 lg:px-gutter flex justify-end lg:justify-between items-start lg:items-end lg:border-b border-[#333] lg:pb-stack-sm lg:mb-stack-md gap-4 absolute lg:relative top-2 lg:top-auto right-2 lg:right-auto z-20">
        <div className="hidden lg:block">
          <h1 className="font-headline-lg font-bold text-primary mb-2">Mi Horario</h1>
          <p className="font-body-sm text-on-surface-variant">Gestiona tus clases y laboratorios semanales.</p>
        </div>
        
        <div className="flex bg-[#111] p-1 rounded border border-[#333] shadow-md shadow-black/50">
          <button 
            onClick={() => setViewMode("grid")}
            className={`px-3 lg:px-4 py-1.5 font-mono text-[11px] rounded transition-colors flex items-center gap-2 ${viewMode === 'grid' ? 'bg-[#222] text-primary shadow-sm border border-[#444]' : 'text-on-surface-variant hover:text-primary border border-transparent'}`}
          >
            <Calendar className="w-3.5 h-3.5" /> <span className="hidden lg:inline">Grilla</span>
          </button>
          <button 
            onClick={() => setViewMode("list")}
            className={`px-3 lg:px-4 py-1.5 font-mono text-[11px] rounded transition-colors flex items-center gap-2 ${viewMode === 'list' ? 'bg-[#222] text-primary shadow-sm border border-[#444]' : 'text-on-surface-variant hover:text-primary border border-transparent'}`}
          >
            <List className="w-3.5 h-3.5" /> <span className="hidden lg:inline">Lista</span>
          </button>
        </div>
      </div>

      <div className="px-0 lg:px-gutter flex-1 h-full min-h-0 relative">
        {loading ? (
          <div className="flex h-64 items-center justify-center font-mono text-sm text-on-surface-variant bg-[#0a0a0a] border border-[#333] rounded-xl">
            Cargando horario...
          </div>
        ) : viewMode === "grid" ? (
          /* Schedule Grid View */
          <div className="bg-[#0a0a0a] lg:border border-[#333] lg:rounded-xl overflow-hidden shadow-lg shadow-black/20 overflow-x-auto hide-scrollbar h-full w-full absolute inset-0 lg:relative">
            <div className="min-w-[800px] h-full flex flex-col">
              <div className="grid grid-cols-7 border-b border-[#333] bg-[#111]">
                <div className="p-4 border-r border-[#333] text-center font-mono text-[10px] tracking-widest text-on-surface-variant uppercase">Hora</div>
                <div className="p-4 border-r border-[#333] text-center font-body-sm text-on-surface">Lunes</div>
                <div className="p-4 border-r border-[#333] text-center font-body-sm text-on-surface">Martes</div>
                <div className="p-4 border-r border-[#333] text-center font-body-sm text-on-surface">Miércoles</div>
                <div className="p-4 border-r border-[#333] text-center font-body-sm text-on-surface">Jueves</div>
                <div className="p-4 border-r border-[#333] text-center font-body-sm text-on-surface">Viernes</div>
                <div className="p-4 text-center font-body-sm text-on-surface">Sábado</div>
              </div>

              <div className="relative grid grid-cols-7 flex-1 min-h-[600px] overflow-y-auto hide-scrollbar">
                {/* Time Column */}
                <div className="border-r border-[#333] bg-[#0a0a0a] flex flex-col justify-between py-4 text-center font-mono text-[10px] tracking-widest text-on-surface-variant opacity-70">
                  <span>08:00</span><span>10:00</span><span>12:00</span><span>14:00</span>
                  <span>16:00</span><span>18:00</span><span>20:00</span><span>22:00</span>
                </div>

                {/* Days Columns Background */}
                <div className="border-r border-[#333] relative"></div>
                <div className="border-r border-[#333] relative"></div>
                <div className="border-r border-[#333] relative"></div>
                <div className="border-r border-[#333] relative"></div>
                <div className="border-r border-[#333] relative"></div>
                <div className="relative"></div>

                {blocks.map((block, idx) => (
                  <div 
                    key={idx}
                    className="absolute p-0.5"
                    style={{ 
                      left: getLeft(block.dia_semana), 
                      top: getTop(block.hora_inicio), 
                      width: '14.285%', 
                      height: getHeight(block.hora_inicio, block.hora_fin) 
                    }}
                  >
                    <div className="bg-[#111] border border-[#444] h-full rounded p-2 flex flex-col justify-between hover:bg-[#1a1a1a] hover:border-[#666] transition-colors cursor-pointer group shadow-sm">
                      <div>
                        <h3 className="font-semibold text-[11px] md:text-xs text-primary mb-1 leading-tight">{block.materia}</h3>
                        <p className="text-[9px] md:text-[10px] font-mono text-on-surface-variant truncate">{block.aula_oficial} • {block.hora_inicio}</p>
                      </div>
                      <span className="inline-block px-1.5 py-0.5 text-[9px] font-mono border border-[#333] bg-[#000] text-on-surface-variant rounded w-fit uppercase">
                        {block.tipo}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Schedule List View */
          <div className="flex flex-col gap-4">
            {blocks.length === 0 ? (
               <div className="p-8 text-center font-mono text-sm text-on-surface-variant bg-[#0a0a0a] border border-[#333] rounded-xl">
                 No hay materias inscriptas.
               </div>
            ) : (
              [2,3,4,5,6,7].map(diaNum => {
                const materiasDia = blocks.filter(b => b.dia_semana === diaNum).sort((a,b) => a.hora_inicio.localeCompare(b.hora_inicio));
                if (materiasDia.length === 0) return null;
                
                return (
                  <div key={diaNum} className="bg-[#0a0a0a] border border-[#333] rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="font-mono text-[10px] tracking-widest text-on-surface-variant mb-4 border-b border-[#333] pb-2 uppercase">
                      {mapDiaString(diaNum)}
                    </h3>
                    <div className="flex flex-col gap-3">
                      {materiasDia.map((block, idx) => (
                        <div key={idx} className="flex flex-col md:flex-row items-start md:items-center justify-between p-3 md:p-4 bg-[#111] border border-[#222] rounded-lg hover:border-[#444] transition-colors gap-3">
                          <div className="flex-1 w-full">
                            <h4 className="font-bold text-primary font-body-sm mb-1">{block.materia}</h4>
                            <p className="text-[11px] font-mono text-on-surface-variant truncate">{block.docente}</p>
                          </div>
                          <div className="flex flex-wrap md:flex-nowrap gap-2 w-full md:w-auto">
                            <span className="flex items-center gap-1.5 font-mono text-[11px] text-primary bg-[#000] py-1 px-2.5 rounded border border-[#333]">
                              <Clock className="w-3.5 h-3.5" /> {block.hora_inicio} - {block.hora_fin}
                            </span>
                            <span className="flex items-center gap-1.5 font-mono text-[11px] text-primary bg-[#000] py-1 px-2.5 rounded border border-[#333]">
                              <MapPin className="w-3.5 h-3.5" /> 
                              <span className="truncate max-w-[120px]">{block.aula_oficial}</span>
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}
