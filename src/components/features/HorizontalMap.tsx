"use client";

import { useEffect, useState, useMemo } from "react";
import { 
  CheckCircle2, 
  Clock, 
  Hourglass, 
  Lock, 
  Search, 
  ArrowUpDown,
  ChevronDown,
  GraduationCap,
  Sparkles,
  Maximize2,
  Minimize2
} from "lucide-react";
import { AcademicPlanSkeleton, Spinner } from "@/components/ui/LoadingState";

interface Materia {
  id: number;
  nombre: string;
  nivel: number;
  codigo: string;
  carga_horaria_semanal?: number;
  modalidad?: string;
  estado: "aprobada" | "regular" | "cursando" | "pendiente";
}

export default function HorizontalMap() {
  const [loading, setLoading] = useState(true);
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [openYears, setOpenYears] = useState<Set<number>>(new Set()); // Ocultos por defecto
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const fetchProgress = () => {
    fetch("/api/progress", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: any) => {
        if (data.materias) {
          setMaterias(data.materias);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  // Auto-expand years that have search matches when searching
  useEffect(() => {
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      const matchingYears = new Set<number>();
      materias.forEach((m) => {
        if (m.nombre.toLowerCase().includes(q) || m.codigo?.toLowerCase().includes(q)) {
          matchingYears.add(m.nivel);
        }
      });
      setOpenYears(matchingYears);
    }
  }, [searchQuery, materias]);

  const handleQuickStatusChange = async (materiaId: number, newStatus: string) => {
    setUpdatingId(materiaId);
    // Optimistic update
    setMaterias((prev) =>
      prev.map((m) => (m.id === materiaId ? { ...m, estado: newStatus as any } : m))
    );

    try {
      await fetch("/api/progress/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ materia_id: materiaId, estado: newStatus }),
      });
    } catch (e) {
      console.error(e);
      fetchProgress();
    } finally {
      setUpdatingId(null);
    }
  };

  const toggleYear = (year: number) => {
    setOpenYears((prev) => {
      const next = new Set(prev);
      if (next.has(year)) {
        next.delete(year);
      } else {
        next.add(year);
      }
      return next;
    });
  };

  const toggleAllYears = () => {
    if (openYears.size === 5) {
      setOpenYears(new Set());
    } else {
      setOpenYears(new Set([1, 2, 3, 4, 5]));
    }
  };

  // Global calculations
  const stats = useMemo(() => {
    const total = materias.length || 1;
    const aprobadas = materias.filter((m) => m.estado === "aprobada").length;
    const regulares = materias.filter((m) => m.estado === "regular").length;
    const cursando = materias.filter((m) => m.estado === "cursando").length;
    const pendientes = materias.filter((m) => m.estado === "pendiente" || !m.estado).length;

    const percentAprobadas = Math.round((aprobadas / total) * 100);
    const percentRegulares = Math.round((regulares / total) * 100);
    const percentCursando = Math.round((cursando / total) * 100);

    return {
      total: materias.length,
      aprobadas,
      regulares,
      cursando,
      pendientes,
      percentAprobadas,
      percentRegulares,
      percentCursando,
    };
  }, [materias]);

  const baseYears = [1, 2, 3, 4, 5];
  const orderedYears = useMemo(() => {
    return sortOrder === "asc" ? [...baseYears] : [...baseYears].reverse();
  }, [sortOrder]);

  // Stats per year
  const yearStats = useMemo(() => {
    const map: Record<number, { total: number; aprobadas: number; percent: number }> = {};
    baseYears.forEach((y) => {
      const yearMats = materias.filter((m) => m.nivel === y);
      const total = yearMats.length;
      const aprobadas = yearMats.filter((m) => m.estado === "aprobada").length;
      const percent = total > 0 ? Math.round((aprobadas / total) * 100) : 0;
      map[y] = { total, aprobadas, percent };
    });
    return map;
  }, [materias]);

  // Filtered materias
  const filteredMaterias = useMemo(() => {
    return materias.filter((m) => {
      // Status filter
      if (statusFilter !== "all" && m.estado !== statusFilter) return false;
      // Search filter
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesName = m.nombre.toLowerCase().includes(q);
        const matchesCode = m.codigo?.toLowerCase().includes(q);
        if (!matchesName && !matchesCode) return false;
      }
      return true;
    });
  }, [materias, statusFilter, searchQuery]);

  const getStatusBadge = (estado: string) => {
    switch (estado) {
      case "aprobada":
        return {
          icon: CheckCircle2,
          label: "Aprobada",
          badgeClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
          cardBorder: "hover:border-emerald-500/50",
          dotColor: "bg-emerald-500",
        };
      case "regular":
        return {
          icon: Hourglass,
          label: "Regular",
          badgeClass: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
          cardBorder: "hover:border-amber-500/50",
          dotColor: "bg-amber-500",
        };
      case "cursando":
        return {
          icon: Clock,
          label: "Cursando",
          badgeClass: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30 ring-1 ring-blue-500/20",
          cardBorder: "hover:border-blue-500/50",
          dotColor: "bg-blue-500",
        };
      default:
        return {
          icon: Lock,
          label: "Pendiente",
          badgeClass: "bg-surface-container-high text-on-surface-variant border-outline-variant/40",
          cardBorder: "hover:border-outline",
          dotColor: "bg-on-surface-variant/40",
        };
    }
  };

  const getYearName = (y: number) => {
    const names: Record<number, string> = {
      1: "1.º Año • Nivel Inicial",
      2: "2.º Año • Fundamentos",
      3: "3.º Año • Ciclo Intermedio",
      4: "4.º Año • Especialización",
      5: "5.º Año • Ciclo Superior",
    };
    return names[y] || `${y}.º Año`;
  };

  if (loading) {
    return (
      <div className="h-full overflow-y-auto hide-scrollbar">
        <AcademicPlanSkeleton />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-36 px-4 lg:px-gutter pt-2 lg:pt-4 hide-scrollbar select-none">
      {/* KPI & Summary Card */}
      <div className="bg-surface-container border border-outline-variant rounded-2xl p-4 sm:p-6 mb-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Progress gauge and title */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-inner">
              <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-primary opacity-90" />
              <div className="absolute -bottom-1 -right-1 bg-primary text-background font-mono text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded-md shadow">
                {stats.percentAprobadas}%
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-[10px] tracking-widest text-primary uppercase font-bold bg-primary/10 px-2 py-0.5 rounded">
                  Plan Sistemas
                </span>
                <span className="font-mono text-[11px] text-on-surface-variant">
                  {stats.aprobadas} de {stats.total} aprobadas
                </span>
              </div>
              <h2 className="font-headline-sm font-bold text-primary">Progreso de Carrera</h2>
              <p className="font-body-sm text-on-surface-variant text-xs sm:text-sm">
                Seguimiento visual del plan de estudios y estado de cursado.
              </p>
            </div>
          </div>

          {/* Quick Metrics Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 w-full lg:w-auto">
            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-2.5 sm:p-3 flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Aprobadas
              </span>
              <span className="font-headline-sm font-bold text-primary mt-1">{stats.aprobadas}</span>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-2.5 sm:p-3 flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500" /> Regulares
              </span>
              <span className="font-headline-sm font-bold text-primary mt-1">{stats.regulares}</span>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-2.5 sm:p-3 flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-wider text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500" /> Cursando
              </span>
              <span className="font-headline-sm font-bold text-primary mt-1">{stats.cursando}</span>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-2.5 sm:p-3 flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-on-surface-variant/40" /> Pendientes
              </span>
              <span className="font-headline-sm font-bold text-primary mt-1">{stats.pendientes}</span>
            </div>
          </div>
        </div>

        {/* Stacked Visual Progress Bar */}
        <div className="mt-5 pt-4 border-t border-outline-variant/50">
          <div className="flex justify-between items-center text-xs font-mono text-on-surface-variant mb-2">
            <span>Avance general del plan</span>
            <span className="font-bold text-primary">{stats.percentAprobadas}% Aprobado</span>
          </div>
          <div className="h-3 w-full bg-surface-container-lowest border border-outline-variant rounded-full overflow-hidden flex p-0.5 gap-0.5 shadow-inner">
            <div 
              style={{ width: `${stats.percentAprobadas}%` }} 
              className="h-full bg-emerald-500 rounded-l-full transition-all duration-700" 
              title={`Aprobadas: ${stats.percentAprobadas}%`}
            />
            <div 
              style={{ width: `${stats.percentRegulares}%` }} 
              className="h-full bg-amber-500 transition-all duration-700" 
              title={`Regulares: ${stats.percentRegulares}%`}
            />
            <div 
              style={{ width: `${stats.percentCursando}%` }} 
              className="h-full bg-blue-500 transition-all duration-700" 
              title={`Cursando: ${stats.percentCursando}%`}
            />
          </div>
        </div>
      </div>

      {/* Modern Filter and Action Toolbar (Clean without overlapping) */}
      <div className="flex flex-col gap-3 mb-6">
        {/* Search Bar */}
        <div className="relative w-full">
          <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar materia o código..."
            className="w-full bg-surface-container border border-outline-variant text-primary pl-10 pr-4 py-2.5 rounded-xl font-body-sm text-sm focus:outline-none focus:border-primary transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-on-surface-variant hover:text-primary px-1.5 py-0.5 bg-surface-container-high rounded"
            >
              ✕
            </button>
          )}
        </div>

        {/* Filters and Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Status Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 hide-scrollbar">
            {[
              { id: "all", label: "Todas" },
              { id: "aprobada", label: "Aprobadas" },
              { id: "regular", label: "Regulares" },
              { id: "cursando", label: "Cursando" },
              { id: "pendiente", label: "Pendientes" },
            ].map((f) => {
              const active = statusFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setStatusFilter(f.id)}
                  className={`px-3 py-1.5 font-mono text-[11px] font-bold rounded-lg transition-all whitespace-nowrap border ${
                    active
                      ? "bg-primary text-background border-primary shadow-sm"
                      : "bg-surface-container border-outline-variant/60 text-on-surface-variant hover:text-primary hover:bg-surface-container-high"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Action buttons: Sort and Expand/Collapse All */}
          <div className="flex items-center gap-2">
            {/* Sort Order Button */}
            <button
              onClick={() => setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container border border-outline-variant/70 rounded-lg font-mono text-[11px] font-bold text-primary hover:bg-surface-container-high transition-colors shadow-sm"
              title="Cambiar orden de años"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-on-surface-variant" />
              <span>{sortOrder === "asc" ? "1.º → 5.º" : "5.º → 1.º"}</span>
            </button>

            {/* Expand / Collapse All */}
            <button
              onClick={toggleAllYears}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container border border-outline-variant/70 rounded-lg font-mono text-[11px] font-bold text-primary hover:bg-surface-container-high transition-colors shadow-sm"
              title={openYears.size === 5 ? "Colapsar todos los años" : "Desplegar todos los años"}
            >
              {openYears.size === 5 ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 text-on-surface-variant" />
                  <span className="hidden sm:inline">Colapsar</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-on-surface-variant" />
                  <span className="hidden sm:inline">Desplegar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area: Collapsible Year Accordions */}
      <div className="space-y-4">
        {orderedYears.map((year) => {
          const yearMats = filteredMaterias.filter((m) => m.nivel === year);
          const stat = yearStats[year] || { total: 0, aprobadas: 0, percent: 0 };
          const isOpen = openYears.has(year);

          if (yearMats.length === 0 && searchQuery) {
            return null; // Skip empty years when filtering
          }

          return (
            <div
              key={year}
              className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-sm transition-all duration-200"
            >
              {/* Year Accordion Header */}
              <button
                type="button"
                onClick={() => toggleYear(year)}
                className="w-full p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:bg-surface-container/60 transition-colors select-none"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-surface-container flex items-center justify-center font-mono text-sm font-bold text-primary border border-outline-variant shrink-0">
                    {year}º
                  </div>
                  <div>
                    <h3 className="font-headline-sm font-bold text-primary leading-tight">
                      {getYearName(year)}
                    </h3>
                    <p className="font-mono text-[11px] text-on-surface-variant mt-0.5">
                      {stat.aprobadas} de {stat.total} materias aprobadas ({stat.percent}%)
                    </p>
                  </div>
                </div>

                {/* Right Header: Mini Progress + Chevron */}
                <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-outline-variant/40">
                  <div className="flex items-center gap-2.5 w-36 sm:w-40">
                    <div className="flex-1 h-2 bg-surface-container rounded-full overflow-hidden border border-outline-variant/60">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-500 rounded-full"
                        style={{ width: `${stat.percent}%` }}
                      />
                    </div>
                    <span className="font-mono text-[11px] font-bold text-primary shrink-0">
                      {stat.percent}%
                    </span>
                  </div>

                  <div
                    className={`w-7 h-7 rounded-lg bg-surface-container border border-outline-variant flex items-center justify-center text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-surface-container-high" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </button>

              {/* Collapsible Subject Cards Grid */}
              {isOpen && (
                <div className="p-4 sm:p-6 pt-2 border-t border-outline-variant/60 bg-surface-container/20">
                  {yearMats.length === 0 ? (
                    <div className="py-6 text-center font-mono text-xs text-on-surface-variant">
                      No hay materias que coincidan con el filtro actual en este año.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
                      {yearMats.map((subject) => {
                        const badge = getStatusBadge(subject.estado);
                        const Icon = badge.icon;
                        const isUpdating = updatingId === subject.id;

                        return (
                          <div
                            key={subject.id}
                            className={`group bg-surface-container border border-outline-variant/70 rounded-xl p-4 transition-all duration-200 shadow-sm flex flex-col justify-between ${badge.cardBorder} hover:shadow-md`}
                          >
                            {/* Top: Badges and Codes */}
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-2.5">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-mono text-[10px] text-on-surface-variant bg-surface-container-lowest border border-outline-variant/50 px-2 py-0.5 rounded font-medium">
                                    {subject.codigo || `MAT-${subject.id}`}
                                  </span>
                                  <span className="font-mono text-[10px] text-on-surface-variant bg-surface-container-lowest border border-outline-variant/50 px-1.5 py-0.5 rounded">
                                    {subject.modalidad === "A" ? "Anual" : "Cuatrimestral"}
                                  </span>
                                </div>

                                {/* Status Pill */}
                                <span
                                  className={`flex items-center gap-1.5 font-mono text-[10px] font-bold px-2.5 py-1 rounded-md border ${badge.badgeClass}`}
                                >
                                  <Icon className="w-3.5 h-3.5 shrink-0" />
                                  <span>{badge.label}</span>
                                </span>
                              </div>

                              {/* Subject Name */}
                              <h4 className="font-body-md font-bold text-on-surface leading-snug mb-1 group-hover:text-primary transition-colors">
                                {subject.nombre}
                              </h4>
                              {subject.carga_horaria_semanal && (
                                <p className="font-mono text-[10px] text-on-surface-variant opacity-80">
                                  Carga: {subject.carga_horaria_semanal} hs/semanales
                                </p>
                              )}
                            </div>

                            {/* Bottom: Quick Status Changer */}
                            <div className="mt-4 pt-3 border-t border-outline-variant/40 flex items-center justify-between">
                              <span className="font-mono text-[9px] text-on-surface-variant uppercase tracking-wider">
                                Cambiar estado:
                              </span>
                              <div className="flex items-center gap-1">
                                {[
                                  { id: "aprobada", label: "A", title: "Marcar Aprobada", bg: "hover:bg-emerald-500/20 hover:text-emerald-500 hover:border-emerald-500/40" },
                                  { id: "regular", label: "R", title: "Marcar Regular", bg: "hover:bg-amber-500/20 hover:text-amber-500 hover:border-amber-500/40" },
                                  { id: "cursando", label: "C", title: "Marcar Cursando", bg: "hover:bg-blue-500/20 hover:text-blue-500 hover:border-blue-500/40" },
                                  { id: "pendiente", label: "P", title: "Marcar Pendiente", bg: "hover:bg-surface-variant hover:text-primary" },
                                ].map((opt) => {
                                  const isCurrent = subject.estado === opt.id;
                                  return (
                                    <button
                                      key={opt.id}
                                      disabled={isUpdating}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleQuickStatusChange(subject.id, opt.id);
                                      }}
                                      title={opt.title}
                                      className={`w-6 h-6 rounded font-mono text-[10px] font-bold border transition-colors flex items-center justify-center ${
                                        isCurrent
                                          ? "bg-primary text-background border-primary shadow-sm"
                                          : `bg-surface-container-lowest border-outline-variant/60 text-on-surface-variant ${opt.bg}`
                                      }`}
                                    >
                                      {isUpdating && isCurrent ? (
                                        <span className="w-2.5 h-2.5 rounded-full border-[1.5px] border-current border-t-transparent animate-spin inline-block" />
                                      ) : (
                                        opt.label
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {filteredMaterias.length === 0 && (
          <div className="p-12 text-center bg-surface-container border border-outline-variant rounded-2xl">
            <Search className="w-8 h-8 text-on-surface-variant mx-auto mb-3 opacity-50" />
            <h4 className="font-headline-sm font-bold text-primary mb-1">No se encontraron materias</h4>
            <p className="font-body-sm text-on-surface-variant text-xs mb-4">
              Prueba cambiando los términos de búsqueda o los filtros activos.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("all");
              }}
              className="px-4 py-2 bg-surface-container-high border border-outline-variant rounded-xl font-mono text-xs text-primary font-bold hover:bg-surface-variant transition-colors"
            >
              Restablecer Filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
