"use client";

import { 
  Calendar, 
  Clock, 
  MapPin, 
  Network, 
  Share2, 
  Download, 
  QrCode, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp, 
  SlidersHorizontal,
  ChevronRight,
  Search,
  Crosshair,
  ZoomIn,
  ZoomOut,
  GraduationCap
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

// ─────────────────────────────────────────────────────────────
// 1. REAL SCHEDULE GRID PREVIEW (ScheduleGrid Slice)
// ─────────────────────────────────────────────────────────────
export function ScheduleGridPreview() {
  return (
    <div className="w-full rounded-3xl overflow-hidden bg-white/90 dark:bg-slate-900/90 border border-black/[0.08] dark:border-white/[0.08] shadow-2xl backdrop-blur-xl select-none font-sans text-left">
      {/* Top Controls Mock */}
      <div className="px-4 py-3 border-b border-black/[0.06] dark:border-white/[0.06] bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-xs font-bold text-on-surface">Grilla Semanal · 1º Cuatrimestre</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-lg border border-primary/20">
            5 Materias
          </span>
          <span className="text-[10px] font-mono text-on-surface-variant bg-black/[0.04] dark:bg-white/[0.06] px-2 py-0.5 rounded-lg hidden sm:inline">
            Turno Mañana
          </span>
        </div>
      </div>

      {/* Mini 4-Column Grid View */}
      <div className="p-3 sm:p-4">
        {/* Days Header */}
        <div className="grid grid-cols-4 gap-2 mb-2">
          {["Lunes", "Martes", "Miércoles", "Jueves"].map((day, idx) => (
            <div 
              key={day} 
              className={`text-center py-1.5 rounded-xl font-mono text-[11px] font-bold ${
                idx === 0 
                  ? "bg-primary/15 text-primary border border-primary/30" 
                  : "bg-slate-100/70 dark:bg-slate-800/50 text-on-surface-variant"
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Schedule Blocks Grid */}
        <div className="grid grid-cols-4 gap-2 min-h-[220px]">
          {/* Lunes: Algoritmos */}
          <div className="space-y-2">
            <div className="p-2.5 rounded-2xl bg-blue-500/10 dark:bg-blue-950/40 border border-blue-500/30 shadow-xs flex flex-col justify-between h-[105px]">
              <div>
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-mono text-[9px] font-bold text-blue-600 dark:text-blue-400 bg-blue-500/15 px-1.5 py-0.5 rounded">
                    1K1
                  </span>
                  <span className="font-mono text-[9px] text-blue-600 dark:text-blue-400 font-semibold">
                    08:00 - 10:15
                  </span>
                </div>
                <h4 className="font-bold text-[11px] text-on-surface leading-tight line-clamp-2">
                  Algoritmos y Estructuras
                </h4>
              </div>
              <div className="flex items-center gap-1 font-mono text-[9px] text-blue-600 dark:text-blue-400 font-bold">
                <MapPin className="w-3 h-3 text-blue-500 shrink-0" />
                <span>Aula 303</span>
              </div>
            </div>

            <div className="p-2.5 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/40 border border-emerald-500/30 shadow-xs flex flex-col justify-between h-[105px]">
              <div>
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-mono text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/15 px-1.5 py-0.5 rounded">
                    1K1
                  </span>
                  <span className="font-mono text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold">
                    10:30 - 12:45
                  </span>
                </div>
                <h4 className="font-bold text-[11px] text-on-surface leading-tight line-clamp-2">
                  Álgebra y Geom. Analítica
                </h4>
              </div>
              <div className="flex items-center gap-1 font-mono text-[9px] text-emerald-600 dark:text-emerald-400 font-bold">
                <MapPin className="w-3 h-3 text-emerald-500 shrink-0" />
                <span>Aula 201</span>
              </div>
            </div>
          </div>

          {/* Martes: Análisis Matemático I */}
          <div className="space-y-2">
            <div className="p-2.5 rounded-2xl bg-purple-500/10 dark:bg-purple-950/40 border border-purple-500/30 shadow-xs flex flex-col justify-between h-[140px]">
              <div>
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-mono text-[9px] font-bold text-purple-600 dark:text-purple-400 bg-purple-500/15 px-1.5 py-0.5 rounded">
                    1K2
                  </span>
                  <span className="font-mono text-[9px] text-purple-600 dark:text-purple-400 font-semibold">
                    08:00 - 11:15
                  </span>
                </div>
                <h4 className="font-bold text-[11px] text-on-surface leading-tight line-clamp-2">
                  Análisis Matemático I
                </h4>
                <p className="text-[9px] text-on-surface-variant font-mono mt-1">Dr. González</p>
              </div>
              <div className="flex items-center gap-1 font-mono text-[9px] text-purple-600 dark:text-purple-400 font-bold">
                <MapPin className="w-3 h-3 text-purple-500 shrink-0" />
                <span>Aula 305</span>
              </div>
            </div>

            <div className="p-2 rounded-2xl bg-slate-100/50 dark:bg-slate-800/20 border border-dashed border-slate-300 dark:border-slate-800 flex items-center justify-center text-[10px] font-mono text-on-surface-variant/60">
              Libre
            </div>
          </div>

          {/* Miércoles: Arquitectura de Computadoras */}
          <div className="space-y-2">
            <div className="p-2.5 rounded-2xl bg-cyan-500/10 dark:bg-cyan-950/40 border border-cyan-500/30 shadow-xs flex flex-col justify-between h-[115px]">
              <div>
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-mono text-[9px] font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-500/15 px-1.5 py-0.5 rounded">
                    1K3
                  </span>
                  <span className="font-mono text-[9px] text-cyan-600 dark:text-cyan-400 font-semibold">
                    08:00 - 10:15
                  </span>
                </div>
                <h4 className="font-bold text-[11px] text-on-surface leading-tight line-clamp-2">
                  Arquitectura de Comp.
                </h4>
              </div>
              <div className="flex items-center gap-1 font-mono text-[9px] text-cyan-600 dark:text-cyan-400 font-bold">
                <MapPin className="w-3 h-3 text-cyan-500 shrink-0" />
                <span>Lab 102</span>
              </div>
            </div>

            <div className="p-2.5 rounded-2xl bg-amber-500/10 dark:bg-amber-950/40 border border-amber-500/30 shadow-xs flex flex-col justify-between h-[95px]">
              <div>
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-mono text-[9px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/15 px-1.5 py-0.5 rounded">
                    1K1
                  </span>
                  <span className="font-mono text-[9px] text-amber-600 dark:text-amber-400 font-semibold">
                    10:30 - 12:45
                  </span>
                </div>
                <h4 className="font-bold text-[11px] text-on-surface leading-tight line-clamp-2">
                  Ingeniería y Sociedad
                </h4>
              </div>
              <div className="flex items-center gap-1 font-mono text-[9px] text-amber-600 dark:text-amber-400 font-bold">
                <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                <span>Aula 104</span>
              </div>
            </div>
          </div>

          {/* Jueves: Física I */}
          <div className="space-y-2">
            <div className="p-2.5 rounded-2xl bg-rose-500/10 dark:bg-rose-950/40 border border-rose-500/30 shadow-xs flex flex-col justify-between h-[130px]">
              <div>
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-mono text-[9px] font-bold text-rose-600 dark:text-rose-400 bg-rose-500/15 px-1.5 py-0.5 rounded">
                    1K2
                  </span>
                  <span className="font-mono text-[9px] text-rose-600 dark:text-rose-400 font-semibold">
                    08:00 - 11:15
                  </span>
                </div>
                <h4 className="font-bold text-[11px] text-on-surface leading-tight line-clamp-2">
                  Física I
                </h4>
                <p className="text-[9px] text-on-surface-variant font-mono mt-1">Ing. Álvarez</p>
              </div>
              <div className="flex items-center gap-1 font-mono text-[9px] text-rose-600 dark:text-rose-400 font-bold">
                <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
                <span>Lab Fís</span>
              </div>
            </div>

            <div className="p-2 rounded-2xl bg-slate-100/50 dark:bg-slate-800/20 border border-dashed border-slate-300 dark:border-slate-800 flex items-center justify-center text-[10px] font-mono text-on-surface-variant/60">
              Libre
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. REAL GRAPH PREVIEW (SubjectGraph CustomSubjectNode Slice)
// ─────────────────────────────────────────────────────────────
export function GraphInteractivePreview() {
  return (
    <div className="w-full rounded-3xl overflow-hidden bg-[#090D16] border border-black/[0.08] dark:border-white/[0.08] shadow-2xl relative p-4 sm:p-6 select-none font-sans text-left">
      {/* Search Header Bar Mock */}
      <div className="flex items-center justify-between gap-2 mb-6">
        <div className="bg-slate-900/90 backdrop-blur-xl border border-white/[0.08] rounded-xl px-3 py-1.5 flex items-center gap-2 text-xs font-mono text-slate-300 w-64 shadow-md">
          <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-white font-bold">Comunicación de Datos</span>
          <span className="text-[9px] text-primary bg-primary/20 px-1 rounded ml-auto">Foco</span>
        </div>

        <div className="flex items-center gap-1 bg-slate-900/80 border border-white/[0.08] p-1 rounded-xl">
          <button className="w-6 h-6 rounded flex items-center justify-center text-slate-300 text-xs font-bold hover:bg-slate-800">
            <ZoomOut className="w-3 h-3" />
          </button>
          <button className="w-6 h-6 rounded flex items-center justify-center text-slate-300 text-xs font-bold hover:bg-slate-800">
            <ZoomIn className="w-3 h-3" />
          </button>
          <div className="w-px h-3 bg-white/10" />
          <span className="px-2 text-[10px] font-mono text-primary font-bold flex items-center gap-1">
            <Crosshair className="w-3 h-3" /> Centrar
          </span>
        </div>
      </div>

      {/* Realistic Flow Layout with actual Node Styles and Edge Labels */}
      <div className="relative py-2 px-1 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
        
        {/* Left Side: Prerequisites */}
        <div className="flex flex-col gap-4 z-10 w-full md:w-[170px]">
          {/* Node 1: Arquitectura */}
          <div className="p-3 rounded-xl border border-white/[0.08] bg-slate-900/90 backdrop-blur-md shadow-lg relative">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-[9px] text-slate-400 font-bold uppercase">1º AÑO</span>
              <span className="font-mono text-[8px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 uppercase">
                Aprobada
              </span>
            </div>
            <h5 className="font-bold text-[11px] text-slate-100 leading-tight">Arquitectura de Comp.</h5>
            <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary" />
          </div>

          {/* Node 2: Física I */}
          <div className="p-3 rounded-xl border border-white/[0.08] bg-slate-900/90 backdrop-blur-md shadow-lg relative">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-[9px] text-slate-400 font-bold uppercase">1º AÑO</span>
              <span className="font-mono text-[8px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 uppercase">
                Aprobada
              </span>
            </div>
            <h5 className="font-bold text-[11px] text-slate-100 leading-tight">Física I</h5>
            <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary" />
          </div>
        </div>

        {/* Center Connectors & Badge (Desktop visual) */}
        <div className="hidden md:flex flex-col items-center justify-center gap-4 z-20">
          <span className="px-2.5 py-1 rounded-xl text-[9px] font-mono font-bold bg-slate-950/95 text-emerald-400 border border-emerald-500/80 shadow-lg shadow-emerald-950/60 whitespace-nowrap">
            Requiere Aprobada
          </span>
          <span className="px-2.5 py-1 rounded-xl text-[9px] font-mono font-bold bg-slate-950/95 text-emerald-400 border border-emerald-500/80 shadow-lg shadow-emerald-950/60 whitespace-nowrap">
            Requiere Aprobada
          </span>
        </div>

        {/* Center: FOCUSED NODE */}
        <div className="z-10 w-full md:w-[190px]">
          <div className="p-3.5 rounded-xl border-2 border-primary bg-slate-900/95 shadow-[0_0_24px_rgba(59,130,246,0.35)] ring-2 ring-primary/40 relative">
            <div className="absolute left-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-primary" />
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono text-[9px] text-blue-400 font-bold uppercase">3º AÑO</span>
              <span className="font-mono text-[8px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-400 uppercase">
                Cursando
              </span>
            </div>
            <h4 className="font-bold text-xs text-white leading-tight">
              Comunicación de Datos
            </h4>
            <div className="mt-2 pt-1.5 border-t border-white/10 flex items-center justify-between text-[9px] font-mono text-slate-400">
              <span>Obligatoria</span>
              <span className="text-primary font-bold">4 Créditos</span>
            </div>
            <div className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-primary" />
          </div>
        </div>

        {/* Right Connectors & Badge */}
        <div className="hidden md:flex flex-col items-center justify-center gap-4 z-20">
          <span className="px-2.5 py-1 rounded-xl text-[9px] font-mono font-bold bg-slate-950/95 text-amber-400 border border-amber-500/80 shadow-lg shadow-amber-950/60 whitespace-nowrap">
            Habilita si Regular
          </span>
          <span className="px-2.5 py-1 rounded-xl text-[9px] font-mono font-bold bg-slate-950/95 text-emerald-400 border border-emerald-500/80 shadow-lg shadow-emerald-950/60 whitespace-nowrap">
            Habilita si Aprobada
          </span>
        </div>

        {/* Right Side: Dependents */}
        <div className="flex flex-col gap-4 z-10 w-full md:w-[170px]">
          {/* Dependent 1: Redes */}
          <div className="p-3 rounded-xl border border-white/[0.08] bg-slate-900/90 backdrop-blur-md shadow-lg relative">
            <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary" />
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-[9px] text-slate-400 font-bold uppercase">4º AÑO</span>
              <span className="font-mono text-[8px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 uppercase">
                Pendiente
              </span>
            </div>
            <h5 className="font-bold text-[11px] text-slate-100 leading-tight">Redes de Información</h5>
          </div>

          {/* Dependent 2: Seguridad */}
          <div className="p-3 rounded-xl border border-white/[0.08] bg-slate-900/90 backdrop-blur-md shadow-lg relative">
            <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary" />
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-[9px] text-slate-400 font-bold uppercase">5º AÑO</span>
              <span className="font-mono text-[8px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 uppercase">
                Pendiente
              </span>
            </div>
            <h5 className="font-bold text-[11px] text-slate-100 leading-tight">Seguridad en Sistemas</h5>
          </div>
        </div>

      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. REAL DASHBOARD DAY SCHEDULE PREVIEW (StudentHub Slice)
// ─────────────────────────────────────────────────────────────
export function DayClassesPreview() {
  const days = [
    { label: "Lun", num: 2, count: 3, active: true },
    { label: "Mar", num: 3, count: 2, active: false },
    { label: "Mié", num: 4, count: 4, active: false },
    { label: "Jue", num: 5, count: 2, active: false },
    { label: "Vie", num: 6, count: 3, active: false },
    { label: "Sáb", num: 7, count: 1, active: false },
  ];

  return (
    <div className="w-full rounded-3xl overflow-hidden bg-white/90 dark:bg-slate-900/90 border border-black/[0.08] dark:border-white/[0.08] shadow-2xl backdrop-blur-xl p-5 select-none font-sans text-left">
      {/* Greeting & Date Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">
              Lunes 15 de Septiembre • Plan 2023 ISI
            </span>
          </div>
          <h3 className="font-bold text-base sm:text-lg text-on-surface leading-tight mt-0.5">
            Clases de Hoy · 3 Materias
          </h3>
        </div>
        <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-xl border border-primary/20">
          En Curso
        </span>
      </div>

      {/* Day Selector Pills */}
      <div className="grid grid-cols-6 gap-1.5 mb-4">
        {days.map((d) => (
          <div
            key={d.label}
            className={`py-1.5 px-1 rounded-xl font-mono flex flex-col items-center justify-center transition-all ${
              d.active
                ? "bg-primary text-white shadow-sm shadow-blue-500/20 font-bold"
                : "bg-black/[0.03] dark:bg-white/[0.04] text-on-surface-variant hover:bg-black/[0.06]"
            }`}
          >
            <span className="text-[10px]">{d.label}</span>
            <span className={`text-[8px] ${d.active ? "text-blue-100" : "opacity-60"}`}>
              {d.count}
            </span>
          </div>
        ))}
      </div>

      {/* Realistic Class Cards */}
      <div className="space-y-2">
        {/* Class 1 */}
        <div className="p-3 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.05] flex items-center justify-between gap-3 shadow-xs">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">
                1K1
              </span>
              <h5 className="font-bold text-xs sm:text-sm text-on-surface truncate">
                Algoritmos y Estructuras de Datos
              </h5>
            </div>
            <div className="flex items-center gap-2 mt-1 font-mono text-[10px] text-on-surface-variant">
              <span className="font-bold text-primary flex items-center gap-0.5">
                <MapPin className="w-3 h-3 text-primary shrink-0" />
                Aula 303 · Edificio Central
              </span>
              <span>•</span>
              <span className="truncate">Ing. Cuenca</span>
            </div>
          </div>
          <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-xl border border-primary/20 shrink-0">
            08:00 - 10:15
          </span>
        </div>

        {/* Class 2 */}
        <div className="p-3 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.05] flex items-center justify-between gap-3 shadow-xs">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                1K1
              </span>
              <h5 className="font-bold text-xs sm:text-sm text-on-surface truncate">
                Álgebra y Geometría Analítica
              </h5>
            </div>
            <div className="flex items-center gap-2 mt-1 font-mono text-[10px] text-on-surface-variant">
              <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                <MapPin className="w-3 h-3 text-emerald-500 shrink-0" />
                Aula 201 · Edificio Central
              </span>
              <span>•</span>
              <span className="truncate">Lic. Rossi</span>
            </div>
          </div>
          <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-xl border border-emerald-500/20 shrink-0">
            10:30 - 12:45
          </span>
        </div>

        {/* Class 3 */}
        <div className="p-3 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.05] flex items-center justify-between gap-3 shadow-xs">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded">
                1K2
              </span>
              <h5 className="font-bold text-xs sm:text-sm text-on-surface truncate">
                Sistemas y Procesos de Negocio
              </h5>
            </div>
            <div className="flex items-center gap-2 mt-1 font-mono text-[10px] text-on-surface-variant">
              <span className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-0.5">
                <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                Lab 105 · Edificio Nuevo
              </span>
              <span>•</span>
              <span className="truncate">Dra. Benítez</span>
            </div>
          </div>
          <span className="font-mono text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/20 shrink-0">
            14:00 - 16:15
          </span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. REAL SHARE & EXPORT INTERFACE PREVIEW (QR & Export Modal Slice)
// ─────────────────────────────────────────────────────────────
export function ShareExportPreview() {
  return (
    <div className="w-full rounded-3xl overflow-hidden bg-white/90 dark:bg-slate-900/90 border border-black/[0.08] dark:border-white/[0.08] shadow-2xl backdrop-blur-xl p-5 sm:p-6 select-none font-sans text-left">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-black/[0.06] dark:border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <Share2 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-on-surface">Compartir con Compañeros</h4>
            <p className="font-mono text-[10px] text-on-surface-variant">Código QR Seguro & Enlace Único</p>
          </div>
        </div>
        <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-lg border border-emerald-500/20">
          Token Activo
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-5">
        {/* Real QR Component */}
        <div className="bg-white p-3 rounded-2xl shadow-md border border-slate-200 shrink-0 flex flex-col items-center">
          <QRCodeSVG 
            value="https://horarios-frc.pages.dev/qr/demo-token"
            size={120}
            bgColor="#ffffff"
            fgColor="#090D16"
            level="M"
            marginSize={1}
          />
          <span className="font-mono text-[9px] font-bold text-slate-500 mt-2">
            Escanear para sincronizar
          </span>
        </div>

        {/* Options & Export Buttons */}
        <div className="flex-1 w-full space-y-3">
          {/* Permission Toggles */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between p-2 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] text-xs font-mono">
              <span className="text-on-surface font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-500" />
                Compartir Grilla Horaria
              </span>
              <span className="text-[10px] text-purple-600 dark:text-purple-400 font-bold">Activo</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] text-xs font-mono">
              <span className="text-on-surface font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-500" />
                Situación Académica (Correlativas)
              </span>
              <span className="text-[10px] text-purple-600 dark:text-purple-400 font-bold">Activo</span>
            </div>
          </div>

          {/* Export Action Buttons */}
          <div>
            <span className="font-mono text-[10px] text-on-surface-variant font-bold block mb-1.5 uppercase tracking-wider">
              Formatos de Exportación Directa:
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="p-2 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/25 text-center cursor-pointer transition-all">
                <span className="font-mono text-[11px] font-bold text-purple-600 dark:text-purple-400 block">PNG</span>
                <span className="text-[8px] text-on-surface-variant block">Imagen HD</span>
              </div>
              <div className="p-2 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/25 text-center cursor-pointer transition-all">
                <span className="font-mono text-[11px] font-bold text-purple-600 dark:text-purple-400 block">PDF</span>
                <span className="text-[8px] text-on-surface-variant block">Vectorial</span>
              </div>
              <div className="p-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 text-center cursor-pointer transition-all">
                <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400 block">WhatsApp</span>
                <span className="text-[8px] text-on-surface-variant block">Compartir</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. REAL ACADEMIC PROGRESS PREVIEW (StudentHub Pillar B Slice)
// ─────────────────────────────────────────────────────────────
export function AcademicProgressPreview() {
  return (
    <div className="w-full rounded-3xl overflow-hidden bg-white/90 dark:bg-slate-900/90 border border-black/[0.08] dark:border-white/[0.08] shadow-2xl backdrop-blur-xl p-5 select-none font-sans text-left">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-on-surface">Avance en la Carrera</h4>
            <p className="font-mono text-[10px] text-on-surface-variant">Plan Oficial 2023 · ISI UTN FRC</p>
          </div>
        </div>
        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 shadow-xs">
          62% Completado
        </span>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5 mb-4">
        <div className="w-full h-3 bg-black/[0.05] dark:bg-white/[0.06] rounded-full overflow-hidden p-0.5 border border-black/[0.04] dark:border-white/[0.05]">
          <div 
            className="h-full bg-gradient-to-r from-amber-500 via-emerald-500 to-cyan-500 rounded-full transition-all duration-500"
            style={{ width: "62%" }}
          />
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-on-surface-variant">
          <span>Ingreso</span>
          <span className="font-bold text-amber-500">4.º Año en curso</span>
          <span>Título de Grado</span>
        </div>
      </div>

      {/* 4 Academic Pillars Metric Cards */}
      <div className="grid grid-cols-2 gap-2 mb-3 text-xs font-mono">
        <div className="p-3 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[10px] text-on-surface-variant block">Obligatorias Aprobadas</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="font-black text-base text-on-surface">30</span>
            <span className="text-[10px] text-on-surface-variant">/ 48</span>
          </div>
          <span className="text-[9px] text-cyan-600 dark:text-cyan-400 font-bold block mt-0.5">
            +4 cursando ahora
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[10px] text-on-surface-variant block">Créditos Electivos</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="font-black text-base text-purple-600 dark:text-purple-400">14</span>
            <span className="text-[10px] text-on-surface-variant">/ 20 cr</span>
          </div>
          <span className="text-[9px] text-purple-600 dark:text-purple-400 font-bold block mt-0.5">
            3 materias electivas
          </span>
        </div>
      </div>

      {/* Mini Status Breakdown Chips */}
      <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-1.5 font-mono text-[10px]">
        <span className="flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          30 Aprobadas
        </span>
        <span className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          5 Regulares
        </span>
        <span className="flex items-center gap-1 font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-md">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
          4 Cursando
        </span>
        <span className="flex items-center gap-1 text-on-surface-variant bg-black/[0.03] dark:bg-white/[0.04] px-2 py-0.5 rounded-md">
          9 Pendientes
        </span>
      </div>
    </div>
  );
}
