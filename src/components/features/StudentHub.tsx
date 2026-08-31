"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { 
  Calendar, 
  TrendingUp, 
  Edit, 
  Share2, 
  Users, 
  Clock, 
  MapPin, 
  User, 
  CheckCircle2, 
  Award, 
  ArrowRight, 
  Sparkles,
  BookOpen,
  GraduationCap,
  ChevronRight
} from "lucide-react";
import { Spinner } from "@/components/ui/LoadingState";

export default function StudentHub() {
  const [profile, setProfile] = useState<any>(null);
  const [schedule, setSchedule] = useState<any[]>([]);
  const [materias, setMaterias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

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

  // Today's classes calculation
  const todayClasses = useMemo(() => {
    // JS: Sunday = 0, Monday = 1 ... Saturday = 6
    // UTN DB: Sunday = 1, Monday = 2, Tuesday = 3, Wednesday = 4, Thursday = 5, Friday = 6, Saturday = 7
    const jsDay = new Date().getDay();
    const utnDay = jsDay === 0 ? 1 : jsDay + 1;

    return schedule
      .filter((s) => s.dia_semana === utnDay)
      .sort((a, b) => a.hora_inicio.localeCompare(b.hora_inicio));
  }, [schedule]);

  // Today formatted date in Spanish
  const todayFormatted = useMemo(() => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: "long", 
      day: "numeric", 
      month: "long" 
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

  if (loading) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center gap-4">
        <Spinner size="xl" color="text-primary" />
        <p className="font-mono text-sm text-on-surface-variant animate-pulse">
          Cargando tu portal estudiantil...
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto pb-28 pt-2 lg:pt-6 px-4 select-none">
      
      {/* 1. Hero Greeting Banner */}
      <div className="relative overflow-hidden bg-surface-container border border-outline-variant rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-primary text-background font-headline-md text-2xl font-bold flex items-center justify-center shadow-lg shadow-primary/20 shrink-0">
              {profile?.nombre_visible?.substring(0, 2).toUpperCase() || "UT"}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="font-mono text-[10px] text-primary uppercase font-bold bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20">
                  Ingeniería en Sistemas • Plan 2023
                </span>
                {profile?.legajo && (
                  <span className="font-mono text-[11px] text-on-surface-variant">
                    Legajo {profile.legajo}
                  </span>
                )}
              </div>
              <h1 className="font-headline-lg text-2xl sm:text-3xl font-bold text-primary">
                ¡Hola, {profile?.nombre_visible?.split(" ")[0] || "Estudiante"}!
              </h1>
              <p className="font-body-sm text-on-surface-variant mt-0.5">
                {todayFormatted} • Todo lo que necesitas para tu cursado en un solo lugar.
              </p>
            </div>
          </div>

          <Link
            href="/dashboard/horario"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-background font-bold text-sm hover:bg-primary/90 transition-all shadow-md shrink-0 w-full sm:w-auto"
          >
            <Calendar className="w-4 h-4" />
            <span>Ver Mi Horario Completo</span>
          </Link>
        </div>
      </div>

      {/* 2. Main 2-Column Split: Today's Classes & Academic Progress Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left (2 Cols): Clases de Hoy */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-outline-variant/60 pb-3">
              <div className="flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-primary" />
                <h2 className="font-headline-sm text-lg font-bold text-primary">Clases de Hoy</h2>
              </div>
              <span className="font-mono text-xs text-on-surface-variant bg-surface-container px-2.5 py-1 rounded-md border border-outline-variant/50">
                {todayClasses.length} {todayClasses.length === 1 ? "materia" : "materias"}
              </span>
            </div>

            {todayClasses.length === 0 ? (
              <div className="py-8 text-center flex flex-col items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                  <Sparkles className="w-6 h-6 text-primary/70" />
                </div>
                <div>
                  <h3 className="font-headline-sm font-bold text-primary text-base">
                    ¡Hoy no tienes clases agendadas!
                  </h3>
                  <p className="font-mono text-xs text-on-surface-variant mt-1 max-w-sm">
                    Aprovecha el día para repasar, avanzar con tus electivas o consultar correlativas en el grafo.
                  </p>
                </div>
                <Link
                  href="/dashboard/horario"
                  className="mt-2 text-xs font-mono font-bold text-primary hover:underline flex items-center gap-1"
                >
                  Consultar horario de otros días <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {todayClasses.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-surface-container border border-outline-variant/70 hover:border-primary/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                          {item.hora_inicio} - {item.hora_fin}
                        </span>
                        {item.tipo === "electiva" && (
                          <span className="font-mono text-[10px] text-purple-600 dark:text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20 font-bold">
                            Electiva
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-base text-on-surface">{item.materia}</h4>
                      <div className="flex items-center gap-4 mt-1 font-mono text-xs text-on-surface-variant">
                        <span className="flex items-center gap-1">
                          <User className="w-3.5 h-3.5" /> {item.docente}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-secondary" /> {item.aula_oficial}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-outline-variant/40 flex justify-end">
            <Link
              href="/dashboard/configurar-horario"
              className="text-xs font-mono text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1"
            >
              ¿Necesitas cambiar o agregar una comisión? <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right (1 Col): Situación Académica Quick Widget */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-outline-variant/60 pb-3">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-primary" />
                <h2 className="font-headline-sm text-lg font-bold text-primary">Situación Académica</h2>
              </div>
            </div>

            {/* Gauge and numbers */}
            <div className="flex items-center gap-4 mb-5">
              <div className="relative w-16 h-16 rounded-2xl bg-surface-container flex items-center justify-center border border-outline-variant shrink-0">
                <span className="font-mono text-lg font-bold text-primary">{stats.percent}%</span>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
                  Avance Plan 2023
                </p>
                <p className="font-body-sm text-xs text-on-surface-variant mt-0.5">
                  Basado en obligatorias y 20 créditos de electivas.
                </p>
              </div>
            </div>

            {/* Mini metrics */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container border border-outline-variant/40 font-mono text-xs">
                <span className="text-on-surface-variant flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Obligatorias
                </span>
                <span className="font-bold text-primary">
                  {stats.obligatoriasAprobadas} / {stats.totalObligatorias}
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-purple-500/5 border border-purple-500/20 font-mono text-xs">
                <span className="text-purple-600 dark:text-purple-400 flex items-center gap-1.5 font-bold">
                  <Award className="w-3.5 h-3.5" /> Créditos Electivos
                </span>
                <span className="font-bold text-purple-600 dark:text-purple-400">
                  {stats.totalCreditosElectivas} / 20 cr
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container border border-outline-variant/40 font-mono text-xs">
                <span className="text-on-surface-variant flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-500" /> Cursando Ahora
                </span>
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {stats.cursando} materias
                </span>
              </div>
            </div>
          </div>

          <Link
            href="/dashboard/academico"
            className="mt-5 w-full py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant text-center font-mono text-xs font-bold text-primary transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Ver Plan & Grafo de Correlativas</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 3. The 4 Main Pillars (Hero Navigation Cards) */}
      <div>
        <div className="mb-4">
          <h3 className="font-headline-sm text-xl font-bold text-primary">Funciones Principales</h3>
          <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant">
            Acceso directo a las herramientas centrales de Horarios FRC.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Ver Horarios */}
          <Link
            href="/dashboard/horario"
            className="group bg-surface-container hover:bg-surface-container-high border border-outline-variant rounded-2xl p-5 transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-3.5 group-hover:scale-105 transition-transform">
                <Calendar className="w-5 h-5" />
              </div>
              <h4 className="font-headline-sm text-base font-bold text-primary mb-1">
                Mi Horario
              </h4>
              <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                Cuadrícula horaria completa de la semana y vista de lista de comisiones.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-outline-variant/40 flex items-center justify-between font-mono text-[11px] text-primary font-bold">
              <span>Abrir Horario</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 2: Plan & Grafo */}
          <Link
            href="/dashboard/academico"
            className="group bg-surface-container hover:bg-surface-container-high border border-outline-variant rounded-2xl p-5 transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3.5 group-hover:scale-105 transition-transform">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h4 className="font-headline-sm text-base font-bold text-primary mb-1">
                Plan & Grafo
              </h4>
              <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                Mapa de carrera interactivo, cálculo de créditos y grafo de correlativas.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-outline-variant/40 flex items-center justify-between font-mono text-[11px] text-primary font-bold">
              <span>Explorar Plan</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 3: Armar Horario */}
          <Link
            href="/dashboard/configurar-horario"
            className="group bg-surface-container hover:bg-surface-container-high border border-outline-variant rounded-2xl p-5 transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-3.5 group-hover:scale-105 transition-transform">
                <Edit className="w-5 h-5" />
              </div>
              <h4 className="font-headline-sm text-base font-bold text-primary mb-1">
                Armar Horario
              </h4>
              <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                Buscador de materias e inscripción en comisiones con actualización instantánea.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-outline-variant/40 flex items-center justify-between font-mono text-[11px] text-primary font-bold">
              <span>Inscribir Materias</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 4: Compartir / Compañeros */}
          <Link
            href="/dashboard/compartir"
            className="group bg-surface-container hover:bg-surface-container-high border border-outline-variant rounded-2xl p-5 transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-3.5 group-hover:scale-105 transition-transform">
                <Share2 className="w-5 h-5" />
              </div>
              <h4 className="font-headline-sm text-base font-bold text-primary mb-1">
                Compartir & QR
              </h4>
              <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                Genera tu código QR o consulta los horarios de tus compañeros de estudio.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-outline-variant/40 flex items-center justify-between font-mono text-[11px] text-primary font-bold">
              <span>Ver QR & Amigos</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

        </div>
      </div>

    </div>
  );
}
