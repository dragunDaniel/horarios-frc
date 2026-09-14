"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, Clock, MapPin, User, CheckCircle2, AlertTriangle, Sparkles, BookOpen } from "lucide-react";
import { ListSkeleton } from "@/components/ui/LoadingState";

export const runtime = "edge";

const ACRONYMS_MAP: Record<string, string[]> = {
  "aga": ["álgebra y geometría analítica", "algebra", "aga", "geometria"],
  "ami": ["análisis matemático i", "analisis matematico 1", "am1", "ami"],
  "am1": ["análisis matemático i", "analisis matematico 1", "am1", "ami"],
  "aed": ["algoritmos y estructuras de datos", "algoritmos", "aed", "algo", "estructuras"],
  "aco": ["arquitectura de computadores", "arquitectura", "aco", "arqui"],
  "syd": ["sistemas y procesos de negocio", "sistemas y organizaciones", "spn", "syd"],
  "spn": ["sistemas y procesos de negocio", "sistemas y organizaciones", "spn", "syd"],
  "iyc": ["ingeniería y sociedad", "sociedad", "iys", "iyc"],
  "fis1": ["física i", "fisica 1", "fis1", "fisi"],
  "qui": ["química general", "quimica", "qui"],
  "ing1": ["inglés i", "ingles 1", "ing1"],
  "am2": ["análisis matemático ii", "analisis matematico 2", "am2", "amii"],
  "amii": ["análisis matemático ii", "analisis matematico 2", "am2", "amii"],
  "fis2": ["física ii", "fisica 2", "fis2", "fisii"],
  "ssl": ["sintaxis y semántica de los lenguajes", "sintaxis", "ssl", "semantica"],
  "asi": ["análisis de sistemas de información", "analisis de sistemas", "asi"],
  "so": ["sistemas operativos", "sistemas operativos", "so", "sop"],
  "sop": ["sistemas operativos", "sistemas operativos", "so", "sop"],
  "ppr": ["paradigmas de programación", "paradigmas", "ppr"],
  "est": ["probabilidad y estadística", "estadistica", "probabilidad", "est", "pye"],
  "pye": ["probabilidad y estadística", "estadistica", "probabilidad", "est", "pye"],
  "dsi": ["diseño de sistemas", "diseno de sistemas", "dsi"],
  "com": ["comunicación de datos", "comunicacion de datos", "com", "comu"],
  "comu": ["comunicación de datos", "comunicacion de datos", "com", "comu"],
  "gdd": ["gestión de datos", "gestion de datos", "gdd", "bd", "base de datos"],
  "bd": ["gestión de datos", "gestion de datos", "gdd", "bd", "base de datos"],
  "sim": ["modelos y simulación", "simulacion", "modelos", "sim", "mys"],
  "mys": ["modelos y simulación", "simulacion", "modelos", "sim", "mys"],
  "isw": ["ingeniería y calidad de software", "ingenieria de software", "calidad de software", "isw", "isc"],
  "isc": ["ingeniería y calidad de software", "ingenieria de software", "calidad de software", "isw", "isc"],
  "red": ["redes de información", "redes", "red"],
  "redes": ["redes de información", "redes", "red"],
  "ia": ["inteligencia artificial", "ia"],
  "pfi": ["proyecto final", "proyecto", "tesis", "pfi"],
};

function matchesSearch(nombre: string, codigo: string | undefined, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase().trim();
  const name = nombre.toLowerCase();
  const code = (codigo || "").toLowerCase();

  if (name.includes(q) || code.includes(q)) return true;

  for (const [acronym, keywords] of Object.entries(ACRONYMS_MAP)) {
    if (q === acronym || acronym.startsWith(q) || q.startsWith(acronym)) {
      if (keywords.some((k) => name.includes(k))) return true;
    }
  }

  const stopWords = ["de", "y", "en", "el", "la", "los", "las", "del", "e", "i", "ii"];
  const initials = name
    .split(/\s+/)
    .filter((word) => !stopWords.includes(word))
    .map((word) => word[0])
    .join("");

  if (initials.includes(q) || q.includes(initials)) return true;

  return false;
}

