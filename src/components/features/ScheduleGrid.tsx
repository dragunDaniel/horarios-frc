"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin, List } from "lucide-react";
import { getSubjectColor, getSubjectBorderColor } from "@/lib/colors";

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
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    fetch('/api/schedule')
      .then(r => r.json())
      .then((data: any) => {
        if (!data.error) setBlocks(data);
        setLoading(false);
      })
      .catch(e => {
        console.error(e);
        setLoading(false);
      });
  }, []);

  const getTop = (timeStr: string) => {
    const [h, m] = timeStr.split(':').map(Number);
    const startHour = 8;
    const pxPerHour = 60; // aprox 60px por hora (ajustable)
    return `${(h - startHour + m/60) * pxPerHour}px`;
  };

  const getHeight = (startStr: string, endStr: string) => {
    const [h1, m1] = startStr.split(':').map(Number);
    const [h2, m2] = endStr.split(':').map(Number);
    const diffHours = (h2 + m2/60) - (h1 + m1/60);
    return `${diffHours * 60}px`;
  };

  const getLeft = (dia: number) => {
    // 2=Lunes, ..., 7=Sábado
    const dayIndex = dia - 1; // 1 to 6
    return `${dayIndex * 14.285}%`;
  };

  const mapDiaString = (diaNum: number) => {
    const dias = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
    return dias[diaNum - 1] || '';
  };

  return (
      <div className="flex flex-col h-[calc(100dvh-64px)] lg:h-[calc(100vh-64px)] overflow-hidden relative">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 lg:pb-8 px-gutter lg:px-0 gap-4">
          <div className="hidden lg:block">
            <h1 className="font-headline-lg font-bold text-primary mb-2">Mi Horario</h1>
            <p className="font-body-sm text-on-surface-variant">Gestiona tus clases y laboratorios semanales.</p>
          </div>
          
          {/* Toggle View Mode */}
          <div className="flex bg-surface-container backdrop-blur-sm p-1 rounded-lg border border-outline-variant shadow-sm w-full lg:w-auto">
            <button 
              onClick={() => setViewMode("grid")}
              className={`flex-1 lg:flex-none px-4 py-2 font-mono text-[11px] font-bold rounded transition-all flex items-center justify-center gap-2 ${viewMode === 'grid' ? 'bg-surface-variant text-primary shadow-sm' : 'text-on-surface-variant hover:text-primary hover:bg-surface-variant/50'}`}
            >
              <Calendar className="w-4 h-4" /> <span className="">Grilla</span>
            </button>
            <button 
              onClick={() => setViewMode("list")}
              className={`flex-1 lg:flex-none px-4 py-2 font-mono text-[11px] font-bold rounded transition-all flex items-center justify-center gap-2 ${viewMode === 'list' ? 'bg-surface-variant text-primary shadow-sm' : 'text-on-surface-variant hover:text-primary hover:bg-surface-variant/50'}`}
            >
              <List className="w-4 h-4" /> <span className="">Lista</span>
            </button>
          </div>
        </div>
  
        <div className="px-0 lg:px-gutter flex-1 h-full min-h-0 relative">
          {loading ? (
            <div className="flex h-64 items-center justify-center font-mono text-sm text-on-surface-variant bg-surface-container-lowest border border-outline-variant rounded-xl">
              Cargando horario...
            </div>
          ) : viewMode === "grid" ? (
            /* Schedule Grid View */
            <div className="bg-surface-container-lowest lg:border border-outline-variant lg:rounded-xl overflow-hidden shadow-lg shadow-black/20 overflow-x-auto hide-scrollbar h-full w-full absolute inset-0 lg:relative">
              <div className="min-w-[800px] h-full flex flex-col">
                <div className="grid grid-cols-7 border-b border-outline-variant bg-surface-container z-20 sticky top-0">
                  <div className="p-4 border-r border-outline-variant text-center font-mono text-[10px] tracking-widest text-on-surface-variant uppercase bg-surface-container">Hora</div>
                  <div className="p-4 border-r border-outline-variant text-center font-body-sm text-on-surface bg-surface-container">Lunes</div>
                  <div className="p-4 border-r border-outline-variant text-center font-body-sm text-on-surface bg-surface-container">Martes</div>
                  <div className="p-4 border-r border-outline-variant text-center font-body-sm text-on-surface bg-surface-container">Miércoles</div>
                  <div className="p-4 border-r border-outline-variant text-center font-body-sm text-on-surface bg-surface-container">Jueves</div>
                  <div className="p-4 border-r border-outline-variant text-center font-body-sm text-on-surface bg-surface-container">Viernes</div>
                  <div className="p-4 text-center font-body-sm text-on-surface bg-surface-container">Sábado</div>
                </div>
  
                <div className="flex-1 overflow-y-auto hide-scrollbar">
                  <div className="relative grid grid-cols-7 min-w-[800px] h-[960px] pb-32">
                    {/* Horizontal grid lines */}
                    {Array.from({length: 16}).map((_, i) => (
                      <div key={`hl-${i}`} className="absolute w-full border-t border-outline-variant/30 pointer-events-none" style={{ top: `${i * 60}px`, left: 0 }}></div>
                    ))}

                    {/* Time Column */}
                    <div className="border-r border-outline-variant bg-surface-container-lowest relative font-mono text-[10px] tracking-widest text-on-surface-variant opacity-70">
                      {Array.from({length: 16}).map((_, i) => (
                        <div key={`time-${i}`} className="absolute w-full text-center" style={{ top: `${(i * 60) - 6}px` }}>
                          {String(i + 8).padStart(2, '0')}:00
                        </div>
                      ))}
                    </div>
  
                    {/* Days Columns Background */}
                    <div className="border-r border-outline-variant relative"></div>
                    <div className="border-r border-outline-variant relative"></div>
                    <div className="border-r border-outline-variant relative"></div>
                    <div className="border-r border-outline-variant relative"></div>
                    <div className="border-r border-outline-variant relative"></div>
                    <div className="relative"></div>

                    {/* Schedule Blocks */}
                    {blocks.map((block, idx) => (
                      <div 
                        key={idx}
                        className="absolute p-0.5 z-10"
                        style={{ 
                          left: getLeft(block.dia_semana), 
                          top: getTop(block.hora_inicio), 
                          width: '14.285%', 
                          height: getHeight(block.hora_inicio, block.hora_fin) 
                        }}
                      >
                        <div 
                          className="h-full rounded p-2 flex flex-col justify-between transition-colors cursor-pointer group shadow-sm border"
                          style={{ 
                            backgroundColor: getSubjectColor(block.materia),
                            borderColor: getSubjectBorderColor(block.materia)
                          }}
                        >
                          <div>
                            <h3 className="font-semibold text-[11px] md:text-xs text-primary mb-1 leading-tight">{block.materia}</h3>
                            <p className="text-[9px] md:text-[10px] font-mono text-on-surface-variant truncate">{block.aula_oficial} • {block.hora_inicio} - {block.hora_fin}</p>
                          </div>
                          <span className="inline-block px-1.5 py-0.5 text-[9px] font-mono border border-outline-variant/50 bg-black/40 text-on-surface-variant rounded w-fit uppercase">
                            {block.tipo}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Schedule List View */
            <div className="flex flex-col gap-4 pb-32 overflow-y-auto h-full hide-scrollbar">
              {blocks.length === 0 ? (
                 <div className="p-8 text-center font-mono text-sm text-on-surface-variant bg-surface-container-lowest border border-outline-variant rounded-xl">
                   No hay materias inscriptas.
                 </div>
              ) : (
                [2,3,4,5,6,7].map(diaNum => {
                  const materiasDia = blocks.filter(b => b.dia_semana === diaNum).sort((a,b) => a.hora_inicio.localeCompare(b.hora_inicio));
                  if (materiasDia.length === 0) return null;
                  
                  return (
                    <div key={diaNum} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-6 shadow-sm">
                      <h3 className="font-mono text-[10px] tracking-widest text-on-surface-variant mb-4 border-b border-outline-variant pb-2 uppercase">
                        {mapDiaString(diaNum)}
                      </h3>
                      <div className="flex flex-col gap-3">
                        {materiasDia.map((block, idx) => (
                          <div 
                            key={idx} 
                            className="flex flex-col md:flex-row items-start md:items-center justify-between p-3 md:p-4 border rounded-lg transition-colors gap-3"
                            style={{ 
                              backgroundColor: getSubjectColor(block.materia),
                              borderColor: getSubjectBorderColor(block.materia)
                            }}
                          >
                            <div className="flex-1 w-full">
                              <h4 className="font-bold text-primary font-body-sm mb-1">{block.materia}</h4>
                              <p className="text-[11px] font-mono text-on-surface-variant truncate">{block.docente}</p>
                            </div>
                            <div className="flex flex-wrap md:flex-nowrap gap-2 w-full md:w-auto">
                              <span className="flex items-center gap-1.5 font-mono text-[11px] text-primary bg-black/40 py-1 px-2.5 rounded border border-outline-variant/50">
                                <Clock className="w-3.5 h-3.5" /> {block.hora_inicio} - {block.hora_fin}
                              </span>
                              <span className="flex items-center gap-1.5 font-mono text-[11px] text-primary bg-black/40 py-1 px-2.5 rounded border border-outline-variant/50">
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
