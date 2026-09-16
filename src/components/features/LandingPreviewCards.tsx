"use client";

import Image from "next/image";

interface AppWindowMockupProps {
  src: string;
  alt: string;
  urlPath: string;
  glowColor?: "emerald" | "blue" | "cyan" | "purple" | "amber";
}

function AppWindowMockup({
  src,
  alt,
  urlPath,
  glowColor = "blue",
}: AppWindowMockupProps) {
  const glowStyles = {
    emerald: "shadow-emerald-500/10 group-hover:border-emerald-500/30",
    blue: "shadow-blue-500/10 group-hover:border-blue-500/30",
    cyan: "shadow-cyan-500/10 group-hover:border-cyan-500/30",
    purple: "shadow-purple-500/10 group-hover:border-purple-500/30",
    amber: "shadow-amber-500/10 group-hover:border-amber-500/30",
  }[glowColor];

  return (
    <div className={`group relative w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-950/90 border border-black/[0.08] dark:border-white/[0.10] shadow-2xl ${glowStyles} transition-all duration-500 hover:-translate-y-1`}>
      {/* App Window Titlebar */}
      <div className="px-4 py-2.5 bg-slate-900/90 border-b border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between gap-3">
        {/* Traffic Light Dots */}
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
        </div>

        {/* Browser URL Badge */}
        <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-md bg-black/20 dark:bg-white/5 border border-black/5 dark:border-white/5 text-[10px] sm:text-[11px] font-mono text-slate-400 max-w-[240px] sm:max-w-xs truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
          <span className="truncate">horarios-frc.pages.dev{urlPath}</span>
        </div>

        {/* Window controls placeholder */}
        <div className="w-8 flex justify-end">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider">UTN FRC</span>
        </div>
      </div>

      {/* Actual Screenshot Content */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />
        {/* Subtle inner vignette */}
        <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/10 dark:ring-white/5" />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. REAL SCHEDULE GRID SCREENSHOT
// ─────────────────────────────────────────────────────────────
export function ScheduleGridPreview() {
  return (
    <AppWindowMockup
      src="/screenshots/real_horario_grid.png"
      alt="Grilla Semanal de Horarios Oficial UTN FRC"
      urlPath="/dashboard/horario"
      glowColor="emerald"
    />
  );
}

// ─────────────────────────────────────────────────────────────
// 2. REAL GRAPH WITH SEARCH & FOCUS SCREENSHOT
// ─────────────────────────────────────────────────────────────
export function GraphInteractivePreview() {
  return (
    <AppWindowMockup
      src="/screenshots/real_grafo_foco.png"
      alt="Árbol Dinámico de Correlativas con Búsqueda y Enfoque"
      urlPath="/dashboard/academico"
      glowColor="blue"
    />
  );
}

// ─────────────────────────────────────────────────────────────
// 3. REAL DAY-BY-DAY SCHEDULE SCREENSHOT
// ─────────────────────────────────────────────────────────────
export function DayClassesPreview() {
  return (
    <AppWindowMockup
      src="/screenshots/real_horario_dia.png"
      alt="Horario por Día con Ubicación y Aulas"
      urlPath="/dashboard/horario?view=dia"
      glowColor="cyan"
    />
  );
}

// ─────────────────────────────────────────────────────────────
// 4. REAL EXPORT & SHARE MODAL SCREENSHOT
// ─────────────────────────────────────────────────────────────
export function ShareExportPreview() {
  return (
    <AppWindowMockup
      src="/screenshots/real_export_modal.png"
      alt="Exportar y Compartir Horario en PNG, PDF y WhatsApp"
      urlPath="/dashboard/horario#exportar"
      glowColor="purple"
    />
  );
}

// ─────────────────────────────────────────────────────────────
// 5. REAL DASHBOARD PROGRESS SCREENSHOT
// ─────────────────────────────────────────────────────────────
export function AcademicProgressPreview() {
  return (
    <AppWindowMockup
      src="/screenshots/real_dashboard.png"
      alt="Dashboard Académico con Seguimiento del Plan 2023"
      urlPath="/dashboard"
      glowColor="amber"
    />
  );
}