export default function ConfigurarHorarioPage() {
  const [materias, setMaterias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedMateria, setSelectedMateria] = useState<any | null>(null);
  const [loadingEnroll, setLoadingEnroll] = useState<{ id: number; action: "enrolling" | "unenrolling" } | null>(null);
  const router = useRouter();

  const fetchMaterias = async () => {
    try {
      const res = await fetch("/api/subjects");
      const data = await res.json();
      if (Array.isArray(data)) {
        setMaterias(data);
        if (selectedMateria) {
          const updated = data.find((m: any) => m.id === selectedMateria.id);
          if (updated) setSelectedMateria(updated);
        } else if (data.length > 0 && !selectedMateria) {
          setSelectedMateria(data[0]);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaterias();
  }, []);

  // Compute all currently enrolled schedule blocks across all subjects for overlap conflict detection
  const enrolledBlocks = useMemo(() => {
    const blocks: Array<{
      materia_id: number;
      materia_nombre: string;
      comision_id: number;
      comision_nombre: string;
      dia_semana: number;
      hora_inicio: string;
      hora_fin: string;
    }> = [];

    materias.forEach((m) => {
      m.comisiones?.forEach((c: any) => {
        if (c.isEnrolled) {
          c.horarios?.forEach((h: any) => {
            blocks.push({
              materia_id: m.id,
              materia_nombre: m.nombre,
              comision_id: c.id,
              comision_nombre: c.nombre,
              dia_semana: h.dia_semana,
              hora_inicio: h.hora_inicio,
              hora_fin: h.hora_fin,
            });
          });
        }
      });
    });

    return blocks;
  }, [materias]);

  // Check if a commission conflicts with any currently enrolled commission from a DIFFERENT subject
  const checkCommissionConflict = (comision: any, currentMateriaId: number) => {
    if (!comision.horarios || comision.isEnrolled) return null;

    for (const h of comision.horarios) {
      for (const enrolled of enrolledBlocks) {
        if (enrolled.materia_id === currentMateriaId) continue;
        if (enrolled.dia_semana === h.dia_semana) {
          // Time overlap check: start1 < end2 && end1 > start2
          if (h.hora_inicio < enrolled.hora_fin && h.hora_fin > enrolled.hora_inicio) {
            return {
              conflictingSubject: enrolled.materia_nombre,
              conflictingComision: enrolled.comision_nombre,
              dia: h.dia_semana,
              hora: `${h.hora_inicio} - ${h.hora_fin}`,
            };
          }
        }
      }
    }
    return null;
  };

  const handleEnroll = async (comision_id: number, enroll: boolean) => {
    setLoadingEnroll({ id: comision_id, action: enroll ? "enrolling" : "unenrolling" });

    // Optimistic update
    setMaterias((prev) =>
      prev.map((m) => {
        const hasComision = m.comisiones?.some((c: any) => c.id === comision_id);
        if (!hasComision) return m;
        return {
          ...m,
          comisiones: m.comisiones.map((c: any) => {
            if (c.id === comision_id) {
              return { ...c, isEnrolled: enroll };
            }
            return enroll ? { ...c, isEnrolled: false } : c;
          }),
        };
      })
    );

    if (selectedMateria) {
      setSelectedMateria((prev: any) => {
        if (!prev) return prev;
        return {
          ...prev,
          comisiones: prev.comisiones.map((c: any) => {
            if (c.id === comision_id) {
              return { ...c, isEnrolled: enroll };
            }
            return enroll ? { ...c, isEnrolled: false } : c;
          }),
        };
      });
    }

    try {
      await fetch("/api/schedule/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comision_id, enroll }),
      });
      await fetchMaterias();
      router.refresh();
    } catch (err) {
      console.error(err);
      await fetchMaterias();
    } finally {
      setLoadingEnroll(null);
    }
  };

  const filteredMaterias = useMemo(() => {
    return materias.filter((m) => {
      const matchSearch = matchesSearch(m.nombre, m.codigo, searchTerm);
      const matchYear = selectedYear ? m.nivel === selectedYear : true;
      return matchSearch && matchYear;
    });
  }, [materias, searchTerm, selectedYear]);

  const mapDiaString = (dia: number) => {
    const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    return dias[dia - 1] || "";
  };

  const totalEnrolledSubjects = materias.filter((m) => m.comisiones?.some((c: any) => c.isEnrolled)).length;

  return (
    <div className="flex flex-col h-[calc(100dvh-64px)] lg:h-screen px-3 sm:px-6 lg:px-8 pt-2 lg:pt-4 pb-20 lg:pb-6 bg-background select-none">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">
              Plan 2023 · Selector Oficial
            </span>
          </div>
          <h1 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface">Armar Horario</h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl">
            {totalEnrolledSubjects} {totalEnrolledSubjects === 1 ? "materia inscripta" : "materias inscriptas"}
          </span>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="flex-1 flex flex-col lg:flex-row gap-3 sm:gap-4 overflow-hidden min-h-0">
        
        {/* Left Panel: Buscador y Lista de Materias */}
        <div className="w-full lg:w-[360px] xl:w-[400px] flex flex-col bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm shrink-0 h-[38vh] lg:h-full">
          
          {/* Search & Level Tabs */}
          <div className="p-3 border-b border-slate-200/80 dark:border-slate-800/80 bg-surface-container shrink-0 space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
              <input
                type="text"
                placeholder="Buscar materia o sigla (ej. com, isc)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-xl pl-9 pr-8 py-2 text-xs font-body-sm text-on-surface focus:border-primary focus:outline-none transition-colors"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-on-surface-variant hover:text-on-surface px-1"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Level Filter Pills */}
            <div className="flex gap-1 overflow-x-auto hide-scrollbar pb-0.5">
              <button
                onClick={() => setSelectedYear(null)}
                className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold whitespace-nowrap transition-colors border ${
                  selectedYear === null
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-white dark:bg-slate-950 text-on-surface-variant border-slate-200/80 dark:border-slate-800/80 hover:bg-surface-container-high"
                }`}
              >
                Todos
              </button>
              {[1, 2, 3, 4, 5].map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold whitespace-nowrap transition-colors border ${
                    selectedYear === year
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "bg-white dark:bg-slate-950 text-on-surface-variant border-slate-200/80 dark:border-slate-800/80 hover:bg-surface-container-high"
                  }`}
                >
                  {year}º
                </button>
              ))}
            </div>
          </div>

          {/* Materias List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1 hide-scrollbar">
            {loading ? (
              <ListSkeleton count={6} />
            ) : filteredMaterias.length === 0 ? (
              <div className="text-center py-8 font-mono text-xs text-on-surface-variant">
                No se encontraron materias con ese filtro.
              </div>
            ) : (
              filteredMaterias.map((m) => {
                const enrolledComision = m.comisiones?.find((c: any) => c.isEnrolled);
                const isSelected = selectedMateria?.id === m.id;

                return (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMateria(m)}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between gap-2 border ${
                      isSelected
                        ? "bg-primary/10 border-primary shadow-sm ring-1 ring-primary/20"
                        : "bg-white/80 dark:bg-slate-900/80 hover:bg-surface-container border-slate-200/60 dark:border-slate-800/60"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="font-mono text-[9px] text-on-surface-variant bg-surface-container px-1.5 py-0.2 rounded border border-slate-200/50 dark:border-slate-800/50">
                          {m.nivel}º Año
                        </span>
                        {m.tipo === "electiva" && (
                          <span className="font-mono text-[9px] text-purple-600 dark:text-purple-400 font-bold bg-purple-500/10 px-1.5 py-0.2 rounded">
                            Electiva
                          </span>
                        )}
                      </div>
                      <h4 className={`font-body-sm text-xs font-bold truncate leading-tight ${
                        isSelected ? "text-primary" : "text-on-surface"
                      }`}>
                        {m.nombre}
                      </h4>
                    </div>

                    {enrolledComision ? (
                      <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-lg shrink-0 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> {enrolledComision.nombre}
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] text-on-surface-variant opacity-60 shrink-0">
                        {m.comisiones?.length || 0} com.
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Panel: Detalle de la materia seleccionada y sus comisiones */}
        <div className="flex-1 bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-y-auto p-4 sm:p-6 shadow-sm flex flex-col hide-scrollbar">
          {!selectedMateria ? (
            <div className="h-full flex flex-col items-center justify-center font-mono text-xs text-on-surface-variant text-center p-8 gap-2">
              <Sparkles className="w-8 h-8 text-on-surface-variant/40" />
              <span>Selecciona una materia del listado izquierdo para explorar sus comisiones</span>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Subject Header Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-surface-container border border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full">
                      {selectedMateria.nivel}º Año · Plan 2023
                    </span>
                    {selectedMateria.codigo && (
                      <span className="font-mono text-[10px] text-on-surface-variant bg-surface-container-lowest px-2 py-0.5 rounded border border-outline-variant">
                        Cód. {selectedMateria.codigo}
                      </span>
                    )}
                    <span className="font-mono text-[10px] text-on-surface-variant bg-surface-container-lowest px-2 py-0.5 rounded border border-outline-variant">
                      {selectedMateria.modalidad === "A" ? "Anual" : "Cuatrimestral"}
                    </span>
                  </div>
                  <h2 className="font-headline-md text-lg sm:text-xl font-bold text-on-surface leading-tight">
                    {selectedMateria.nombre}
                  </h2>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-on-surface-variant shrink-0">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <span>{selectedMateria.carga_horaria_semanal || 4} hs/semana</span>
                </div>
              </div>

              {/* Commissions List Title */}
              <div>
                <h3 className="font-headline-sm text-sm font-bold text-on-surface uppercase tracking-wider mb-3">
                  Comisiones Disponibles ({selectedMateria.comisiones?.length || 0})
                </h3>

                {!selectedMateria.comisiones || selectedMateria.comisiones.length === 0 ? (
                  <div className="p-8 text-center bg-surface-container rounded-2xl border border-outline-variant font-mono text-xs text-on-surface-variant">
                    No hay comisiones cargadas para esta materia en el ciclo actual.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedMateria.comisiones.map((c: any) => {
                      const conflict = checkCommissionConflict(c, selectedMateria.id);

                      return (
                        <div
                          key={c.id}
                          className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                            c.isEnrolled
                              ? "bg-primary/5 border-primary/60 shadow-sm ring-1 ring-primary/20"
                              : conflict
                                ? "bg-amber-500/5 border-amber-500/30"
                                : "bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-700/60 hover:border-primary/40"
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                            <div>
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <span className="font-headline-sm font-bold text-base text-on-surface">
                                  Comisión {c.nombre || c.id}
                                </span>
                                {c.isEnrolled && (
                                  <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-md">
                                    ✓ Cursando actualmente
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-3 font-mono text-xs text-on-surface-variant flex-wrap">
                                <span className="flex items-center gap-1.5">
                                  <User className="w-3.5 h-3.5 text-on-surface-variant" /> {c.docente || "Docente a designar"}
                                </span>
                                {c.aula_oficial && (
                                  <span className="flex items-center gap-1.5 text-on-surface font-semibold">
                                    <MapPin className="w-3.5 h-3.5 text-primary" /> {c.aula_oficial}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Action Button */}
                            <button
                              type="button"
                              onClick={() => handleEnroll(c.id, !c.isEnrolled)}
                              disabled={loadingEnroll?.id === c.id}
                              className={`w-full sm:w-auto px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all shrink-0 border flex items-center justify-center gap-2 ${
                                c.isEnrolled
                                  ? "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30 hover:bg-red-500/25"
                                  : "bg-primary text-white border-primary hover:bg-primary/90 shadow-md shadow-blue-500/20 active:scale-95"
                              } ${loadingEnroll?.id === c.id ? "opacity-80 cursor-wait" : ""}`}
                            >
                              {loadingEnroll?.id === c.id ? (
                                <>
                                  <span className="w-3 h-3 rounded-full border-2 border-current border-t-transparent animate-spin inline-block shrink-0" />
                                  <span>{loadingEnroll?.action === "enrolling" ? "Registrando..." : "Anulando..."}</span>
                                </>
                              ) : c.isEnrolled ? (
                                "Anular Cursado"
                              ) : (
                                "Registrar Cursado"
                              )}
                            </button>
                          </div>

                          {/* Conflict Alert if any */}
                          {conflict && (
                            <div className="mb-3 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-mono flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 shrink-0" />
                              <span>
                                Choque horario con <strong>{conflict.conflictingSubject}</strong> ({conflict.conflictingComision}) el {mapDiaString(conflict.dia)} a las {conflict.hora}
                              </span>
                            </div>
                          )}

                          {/* Day-by-Day Schedule Blocks */}
                          <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
                            <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider block mb-1.5">
                              Horarios y Aulas Asignadas:
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {!c.horarios || c.horarios.length === 0 ? (
                                <span className="font-mono text-xs text-on-surface-variant">
                                  Sin horarios cargados
                                </span>
                              ) : (
                                c.horarios.map((h: any, i: number) => (
                                  <div
                                    key={i}
                                    className="p-2.5 rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between font-mono text-xs shadow-xs"
                                  >
                                    <span className="font-bold text-on-surface">{mapDiaString(h.dia_semana)}</span>
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-primary font-semibold">
                                        {h.hora_inicio} - {h.hora_fin}
                                      </span>
                                      {h.aula && (
                                        <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.2 rounded border border-primary/20">
                                          {h.aula}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
