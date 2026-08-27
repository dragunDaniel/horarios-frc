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

  // 1=Dom, 2=Lun, 3=Mar, 4=Mie, 5=Jue, 6=Vie, 7=Sab
  // Tenemos 7 columnas en total (1 de Tiempo + 6 de Días). Ancho por columna = 100/7 = 14.285%
  const getLeft = (dia: number) => {
    const colIndex = dia - 2; // Lunes (2) -> index 0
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
    <div className="w-full">
      {/* Controls Row */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="font-headline-md text-2xl font-bold text-on-surface mb-1">Mi Horario</h1>
          <p className="font-body-md text-on-surface-variant">Gestiona tus clases y laboratorios semanales.</p>
        </div>
        <div className="flex items-center gap-2 bg-surface-container-high rounded-lg p-1 border border-outline-variant">
          <button 
            onClick={() => setViewMode("grid")}
            className={`font-medium text-sm px-4 py-2 rounded-md transition-colors flex items-center gap-2 ${viewMode === 'grid' ? 'bg-primary/20 text-primary' : 'text-on-surface-variant hover:bg-surface-container'}`}
          >
            <Calendar className="w-4 h-4" /> Grilla
          </button>
          <button 
            onClick={() => setViewMode("list")}
            className={`font-medium text-sm px-4 py-2 rounded-md transition-colors flex items-center gap-2 ${viewMode === 'list' ? 'bg-primary/20 text-primary' : 'text-on-surface-variant hover:bg-surface-container'}`}
          >
            <List className="w-4 h-4" /> Lista
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center text-on-surface-variant bg-surface-container/50 border border-outline-variant rounded-xl">
          Cargando horario...
        </div>
      ) : viewMode === "grid" ? (
        /* Schedule Grid View */
        <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden shadow-lg shadow-black/20 overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-7 border-b border-outline-variant bg-surface-container-high">
              <div className="p-4 border-r border-outline-variant text-center font-bold text-xs tracking-wider text-on-surface-variant">Hora</div>
              <div className="p-4 border-r border-outline-variant text-center font-semibold text-sm text-on-surface">Lunes</div>
              <div className="p-4 border-r border-outline-variant text-center font-semibold text-sm text-on-surface">Martes</div>
              <div className="p-4 border-r border-outline-variant text-center font-semibold text-sm text-on-surface">Miércoles</div>
              <div className="p-4 border-r border-outline-variant text-center font-semibold text-sm text-on-surface">Jueves</div>
              <div className="p-4 border-r border-outline-variant text-center font-semibold text-sm text-on-surface">Viernes</div>
              <div className="p-4 text-center font-semibold text-sm text-on-surface">Sábado</div>
            </div>

            <div className="relative grid grid-cols-7 h-[600px]">
              {/* Time Column */}
              <div className="border-r border-outline-variant bg-surface-container-lowest flex flex-col justify-between py-4 text-center font-bold text-xs tracking-wider text-on-surface-variant opacity-70">
                <span>08:00</span><span>10:00</span><span>12:00</span><span>14:00</span>
                <span>16:00</span><span>18:00</span><span>20:00</span><span>22:00</span>
              </div>

              {/* Days Columns Background */}
              <div className="border-r border-outline-variant relative"></div>
              <div className="border-r border-outline-variant relative"></div>
              <div className="border-r border-outline-variant relative"></div>
              <div className="border-r border-outline-variant relative"></div>
              <div className="border-r border-outline-variant relative"></div>
              <div className="relative"></div>

              {blocks.map((block, idx) => (
                <div 
                  key={idx}
                  className="absolute p-1"
                  style={{ 
                    left: getLeft(block.dia_semana), 
                    top: getTop(block.hora_inicio), 
                    width: '14.285%', 
                    height: getHeight(block.hora_inicio, block.hora_fin) 
                  }}
                >
                  <div className="bg-[#1C2C40] border-l-4 border-primary h-full rounded-md p-3 flex flex-col justify-between hover:bg-[#253951] transition-colors cursor-pointer group shadow-sm shadow-black/40">
                    <div>
                      <h3 className="font-semibold text-xs md:text-sm text-primary-fixed mb-1 group-hover:text-white transition-colors leading-tight">{block.materia}</h3>
                      <p className="text-[10px] md:text-xs text-primary-fixed-dim line-clamp-1">{block.aula_oficial} • {block.hora_inicio}</p>
                    </div>
                    <span className="inline-flex items-center rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-medium text-primary ring-1 ring-inset ring-primary/20 w-fit">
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
             <div className="p-8 text-center text-on-surface-variant bg-surface-container border border-outline-variant rounded-xl">
               No hay materias inscriptas.
             </div>
          ) : (
            // Agrupar por día para una mejor visualización en lista
            [2,3,4,5,6,7].map(diaNum => {
              const materiasDia = blocks.filter(b => b.dia_semana === diaNum).sort((a,b) => a.hora_inicio.localeCompare(b.hora_inicio));
              if (materiasDia.length === 0) return null;
              
              return (
                <div key={diaNum} className="bg-surface-container border border-outline-variant rounded-xl p-6 shadow-sm shadow-black/20">
                  <h3 className="font-headline-sm text-lg font-bold text-primary mb-4 border-b border-outline-variant pb-2">
                    {mapDiaString(diaNum)}
                  </h3>
                  <div className="flex flex-col gap-3">
                    {materiasDia.map((block, idx) => (
                      <div key={idx} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 bg-surface-container-high rounded-lg hover:bg-surface-container-highest transition-colors gap-4">
                        <div>
                          <h4 className="font-bold text-on-surface text-lg">{block.materia}</h4>
                          <p className="text-sm text-on-surface-variant">{block.docente}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3 min-w-[280px]">
                          <span className="flex items-center justify-center gap-2 text-sm text-on-surface bg-surface-container py-1.5 px-3 rounded-full border border-outline-variant">
                            <Clock className="w-4 h-4 text-primary" /> {block.hora_inicio} - {block.hora_fin}
                          </span>
                          <span className="flex items-center justify-center gap-2 text-sm text-on-surface bg-surface-container py-1.5 px-3 rounded-full border border-outline-variant">
                            <MapPin className="w-4 h-4 text-secondary" /> 
                            <span className="truncate max-w-[100px]">{block.aula_oficial}</span>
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
  );
}
