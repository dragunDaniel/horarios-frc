"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { 
  Calendar, 
  TrendingUp, 
  Edit, 
  Share2, 
  Clock, 
  MapPin, 
  User, 
  CheckCircle2, 
  Award, 
  ArrowRight, 
  Sparkles,
  BookOpen,
  GraduationCap,
  ChevronRight,
  Sun,
  Moon,
  Zap
} from "lucide-react";
import { Spinner } from "@/components/ui/LoadingState";
import { getSubjectColors } from "@/lib/colors";

export default function StudentHub() {
  const [profile, setProfile] = useState<any>(null);
  const [schedule, setSchedule] = useState<any[]>([]);
  const [materias, setMaterias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Selected day for the quick week preview (defaults to today)
  const currentJsDay = new Date().getDay(); // 0=Dom, 1=Lun ... 6=Sab
  const currentUtnDay = currentJsDay === 0 ? 1 : currentJsDay + 1; // 1=Dom, 2=Lun ... 7=Sab
  const [selectedDay, setSelectedDay] = useState<number>(currentUtnDay === 1 ? 2 : currentUtnDay);

  useEffect(() => {
    Promise.all([
      fetch("/api/perfil").then((r) => r.json()),
      fetch("/api/schedule").then((r) => r.json()),
      fetch("/api/progress").then((r) => r.json()),
    ])
      .then(([profData, schedData, progData]: [any, any, any]) => {
        if (profData && !profData.error) setProfile(profData);
        if (Array.isArray(schedData)) setSchedule(schedData);
        if (progData && progData.materias) setMaterias(progData.materias);
      })
      .catch((err) => console.error("Error loading dashboard data:", err))
      .finally(() => setLoading(false));
  }, []);

  // Today formatted date in Spanish
  const todayFormatted = useMemo(() => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: "short", 
      day: "numeric", 
      month: "short" 
    };
    const str = new Date().toLocaleDateString("es-AR", options);
    return str.charAt(0).toUpperCase() + str.slice(1);
  }, []);

  // Plan 2023 Progress Stats
  const stats = useMemo(() => {
    const obligatorias = materias.filter((m) => m.tipo !== "electiva");
    const electivas = materias.filter((m) => m.tipo === "electiva");

    const totalObligatorias = obligatorias.length;
    const obligatoriasAprobadas = obligatorias.filter((m) => m.estado === "aprobada").length;
    const cursando = materias.filter((m) => m.estado === "cursando").length;

    // Electives credits per level (3°: 4, 4°: 6, 5°: 10)
    const reqPorNivel: Record<number, number> = { 3: 4, 4: 6, 5: 10 };
    const creditosAprobadosPorNivel: Record<number, number> = { 3: 0, 4: 0, 5: 0 };

    electivas.forEach((e) => {
      if (e.estado === "aprobada") {
        const cr = (e.creditos && e.creditos > 0) ? e.creditos : (e.nombre.toLowerCase().includes("backend") ? 4 : 3);
        const n = e.nivel;
        if (creditosAprobadosPorNivel[n] !== undefined) {
          creditosAprobadosPorNivel[n] += cr;
        }
      }
    });

    let totalCreditosElectivas = 0;
    [3, 4, 5].forEach((lvl) => {
      const cap = Math.min(creditosAprobadosPorNivel[lvl], reqPorNivel[lvl]);
      totalCreditosElectivas += cap;
    });

    const totalUnits = totalObligatorias + 20;
    const approvedUnits = obligatoriasAprobadas + totalCreditosElectivas;
    const percent = totalUnits > 0 ? Math.round((approvedUnits / totalUnits) * 100) : 0;

    return {
      totalObligatorias,
      obligatoriasAprobadas,
      cursando,
      totalCreditosElectivas,
      percent: Math.min(100, percent),
    };
  }, [materias]);

  // Classes for the selected day in the preview
  const selectedDayClasses = useMemo(() => {
    return schedule
      .filter((s) => s.dia_semana === selectedDay)
      .sort((a, b) => a.hora_inicio.localeCompare(b.hora_inicio));
  }, [schedule, selectedDay]);

  // Today's classes
  const todayClasses = useMemo(() => {
    return schedule
      .filter((s) => s.dia_semana === currentUtnDay)
      .sort((a, b) => a.hora_inicio.localeCompare(b.hora_inicio));
  }, [schedule, currentUtnDay]);

  const daysOfWeek = [
    { num: 2, label: "LUN", full: "Lunes" },
    { num: 3, label: "MAR", full: "Martes" },
    { num: 4, label: "MIÉ", full: "Miércoles" },
    { num: 5, label: "JUE", full: "Jueves" },
    { num: 6, label: "VIE", full: "Viernes" },
    { num: 7, label: "SÁB", full: "Sábado" },
  ];

  if (loading) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center gap-3">
        <Spinner size="xl" color="text-primary" />
        <p className="font-mono text-xs text-on-surface-variant animate-pulse">
          Cargando tu espacio estudiantil...
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 max-w-5xl mx-auto pb-28 pt-2 lg:pt-6 px-4 select-none">
      
      {/* 1. Mobile-First Greeting Header */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-600 text-white font-bold text-lg flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
            {profile?.nombre_visible?.substring(0, 2).toUpperCase() || "UT"}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">
                {todayFormatted} • Plan 2023 ISI
              </span>
            </div>
            <h1 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface leading-tight">
              Hola, {profile?.nombre_visible?.split(" ")[0] || "Estudiante"} 👋
            </h1>
          </div>
        </div>

        {profile?.legajo && (
          <div className="hidden sm:flex items-center font-mono text-xs text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-xl font-bold">
            Legajo {profile.legajo}
          </div>
        )}
      </div>

      {/* 2. THE TWO CORE PILLARS (Front & Center High-Impact Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Pillar A: Mi Horario Semanal */}
        <div className="bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-5 shadow-sm hover:border-primary/40 transition-all flex flex-col justify-between relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-on-surface">Mi Horario de Clases</h3>
                  <p className="font-mono text-[10px] text-on-surface-variant">
                    {schedule.length} materias inscriptas
                  </p>
                </div>
              </div>
              <Link
                href="/dashboard/horario"
                className="font-mono text-[11px] font-bold text-primary hover:underline flex items-center gap-0.5 bg-primary/10 px-2.5 py-1 rounded-xl border border-primary/20"
              >
                <span>Ver Grilla</span>
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Day Selector Pills */}
            <div className="grid grid-cols-6 gap-1 mb-3">
              {daysOfWeek.map((d) => {
                const isSelected = selectedDay === d.num;
                const isToday = currentUtnDay === d.num;
                const count = schedule.filter((s) => s.dia_semana === d.num).length;

                return (
                  <button
                    key={d.num}
                    type="button"
                    onClick={() => setSelectedDay(d.num)}
                    className={`py-1.5 px-1 rounded-xl font-mono flex flex-col items-center justify-center transition-all border ${
                      isSelected
                        ? "bg-primary text-white border-primary shadow-sm shadow-blue-500/20"
                        : "bg-surface-container/60 border-slate-200/60 dark:border-slate-800/60 text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                  >
                    <span className="text-[10px] font-bold">{d.label}</span>
                    <span className={`text-[8px] ${isSelected ? "text-blue-100" : "opacity-60"}`}>
                      {count > 0 ? count : "-"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Day Classes Mini List */}
            <div className="space-y-1.5 min-h-[90px]">
              {selectedDayClasses.length === 0 ? (
                <div className="py-4 text-center font-mono text-xs text-on-surface-variant bg-surface-container/30 rounded-2xl border border-slate-200/40 dark:border-slate-800/40">
                  Sin materias agendadas para este día.
                </div>
              ) : (
                selectedDayClasses.slice(0, 3).map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-2xl bg-surface-container/80 border border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between gap-2.5 shadow-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <h5 className="font-bold text-xs text-on-surface truncate">
                        {item.materia}
                      </h5>
                      <div className="flex items-center gap-1.5 mt-0.5 font-mono text-[10px] text-on-surface-variant">
                        <span className="font-bold text-primary flex items-center gap-0.5">
                          <MapPin className="w-3 h-3 text-primary shrink-0" />
                          {item.aula_oficial || "Aula TBD"}
                        </span>
                        <span>•</span>
                        <span className="truncate">{item.docente || "A designar"}</span>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-lg border border-primary/20 shrink-0">
                      {item.hora_inicio} - {item.hora_fin}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between font-mono text-xs">
            <Link
              href="/dashboard/configurar-horario"
              className="text-primary hover:underline font-bold flex items-center gap-1"
            >
              <Edit className="w-3.5 h-3.5" />
              <span>Modificar Comisiones</span>
            </Link>
            <Link
              href="/dashboard/horario"
              className="text-on-surface-variant hover:text-on-surface flex items-center gap-0.5"
            >
              <span>Horario Completo</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Pillar B: Árbol de Correlativas & Plan */}
        <div className="bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-5 shadow-sm hover:border-emerald-500/40 transition-all flex flex-col justify-between relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-on-surface">Árbol de Correlativas</h3>
                  <p className="font-mono text-[10px] text-on-surface-variant">
                    Plan Oficial 2023 · ISI UTN FRC
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                {stats.percent}% Completado
              </span>
            </div>

            {/* Progress Bar & Badges */}
            <div className="space-y-2.5 mb-3">
              <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden border border-slate-200/60 dark:border-slate-800/60">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full transition-all duration-500"
                  style={{ width: `${stats.percent}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-2xl bg-surface-container/60 border border-slate-200/50 dark:border-slate-800/50">
                  <span className="text-[10px] text-on-surface-variant block">Obligatorias</span>
                  <span className="font-bold text-on-surface">
                    {stats.obligatoriasAprobadas} / {stats.totalObligatorias}
                  </span>
                </div>
                <div className="p-2.5 rounded-2xl bg-surface-container/60 border border-slate-200/50 dark:border-slate-800/50">
                  <span className="text-[10px] text-on-surface-variant block">Créditos Electivos</span>
                  <span className="font-bold text-purple-600 dark:text-purple-400">
                    {stats.totalCreditosElectivas} / 20 cr
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between font-mono text-xs">
            <Link
              href="/dashboard/academico"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition shadow-sm"
            >
              <span>Explorar Grafo de Correlativas</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>

      {/* 3. QUICK NAVIGATION TILES */}
      <div className="space-y-2.5">
        <h3 className="font-headline-sm text-sm font-bold text-on-surface px-1">
          Accesos Rápidos
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          
          <Link
            href="/dashboard/horario"
            className="bg-white/80 dark:bg-slate-900/80 hover:bg-surface-container border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-3.5 transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5 flex flex-col justify-between"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-2">
              <Calendar className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-xs text-on-surface">Mi Horario</h4>
            <span className="font-mono text-[10px] text-on-surface-variant">Grilla semanal</span>
          </Link>

          <Link
            href="/dashboard/academico"
            className="bg-white/80 dark:bg-slate-900/80 hover:bg-surface-container border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-3.5 transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5 flex flex-col justify-between"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-2">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-xs text-on-surface">Plan & Grafo</h4>
            <span className="font-mono text-[10px] text-on-surface-variant">Correlativas</span>
          </Link>

          <Link
            href="/dashboard/configurar-horario"
            className="bg-white/80 dark:bg-slate-900/80 hover:bg-surface-container border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-3.5 transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5 flex flex-col justify-between"
          >
            <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-2">
              <Edit className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-xs text-on-surface">Armar Horario</h4>
            <span className="font-mono text-[10px] text-on-surface-variant">Inscripción</span>
          </Link>

          <Link
            href="/dashboard/compartir"
            className="bg-white/80 dark:bg-slate-900/80 hover:bg-surface-container border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-3.5 transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5 flex flex-col justify-between"
          >
            <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 mb-2">
              <Share2 className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-xs text-on-surface">Compartir QR</h4>
            <span className="font-mono text-[10px] text-on-surface-variant">Compañeros</span>
          </Link>

        </div>
      </div>

    </div>
  );
}

