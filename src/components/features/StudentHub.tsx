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
        const cr = e.creditos || 3;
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
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-lg flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
            {profile?.nombre_visible?.substring(0, 2).toUpperCase() || "UT"}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">
                {todayFormatted} • Plan 2023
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

      {/* 2. Hero Card: "Hoy / Próxima Clase" */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-surface-container to-surface-container-high border border-outline-variant p-5 sm:p-6 shadow-sm">
        {/* Glow accent */}
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3.5">
            <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-primary uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5" /> Clases de Hoy
            </span>
            <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface-variant">
              {todayClasses.length} {todayClasses.length === 1 ? "materia" : "materias"}
            </span>
          </div>

          {todayClasses.length === 0 ? (
            <div className="py-4 text-center flex flex-col items-center justify-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-1">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-headline-sm font-bold text-on-surface text-base">
                ¡Hoy no tienes clases agendadas!
              </h3>
              <p className="font-body-sm text-xs text-on-surface-variant max-w-xs">
                Aprovecha para descansar o consultar tu progreso y materias en el plan.
              </p>
              <Link
                href="/dashboard/horario"
                className="mt-2 text-xs font-mono font-bold text-primary hover:underline flex items-center gap-1"
              >
                Ver horario de la semana <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-2.5">
              {todayClasses.map((item, idx) => {
                const colorTheme = getSubjectColors(item.materia);
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-surface-container-lowest/80 backdrop-blur-md border border-outline-variant hover:border-primary/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
                          {item.hora_inicio} - {item.hora_fin}
                        </span>
                        {item.tipo === "electiva" && (
                          <span className="font-mono text-[10px] text-purple-600 dark:text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20 font-bold">
                            Electiva
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-sm sm:text-base text-on-surface leading-snug">
                        {item.materia}
                      </h4>
                      <div className="flex items-center gap-3 mt-1 font-mono text-xs text-on-surface-variant">
                        <span className="flex items-center gap-1 truncate max-w-[150px]">
                          <User className="w-3.5 h-3.5 text-on-surface-variant" /> {item.docente}
                        </span>
                        <span className="flex items-center gap-1 font-bold text-on-surface">
                          <MapPin className="w-3.5 h-3.5 text-blue-500" /> {item.aula_oficial}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 3. "Tu Semana de un Vistazo" - Mobile Horizontal Day Switcher */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-3xl p-4 sm:p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="font-headline-sm text-sm font-bold text-on-surface flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" /> Tu Semana de un Vistazo
          </h3>
          <Link
            href="/dashboard/horario"
            className="font-mono text-[11px] font-bold text-primary hover:underline flex items-center gap-0.5"
          >
            Grilla completa <ChevronRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Day Pills Bar */}
        <div className="grid grid-cols-6 gap-1.5 mb-3.5">
          {daysOfWeek.map((d) => {
            const isSelected = selectedDay === d.num;
            const isToday = currentUtnDay === d.num;
            const count = schedule.filter((s) => s.dia_semana === d.num).length;

            return (
              <button
                key={d.num}
                type="button"
                onClick={() => setSelectedDay(d.num)}
                className={`py-2 px-1 rounded-2xl font-mono flex flex-col items-center justify-center transition-all duration-200 border ${
                  isSelected
                    ? "bg-primary text-white border-primary shadow-md shadow-blue-500/20 scale-[1.02]"
                    : "bg-surface-container border-outline-variant/60 text-on-surface-variant hover:bg-surface-container-high"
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

        {/* Selected Day Content */}
        <div className="border-t border-outline-variant/50 pt-3">
          <div className="text-[11px] font-mono text-on-surface-variant mb-2 px-1">
            {daysOfWeek.find((d) => d.num === selectedDay)?.full} ({selectedDayClasses.length}{" "}
            {selectedDayClasses.length === 1 ? "clase" : "clases"})
          </div>

          {selectedDayClasses.length === 0 ? (
            <div className="py-4 text-center font-mono text-xs text-on-surface-variant">
              No tienes materias agendadas para este día.
            </div>
          ) : (
            <div className="space-y-2">
              {selectedDayClasses.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-surface-container border border-outline-variant/60 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <h5 className="font-bold text-xs sm:text-sm text-on-surface truncate">
                      {item.materia}
                    </h5>
                    <p className="font-mono text-[10px] text-on-surface-variant truncate">
                      {item.aula_oficial} • {item.docente}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-bold text-primary bg-primary/10 px-2 py-1 rounded-xl shrink-0 border border-primary/20">
                    {item.hora_inicio} - {item.hora_fin}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 4. Academic Progress Plan 2023 Mini-Card */}
      <Link
        href="/dashboard/academico"
        className="group relative overflow-hidden bg-gradient-to-br from-surface-container to-surface-container-high border border-outline-variant rounded-3xl p-5 shadow-sm hover:border-primary/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <div className="relative w-14 h-14 rounded-2xl bg-surface-container-lowest border border-outline-variant flex items-center justify-center shrink-0 shadow-inner">
            <span className="font-mono text-base font-bold text-primary">{stats.percent}%</span>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="font-mono text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                Plan 2023
              </span>
              <span className="font-mono text-xs text-on-surface-variant font-bold">
                {stats.obligatoriasAprobadas}/{stats.totalObligatorias} obligatorias
              </span>
            </div>
            <h3 className="font-headline-sm text-base font-bold text-on-surface">
              Progreso de Carrera
            </h3>
            <p className="font-mono text-[11px] text-purple-600 dark:text-purple-400 font-medium">
              ⚡ {stats.totalCreditosElectivas} / 20 créditos electivos acumulados
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end font-mono text-xs font-bold text-primary group-hover:translate-x-1 transition-transform">
          <span>Ver Mapa & Grafo</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      </Link>

      {/* 5. The 4 Main Pillars (Tactile 2x2 Touch Grid) */}
      <div>
        <h3 className="font-headline-sm text-base font-bold text-on-surface mb-3 px-1">
          Funciones Principales
        </h3>

        <div className="grid grid-cols-2 gap-3">
          
          {/* 1: Mi Horario */}
          <Link
            href="/dashboard/horario"
            className="group bg-surface-container-lowest hover:bg-surface-container border border-outline-variant rounded-3xl p-4 transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-2xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-3 group-hover:scale-105 transition-transform">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-on-surface mb-0.5">Mi Horario</h4>
              <p className="font-body-sm text-[11px] text-on-surface-variant leading-tight">
                Grilla y lista semanal
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-outline-variant/40 flex items-center justify-between font-mono text-[10px] text-primary font-bold">
              <span>Abrir</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* 2: Plan & Grafo */}
          <Link
            href="/dashboard/academico"
            className="group bg-surface-container-lowest hover:bg-surface-container border border-outline-variant rounded-3xl p-4 transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3 group-hover:scale-105 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-on-surface mb-0.5">Plan & Grafo</h4>
              <p className="font-body-sm text-[11px] text-on-surface-variant leading-tight">
                Materias y correlativas
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-outline-variant/40 flex items-center justify-between font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
              <span>Explorar</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* 3: Armar Horario */}
          <Link
            href="/dashboard/configurar-horario"
            className="group bg-surface-container-lowest hover:bg-surface-container border border-outline-variant rounded-3xl p-4 transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-2xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-3 group-hover:scale-105 transition-transform">
              <Edit className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-on-surface mb-0.5">Armar Horario</h4>
              <p className="font-body-sm text-[11px] text-on-surface-variant leading-tight">
                Inscribir comisiones
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-outline-variant/40 flex items-center justify-between font-mono text-[10px] text-purple-600 dark:text-purple-400 font-bold">
              <span>Inscribir</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* 4: Compartir QR */}
          <Link
            href="/dashboard/compartir"
            className="group bg-surface-container-lowest hover:bg-surface-container border border-outline-variant rounded-3xl p-4 transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400 mb-3 group-hover:scale-105 transition-transform">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-on-surface mb-0.5">Compartir QR</h4>
              <p className="font-body-sm text-[11px] text-on-surface-variant leading-tight">
                Ver amigos y escanear
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-outline-variant/40 flex items-center justify-between font-mono text-[10px] text-cyan-600 dark:text-cyan-400 font-bold">
              <span>Ver QR</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

        </div>
      </div>

    </div>
  );
}
