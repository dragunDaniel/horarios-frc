"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { Calendar, Clock, MapPin, List, User, Sparkles, ChevronLeft, ChevronRight, Layers, Share2, Download, ArrowRightLeft, SlidersHorizontal } from "lucide-react";
import { getSubjectColors } from "@/lib/colors";
import { ScheduleGridSkeleton } from "@/components/ui/LoadingState";
import ScheduleExportModal from "./ScheduleExportModal";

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
  const [viewMode, setViewMode] = useState<"grid" | "day" | "week">("grid");
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const gridContainerRef = useRef<HTMLDivElement>(null);

  // Determine current UTN day (1=Dom, 2=Lun, 3=Mar, 4=Mie, 5=Jue, 6=Vie, 7=Sab)
  const currentJsDay = new Date().getDay();
  const currentUtnDay = currentJsDay === 0 ? 1 : currentJsDay + 1;
  const [selectedDay, setSelectedDay] = useState<number>(currentUtnDay === 1 ? 2 : currentUtnDay);

  useEffect(() => {
    fetch("/api/schedule")
      .then((r) => r.json())
      .then((data: any) => {
        if (!data.error && Array.isArray(data)) setBlocks(data);
        setLoading(false);
      })
      .catch((e) => {
        console.error(e);
        setLoading(false);
      });
  }, []);

  const TOP_OFFSET = 16;

  const getTop = (timeStr: string) => {
    const [h, m] = timeStr.split(":").map(Number);
    const startHour = 8;
    const pxPerHour = 60;
    return `${(h - startHour + m / 60) * pxPerHour + TOP_OFFSET}px`;
  };

  const getHeight = (startStr: string, endStr: string) => {
    const [h1, m1] = startStr.split(":").map(Number);
    const [h2, m2] = endStr.split(":").map(Number);
    const diffHours = h2 + m2 / 60 - (h1 + m1 / 60);
    return `${diffHours * 60}px`;
  };

  const getLeft = (dia: number) => {
    // dia: 2=Lun(col 1), 3=Mar(col 2), 4=Mie(col 3), 5=Jue(col 4), 6=Vie(col 5), 7=Sab(col 6)
    const colIndex = Math.max(1, Math.min(6, dia - 1));
    return `${(colIndex / 7) * 100}%`;
  };

  const mapDiaString = (diaNum: number) => {
    const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    return dias[diaNum - 1] || "";
  };

  const daysList = [
    { num: 2, label: "LUN", name: "Lunes" },
    { num: 3, label: "MAR", name: "Martes" },
    { num: 4, label: "MIÉ", name: "Miércoles" },
    { num: 5, label: "JUE", name: "Jueves" },
    { num: 6, label: "VIE", name: "Viernes" },
    { num: 7, label: "SÁB", name: "Sábado" },
  ];

  const selectedDayBlocks = useMemo(() => {
    return blocks
      .filter((b) => b.dia_semana === selectedDay)
      .sort((a, b) => a.hora_inicio.localeCompare(b.hora_inicio));
  }, [blocks, selectedDay]);

  if (loading) {
    return (
      <div className="flex-1 h-full overflow-hidden">
        <ScheduleGridSkeleton />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-hidden relative select-none pb-20 lg:pb-6 px-3 lg:px-6 pt-2">
      
      {/* Top Header & View Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">
              Horario Semanal Oficial
            </span>
          </div>
          <h1 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface">Mi Horario</h1>
          <p className="font-body-sm text-xs text-on-surface-variant">
            {blocks.length} materias inscriptas para este ciclo lectivo.
          </p>
        </div>

        {/* View Mode Segmented Switcher & Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <div className="flex bg-surface-container p-1 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-inner w-full sm:w-auto">
            <button
              onClick={() => setViewMode("grid")}
              className={`flex-1 sm:flex-none px-3 py-1.5 font-mono text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                viewMode === "grid"
                  ? "bg-primary text-white shadow-md shadow-blue-500/20"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" /> 
              <span className="hidden sm:inline">Grilla Semanal</span>
              <span className="sm:hidden">Grilla</span>
            </button>

            <button
              onClick={() => setViewMode("day")}
              className={`flex-1 sm:flex-none px-3 py-1.5 font-mono text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                viewMode === "day"
                  ? "bg-primary text-white shadow-md shadow-blue-500/20"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <Clock className="w-3.5 h-3.5" /> <span>Por Día</span>
            </button>

            <button
              onClick={() => setViewMode("week")}
              className={`flex-1 sm:flex-none px-3 py-1.5 font-mono text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                viewMode === "week"
                  ? "bg-primary text-white shadow-md shadow-blue-500/20"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <List className="w-3.5 h-3.5" /> <span>Lista</span>
            </button>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Export / Share Button */}
            <button
              type="button"
              onClick={() => setIsExportModalOpen(true)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary px-3 py-2 rounded-xl font-mono text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exportar / Compartir</span>
              <span className="sm:hidden">Exportar</span>
            </button>

            {/* Armar / Modificar Horario (Now accessible on mobile too!) */}
            <a
              href="/dashboard/configurar-horario"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 bg-surface-container hover:bg-surface-container-high border border-slate-200/80 dark:border-slate-800/80 px-3 py-2 rounded-xl font-mono text-xs font-bold text-primary transition-colors shadow-sm active:scale-95"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Armar / Modificar →</span>
              <span className="sm:hidden">Armar</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Schedule Container to Snapshot */}
      <div ref={gridContainerRef} className="flex-1 flex flex-col min-h-0 overflow-hidden bg-transparent">
        {/* VIEW MODE 1: 7-COLUMN FULL CALENDAR GRID (Default Hero) */}
        {viewMode === "grid" && (
          <div className="flex-1 flex flex-col min-h-0">
            {/* Mobile Scroll Hint Banner */}
            <div className="sm:hidden flex items-center justify-between px-3 py-1.5 mb-2 rounded-2xl bg-primary/10 border border-primary/20 text-[11px] font-mono text-primary shrink-0">
              <span className="flex items-center gap-1.5 font-semibold">
                <ArrowRightLeft className="w-3.5 h-3.5 shrink-0" />
                <span>Desliza para ver la semana</span>
              </span>
              <button
                type="button"
                onClick={() => setViewMode("day")}
                className="font-bold underline text-primary hover:text-primary/80 shrink-0 ml-1"
              >
                Por día →
              </button>
            </div>

            <div className="flex-1 bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-sm overflow-x-auto overscroll-x-contain hide-scrollbar relative">
            <div className="min-w-[800px] h-full flex flex-col">
            {/* Header Columns */}
            <div className="grid grid-cols-7 border-b border-slate-200/80 dark:border-slate-800/80 bg-surface-container z-20 sticky top-0">
              <div className="p-3 border-r border-slate-200/80 dark:border-slate-800/80 text-center font-mono text-[10px] tracking-widest text-on-surface-variant uppercase bg-surface-container">
                Hora
              </div>
              <div className="p-3 border-r border-slate-200/80 dark:border-slate-800/80 text-center font-body-sm text-xs font-bold text-on-surface bg-surface-container">
                Lunes
              </div>
              <div className="p-3 border-r border-slate-200/80 dark:border-slate-800/80 text-center font-body-sm text-xs font-bold text-on-surface bg-surface-container">
                Martes
              </div>
              <div className="p-3 border-r border-slate-200/80 dark:border-slate-800/80 text-center font-body-sm text-xs font-bold text-on-surface bg-surface-container">
                Miércoles
              </div>
              <div className="p-3 border-r border-slate-200/80 dark:border-slate-800/80 text-center font-body-sm text-xs font-bold text-on-surface bg-surface-container">
                Jueves
              </div>
              <div className="p-3 border-r border-slate-200/80 dark:border-slate-800/80 text-center font-body-sm text-xs font-bold text-on-surface bg-surface-container">
                Viernes
              </div>
              <div className="p-3 text-center font-body-sm text-xs font-bold text-on-surface bg-surface-container">
                Sábado
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto hide-scrollbar">
              <div className="relative grid grid-cols-7 min-w-[800px] h-[980px] pb-32">
                {/* Time Column */}
                <div className="border-r border-slate-200/80 dark:border-slate-800/80 bg-surface-container/30 relative font-mono text-[10px] tracking-widest text-on-surface-variant opacity-70">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div
                      key={`time-${i}`}
                      className="absolute w-full text-center -translate-y-1/2 select-none"
                      style={{ top: `${i * 60 + TOP_OFFSET}px` }}
                    >
                      {String(i + 8).padStart(2, "0")}:00
                    </div>
                  ))}
                </div>

                {/* Day background columns */}
                <div className="border-r border-slate-200/60 dark:border-slate-800/60 relative"></div>
                <div className="border-r border-slate-200/60 dark:border-slate-800/60 relative"></div>
                <div className="border-r border-slate-200/60 dark:border-slate-800/60 relative"></div>
                <div className="border-r border-slate-200/60 dark:border-slate-800/60 relative"></div>
                <div className="border-r border-slate-200/60 dark:border-slate-800/60 relative"></div>
                <div className="relative"></div>

                {/* Schedule Blocks */}
                {blocks.map((block, idx) => {
                  const color = getSubjectColors(block.materia);
                  return (
                    <div
                      key={idx}
                      className="absolute p-1 z-10"
                      style={{
                        left: getLeft(block.dia_semana),
                        top: getTop(block.hora_inicio),
                        width: "14.285%",
                        height: getHeight(block.hora_inicio, block.hora_fin),
                      }}
                    >
                      <div
                        className={`h-full rounded-2xl p-2.5 flex flex-col justify-between transition-all cursor-pointer shadow-sm border ${color.bg} ${color.border} hover:scale-[1.02]`}
                      >
                        <div>
                          <h3 className={`font-bold text-[11px] leading-tight mb-0.5 ${color.text}`}>
                            {block.materia}
                          </h3>
                          <p className="text-[10px] font-mono text-on-surface-variant truncate">
                            {block.aula_oficial}
                          </p>
                        </div>
                        <span className={`inline-block px-1.5 py-0.5 text-[9px] font-mono border rounded-lg w-fit ${color.badgeBg}`}>
                          {block.hora_inicio} - {block.hora_fin}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        </div>
      )}

      {/* VIEW MODE 2: DAY-BY-DAY TIMELINE */}
      {viewMode === "day" && (
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Day Pills Carousel */}
          <div className="grid grid-cols-6 gap-1.5 mb-3 shrink-0">
            {daysList.map((d) => {
              const isSelected = selectedDay === d.num;
              const isToday = currentUtnDay === d.num;
              const count = blocks.filter((b) => b.dia_semana === d.num).length;

              return (
                <button
                  key={d.num}
                  type="button"
                  onClick={() => setSelectedDay(d.num)}
                  className={`py-2 px-1 rounded-2xl font-mono flex flex-col items-center justify-center transition-all duration-200 border ${
                    isSelected
                      ? "bg-primary text-white border-primary shadow-md shadow-blue-500/20 scale-[1.02]"
                      : "bg-surface-container border-slate-200/60 dark:border-slate-800/60 text-on-surface-variant hover:bg-surface-container-high"
                  }`}
                >
                  <span className="text-[11px] font-bold">{d.label}</span>
                  <span className={`text-[9px] mt-0.5 ${isSelected ? "text-blue-100" : "opacity-70"}`}>
                    {count > 0 ? `${count}` : "-"}
                  </span>
                  {isToday && (
                    <span className={`w-1 h-1 rounded-full mt-0.5 ${isSelected ? "bg-white" : "bg-primary"}`} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Timeline Cards for Selected Day */}
          <div className="flex-1 overflow-y-auto pr-1 hide-scrollbar space-y-3 pb-24">
            <div className="flex items-center justify-between px-1">
              <span className="font-mono text-xs font-bold text-primary uppercase tracking-wider">
                {mapDiaString(selectedDay)} {currentUtnDay === selectedDay ? "• Hoy" : ""}
              </span>
              <span className="font-mono text-[11px] text-on-surface-variant">
                {selectedDayBlocks.length} {selectedDayBlocks.length === 1 ? "materia" : "materias"}
              </span>
            </div>

            {selectedDayBlocks.length === 0 ? (
              <div className="p-8 text-center bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl flex flex-col items-center justify-center gap-2 mt-4">
                <Sparkles className="w-8 h-8 text-on-surface-variant/40" />
                <h4 className="font-headline-sm text-sm font-bold text-on-surface">
                  Sin clases programadas para este día
                </h4>
                <p className="font-mono text-[11px] text-on-surface-variant">
                  Selecciona otro día en la barra superior o consulta la grilla completa.
                </p>
              </div>
            ) : (
              selectedDayBlocks.map((block, idx) => {
                const color = getSubjectColors(block.materia);
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-3xl border transition-all duration-200 shadow-sm flex flex-col gap-2.5 ${color.bg} ${color.border}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`flex items-center gap-1.5 font-mono text-xs font-bold px-2.5 py-1 rounded-xl border ${color.badgeBg}`}>
                        <Clock className="w-3.5 h-3.5" /> {block.hora_inicio} - {block.hora_fin}
                      </span>

                      <span className="font-mono text-[10px] uppercase font-bold text-on-surface-variant px-2 py-0.5 rounded-full bg-surface-container-lowest border border-slate-200/60 dark:border-slate-800/60">
                        {block.tipo}
                      </span>
                    </div>

                    <div>
                      <h3 className={`font-bold text-base leading-snug ${color.text}`}>
                        {block.materia}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 pt-2 border-t border-slate-200/40 dark:border-slate-800/40 font-mono text-xs text-on-surface-variant flex-wrap justify-between">
                      <span className="flex items-center gap-1.5 truncate max-w-[60%]">
                        <User className="w-3.5 h-3.5 text-on-surface-variant shrink-0" /> 
                        <span className="truncate">{block.docente || "A designar"}</span>
                      </span>
                      <span className="flex items-center gap-1.5 font-bold px-2.5 py-1 rounded-xl bg-surface-container border border-slate-200/80 dark:border-slate-800/80 text-primary shadow-xs">
                        <MapPin className="w-3.5 h-3.5 text-primary shrink-0" /> 
                        <span>{block.aula_oficial || "Aula TBD"}</span>
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* VIEW MODE 3: WEEKLY LIST */}
      {viewMode === "week" && (
        <div className="flex-1 overflow-y-auto hide-scrollbar space-y-4 pb-24">
          {blocks.length === 0 ? (
            <div className="p-8 text-center font-mono text-xs text-on-surface-variant bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl">
              No hay materias inscriptas.
            </div>
          ) : (
            [2, 3, 4, 5, 6, 7].map((diaNum) => {
              const materiasDia = blocks
                .filter((b) => b.dia_semana === diaNum)
                .sort((a, b) => a.hora_inicio.localeCompare(b.hora_inicio));

              if (materiasDia.length === 0) return null;

              return (
                <div
                  key={diaNum}
                  className="bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 dark:border-slate-800/60">
                    <h3 className="font-headline-sm text-sm font-bold text-primary uppercase tracking-wider">
                      {mapDiaString(diaNum)}
                    </h3>
                    <span className="font-mono text-[10px] text-on-surface-variant">
                      {materiasDia.length} {materiasDia.length === 1 ? "clase" : "clases"}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {materiasDia.map((block, idx) => {
                      const color = getSubjectColors(block.materia);
                      return (
                        <div
                          key={idx}
                          className={`p-3.5 rounded-2xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${color.bg} ${color.border}`}
                        >
                          <div className="min-w-0 flex-1">
                            <h4 className={`font-bold text-sm leading-snug mb-0.5 ${color.text}`}>
                              {block.materia}
                            </h4>
                            <p className="text-[11px] font-mono text-on-surface-variant truncate">
                              {block.docente}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap shrink-0">
                            <span className={`flex items-center gap-1 font-mono text-[11px] font-bold py-1 px-2.5 rounded-xl border ${color.badgeBg}`}>
                              <Clock className="w-3 h-3" /> {block.hora_inicio} - {block.hora_fin}
                            </span>
                            <span className="flex items-center gap-1 font-mono text-[11px] font-bold py-1 px-2.5 rounded-xl bg-surface-container border border-slate-200/80 dark:border-slate-800/80 text-on-surface">
                              <MapPin className="w-3 h-3 text-primary" /> {block.aula_oficial}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
      </div>

      {/* Export & Share Modal */}
      <ScheduleExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        blocks={blocks}
        viewMode={viewMode}
        selectedDay={selectedDay}
        gridElementRef={gridContainerRef}
      />
    </div>
  );
}

