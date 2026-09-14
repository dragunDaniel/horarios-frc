"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export const runtime = "edge";

type Materia = {
  id: number;
  plan_id: number;
  numero_plan?: number;
  nombre: string;
  nivel: number;
  modalidad: string;
  tipo: "obligatoria" | "electiva";
  carga_horaria_semanal?: number;
  creditos?: number;
  activa: number;
  comisiones_count?: number;
};

type BloqueHorario = {
  id?: number;
  dia_semana: number;
  hora_inicio: string;
  hora_fin: string;
  aula?: string;
};

type Comision = {
  id: number;
  materia_id: number;
  periodo_id?: number;
  nombre: string;
  docente: string;
  aula_oficial: string;
  activa: number;
  materia_nombre: string;
  materia_nivel: number;
  inscritos_count?: number;
  bloques?: BloqueHorario[];
};

type GeneralStats = {
  totalUsuarios: number;
  totalInscripciones: number;
  totalVinculosSociales: number;
  totalMateriasAprobadas: number;
  totalComisiones: number;
  totalMaterias: number;
  promedioInscripcionesPorAlumno: number;
};

type LevelDistribution = {
  nivel: number;
  nombre: string;
  estudiantes: number;
};

type TopItem = {
  id: number;
  nombre?: string;
  comision_nombre?: string;
  materia_nombre?: string;
  nivel: number;
  inscritos: number;
};

type TableHealth = {
  table: string;
  count: number;
  status: string;
};

const DIAS_MAP: Record<number, string> = {
  1: "Domingo",
  2: "Lunes",
  3: "Martes",
  4: "Miércoles",
  5: "Jueves",
  6: "Viernes",
  7: "Sábado",
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"stats" | "comisiones" | "materias" | "backup">("stats");

  // States for Stats
  const [stats, setStats] = useState<GeneralStats | null>(null);
  const [distribucion, setDistribucion] = useState<LevelDistribution[]>([]);
  const [topMaterias, setTopMaterias] = useState<TopItem[]>([]);
  const [topComisiones, setTopComisiones] = useState<TopItem[]>([]);
  const [loadingStats, setLoadingStats] = useState(false);

  // States for Comisiones
  const [comisiones, setComisiones] = useState<Comision[]>([]);
  const [loadingComisiones, setLoadingComisiones] = useState(false);
  const [filtroNivelComision, setFiltroNivelComision] = useState<number | "all">("all");
  const [searchComision, setSearchComision] = useState("");
  const [modalComisionOpen, setModalComisionOpen] = useState(false);
  const [savingComision, setSavingComision] = useState(false);

  // States for Materias
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [loadingMaterias, setLoadingMaterias] = useState(false);
  const [filtroNivelMateria, setFiltroNivelMateria] = useState<number | "all">("all");
  const [filtroTipoMateria, setFiltroTipoMateria] = useState<"all" | "obligatoria" | "electiva">("all");
  const [searchMateria, setSearchMateria] = useState("");
  const [modalMateriaOpen, setModalMateriaOpen] = useState(false);
  const [savingMateria, setSavingMateria] = useState(false);

  // States for Backups & Health
  const [tableHealth, setTableHealth] = useState<TableHealth[]>([]);
  const [loadingHealth, setLoadingHealth] = useState(false);
  const [totalDbRecords, setTotalDbRecords] = useState(0);
  const [restoreFile, setRestoreFile] = useState<File | null>(null);
  const [restoring, setRestoring] = useState(false);
  const [restoreMessage, setRestoreMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // New Commission Form State
  const [formComision, setFormComision] = useState<{
    materia_id: number | "";
    nombre: string;
    docente: string;
    aula_oficial: string;
    bloques: Array<{ dia_semana: number; hora_inicio: string; hora_fin: string; aula: string }>;
  }>({
    materia_id: "",
    nombre: "",
    docente: "",
    aula_oficial: "",
    bloques: [{ dia_semana: 2, hora_inicio: "18:15", hora_fin: "22:30", aula: "" }],
  });

  // New Subject Form State
  const [formMateria, setFormMateria] = useState<{
    nombre: string;
    nivel: number;
    modalidad: string;
    tipo: "obligatoria" | "electiva";
    carga_horaria_semanal: number;
    creditos: number;
  }>({
    nombre: "",
    nivel: 1,
    modalidad: "A",
    tipo: "obligatoria",
    carga_horaria_semanal: 4,
    creditos: 0,
  });

  // Notification Toast
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Initial Load
  useEffect(() => {
    fetchStats();
    fetchMaterias();
    fetchComisiones();
  }, []);

  useEffect(() => {
    if (activeTab === "backup") {
      fetchHealth();
    }
  }, [activeTab]);

  // API Callers
  const fetchStats = async () => {
    setLoadingStats(true);
    try {
      const res = await fetch("/api/admin/stats");
      if (res.ok) {
        const data = (await res.json()) as any;
        setStats(data.metricasGenerales);
        setDistribucion(data.distribucionNiveles || []);
        setTopMaterias(data.topMaterias || []);
        setTopComisiones(data.topComisiones || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingStats(false);
    }
  };

  const fetchMaterias = async () => {
    setLoadingMaterias(true);
    try {
      const res = await fetch("/api/admin/materias");
      if (res.ok) {
        const data = (await res.json()) as Materia[];
        setMaterias(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMaterias(false);
    }
  };

  const fetchComisiones = async () => {
    setLoadingComisiones(true);
    try {
      const res = await fetch("/api/admin/comisiones");
      if (res.ok) {
        const data = (await res.json()) as Comision[];
        setComisiones(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingComisiones(false);
    }
  };

  const fetchHealth = async () => {
    setLoadingHealth(true);
    try {
      const res = await fetch("/api/admin/backup?health=1");
      if (res.ok) {
        const data = (await res.json()) as any;
        setTableHealth(data.tables || []);
        setTotalDbRecords(data.totalRecords || 0);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingHealth(false);
    }
  };

  // Commission Actions
  const toggleComision = async (id: number, current: number) => {
    const newVal = current === 1 ? 0 : 1;
    try {
      const res = await fetch("/api/admin/comisiones", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, activa: newVal }),
      });
      if (res.ok) {
        setComisiones((prev) => prev.map((c) => (c.id === id ? { ...c, activa: newVal } : c)));
        showToast(`Comisión ${newVal === 1 ? "activada" : "desactivada"}`);
      }
    } catch (err) {
      showToast("Error al actualizar comisión", "error");
    }
  };

  const deleteComision = async (id: number, nombre: string) => {
    if (!confirm(`¿Estás seguro de eliminar la comisión "${nombre}" y sus horarios asociados?`)) return;
    try {
      const res = await fetch(`/api/admin/comisiones?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setComisiones((prev) => prev.filter((c) => c.id !== id));
        showToast(`Comisión "${nombre}" eliminada correctamente`);
        fetchStats();
      } else {
        showToast("Error al eliminar comisión", "error");
      }
    } catch (err) {
      showToast("Error de conexión", "error");
    }
  };

  const handleAddBloque = () => {
    setFormComision((prev) => ({
      ...prev,
      bloques: [...prev.bloques, { dia_semana: 2, hora_inicio: "18:15", hora_fin: "22:30", aula: "" }],
    }));
  };

  const handleRemoveBloque = (index: number) => {
    setFormComision((prev) => ({
      ...prev,
      bloques: prev.bloques.filter((_, i) => i !== index),
    }));
  };

  const handleBloqueChange = (index: number, field: string, value: any) => {
    setFormComision((prev) => {
      const updated = [...prev.bloques];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, bloques: updated };
    });
  };

  const handleSaveComision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formComision.materia_id || !formComision.nombre) {
      showToast("Completa la materia y el nombre", "error");
      return;
    }
    setSavingComision(true);
    try {
      const res = await fetch("/api/admin/comisiones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          materia_id: Number(formComision.materia_id),
          nombre: formComision.nombre.trim(),
          docente: formComision.docente.trim(),
          aula_oficial: formComision.aula_oficial.trim(),
          bloques: formComision.bloques,
        }),
      });

      if (res.ok) {
        showToast("Comisión creada exitosamente");
        setModalComisionOpen(false);
        setFormComision({
          materia_id: "",
          nombre: "",
          docente: "",
          aula_oficial: "",
          bloques: [{ dia_semana: 2, hora_inicio: "18:15", hora_fin: "22:30", aula: "" }],
        });
        fetchComisiones();
        fetchStats();
      } else {
        const err = (await res.json()) as any;
        showToast(err.error || "Error al crear comisión", "error");
      }
    } catch (err) {
      showToast("Error de conexión", "error");
    } finally {
      setSavingComision(false);
    }
  };

  // Subject Actions
  const toggleMateria = async (id: number, current: number) => {
    const newVal = current === 1 ? 0 : 1;
    try {
      const res = await fetch("/api/admin/materias", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, activa: newVal }),
      });
      if (res.ok) {
        setMaterias((prev) => prev.map((m) => (m.id === id ? { ...m, activa: newVal } : m)));
        showToast(`Materia ${newVal === 1 ? "activada" : "desactivada"}`);
      }
    } catch (err) {
      showToast("Error al actualizar materia", "error");
    }
  };

  const handleSaveMateria = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formMateria.nombre) {
      showToast("El nombre de la materia es obligatorio", "error");
      return;
    }
    setSavingMateria(true);
    try {
      const res = await fetch("/api/admin/materias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formMateria),
      });

      if (res.ok) {
        showToast("Materia agregada exitosamente");
        setModalMateriaOpen(false);
        setFormMateria({
          nombre: "",
          nivel: 1,
          modalidad: "A",
          tipo: "obligatoria",
          carga_horaria_semanal: 4,
          creditos: 0,
        });
        fetchMaterias();
        fetchStats();
      } else {
        const err = (await res.json()) as any;
        showToast(err.error || "Error al registrar materia", "error");
      }
    } catch (err) {
      showToast("Error de red", "error");
    } finally {
      setSavingMateria(false);
    }
  };

  // Backup Download & Restore
  const handleDownloadBackup = () => {
    window.open("/api/admin/backup?download=1", "_blank");
  };

  const handleRestoreBackup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!restoreFile) return;

    if (!confirm("⚠️ ¡ATENCIÓN! Restaurar una copia de seguridad sobrescribirá los registros correspondientes en Cloudflare D1. ¿Deseas continuar?")) {
      return;
    }

    setRestoring(true);
    setRestoreMessage(null);

    try {
      const fileText = await restoreFile.text();
      const parsed = JSON.parse(fileText);

      const res = await fetch("/api/admin/backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });

      const result = (await res.json()) as any;
      if (res.ok && result.success) {
        setRestoreMessage({ type: "success", text: result.message });
        setRestoreFile(null);
        fetchHealth();
        fetchStats();
        fetchMaterias();
        fetchComisiones();
      } else {
        setRestoreMessage({ type: "error", text: result.error || "Error al procesar el archivo" });
      }
    } catch (err: any) {
      setRestoreMessage({ type: "error", text: "Error de lectura del archivo JSON: " + err.message });
    } finally {
      setRestoring(false);
    }
  };

  // Filtering Comisiones
  const filteredComisiones = comisiones.filter((c) => {
    const matchNivel = filtroNivelComision === "all" || c.materia_nivel === Number(filtroNivelComision);
    const matchSearch =
      searchComision === "" ||
      c.nombre.toLowerCase().includes(searchComision.toLowerCase()) ||
      c.materia_nombre.toLowerCase().includes(searchComision.toLowerCase()) ||
      (c.docente && c.docente.toLowerCase().includes(searchComision.toLowerCase()));
    return matchNivel && matchSearch;
  });

  // Filtering Materias
  const filteredMaterias = materias.filter((m) => {
    const matchNivel = filtroNivelMateria === "all" || m.nivel === Number(filtroNivelMateria);
    const matchTipo = filtroTipoMateria === "all" || m.tipo === filtroTipoMateria;
    const matchSearch = searchMateria === "" || m.nombre.toLowerCase().includes(searchMateria.toLowerCase());
    return matchNivel && matchTipo && matchSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium flex items-center gap-3 transition-all animate-bounce ${
            toast.type === "success"
              ? "bg-emerald-900 text-emerald-100 border-emerald-700"
              : "bg-rose-900 text-rose-100 border-rose-700"
          }`}
        >
          <span>{toast.type === "success" ? "✓" : "⚠️"}</span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow-inner">
              ⚡
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight">Horarios FRC — Administración</h1>
              <p className="text-[11px] text-slate-400">Panel de Control y Gestión Institucional</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/dashboard")}
              className="text-xs sm:text-sm bg-slate-800 hover:bg-slate-700 text-slate-200 px-3.5 py-1.5 rounded-lg border border-slate-700 transition"
            >
              Ir a la App
            </button>
            <button
              onClick={() => router.push("/")}
              className="text-xs sm:text-sm bg-rose-950/60 hover:bg-rose-900 text-rose-300 px-3.5 py-1.5 rounded-lg border border-rose-800/50 transition"
            >
              Salir
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-1 sm:space-x-4 border-t border-slate-800 overflow-x-auto">
          {[
            { id: "stats", label: "Estadísticas y Uso", icon: "📊" },
            { id: "comisiones", label: "Comisiones y Horarios", icon: "👥" },
            { id: "materias", label: "Materias y Plan 2023", icon: "📚" },
            { id: "backup", label: "Base de Datos y Backups", icon: "💾" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 px-3.5 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-400 bg-slate-800/50"
                  : "border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {/* ========================================================================= */}
        {/* TAB 1: ESTADÍSTICAS Y MÉTRICAS DE USO (PRIVACIDAD ESTRICTA) */}
        {/* ========================================================================= */}
        {activeTab === "stats" && (
          <div className="space-y-6">
            {/* Privacy Shield Banner */}
            <div className="bg-slate-900 text-slate-200 p-4 sm:p-5 rounded-2xl border border-slate-800 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center text-xl shrink-0">
                🛡️
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  Protección Estricta de Privacidad del Alumnado
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Las métricas presentadas a continuación son 100% anónimas y agregadas. No se recopilan ni exponen
                  nombres de estudiantes, correos institucionales, legajos ni historiales académicos individuales.
                </p>
              </div>
              <button
                onClick={fetchStats}
                disabled={loadingStats}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700 transition shrink-0"
              >
                {loadingStats ? "Actualizando..." : "🔄 Refrescar"}
              </button>
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: "Estudiantes", value: stats?.totalUsuarios ?? 0, icon: "🎓", color: "from-blue-600 to-indigo-600" },
                { label: "Inscripciones", value: stats?.totalInscripciones ?? 0, icon: "📝", color: "from-emerald-600 to-teal-600" },
                { label: "Vínculos QR", value: stats?.totalVinculosSociales ?? 0, icon: "🔗", color: "from-purple-600 to-pink-600" },
                { label: "Aprobaciones", value: stats?.totalMateriasAprobadas ?? 0, icon: "✨", color: "from-amber-600 to-orange-600" },
                { label: "Comisiones", value: stats?.totalComisiones ?? 0, icon: "🏫", color: "from-cyan-600 to-blue-600" },
                { label: "Prom. / Alumno", value: stats?.promedioInscripcionesPorAlumno ?? 0, icon: "📈", color: "from-rose-600 to-red-600" },
              ].map((kpi, idx) => (
                <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-700">{kpi.label}</span>
                    <span className="text-base">{kpi.icon}</span>
                  </div>
                  <div className="mt-2 text-2xl font-black text-slate-900 tracking-tight">
                    {loadingStats ? "..." : kpi.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Distribution & Rankings Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Distribution by Level */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center justify-between">
                  <span>Distribución por Año de Cursada</span>
                  <span className="text-xs text-slate-700 font-normal">Alumnos activos</span>
                </h3>
                <div className="space-y-4">
                  {distribucion.map((lvl) => {
                    const maxVal = Math.max(...distribucion.map((d) => d.estudiantes), 1);
                    const percent = Math.round((lvl.estudiantes / maxVal) * 100);
                    return (
                      <div key={lvl.nivel} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-slate-700">{lvl.nombre}</span>
                          <span className="font-bold text-slate-900">{lvl.estudiantes} alumnos</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                          <div
                            className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
                            style={{ width: `${Math.max(percent, 4)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Top Subjects */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center justify-between">
                  <span>Materias Más Concurridas</span>
                  <span className="text-xs text-slate-700 font-normal">Inscripciones</span>
                </h3>
                <div className="space-y-2.5">
                  {topMaterias.length === 0 ? (
                    <p className="text-xs text-slate-700">Sin datos registrados aún.</p>
                  ) : (
                    topMaterias.map((m, i) => (
                      <div key={m.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-bold flex items-center justify-center shrink-0">
                            {i + 1}
                          </span>
                          <div className="truncate">
                            <p className="text-xs font-semibold text-slate-800 truncate">{m.nombre}</p>
                            <p className="text-[10px] text-slate-700">{m.nivel}° Año</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-slate-700 bg-white px-2 py-0.5 rounded-md border border-slate-200 shrink-0">
                          {m.inscritos}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Top Commissions */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center justify-between">
                  <span>Comisiones con Mayor Demanda</span>
                  <span className="text-xs text-slate-700 font-normal">Alumnos</span>
                </h3>
                <div className="space-y-2.5">
                  {topComisiones.length === 0 ? (
                    <p className="text-xs text-slate-700">Sin datos registrados aún.</p>
                  ) : (
                    topComisiones.map((c, i) => (
                      <div key={c.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold flex items-center justify-center shrink-0">
                            {i + 1}
                          </span>
                          <div className="truncate">
                            <p className="text-xs font-semibold text-slate-800 truncate">
                              Comisión {c.comision_nombre}
                            </p>
                            <p className="text-[10px] text-slate-700 truncate">{c.materia_nombre}</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 shrink-0">
                          {c.inscritos}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: COMISIONES Y HORARIOS (ALTA DE CURSOS INTENSIVOS Y AULAS POR DÍA) */}
        {/* ========================================================================= */}
        {activeTab === "comisiones" && (
          <div className="space-y-6">
            {/* Action Bar & Filters */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-bold text-slate-500">Filtrar Año:</span>
                {["all", 1, 2, 3, 4, 5].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setFiltroNivelComision(lvl as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      filtroNivelComision === lvl
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {lvl === "all" ? "Todos" : `${lvl}° Año`}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Buscar comisión, docente o materia..."
                  value={searchComision}
                  onChange={(e) => setSearchComision(e.target.value)}
                  className="px-3.5 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
                />
                <button
                  onClick={() => setModalComisionOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition shadow-sm shrink-0"
                >
                  <span>+</span>
                  <span>Nueva Comisión / Curso</span>
                </button>
              </div>
            </div>

            {/* Commissions List */}
            {loadingComisiones ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-40 bg-slate-200/60 rounded-2xl" />
                ))}
              </div>
            ) : filteredComisiones.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
                <p className="text-sm font-semibold text-slate-600">No se encontraron comisiones con esos filtros.</p>
                <p className="text-xs text-slate-400 mt-1">Haz clic en "+ Nueva Comisión / Curso" para registrar una.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredComisiones.map((c) => (
                  <div
                    key={c.id}
                    className={`bg-white p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                      c.activa === 1 ? "border-slate-200 shadow-sm" : "border-rose-200 bg-rose-50/20 opacity-80"
                    }`}
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-base font-black text-slate-900">{c.nombre}</span>
                            <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full border border-slate-200">
                              {c.materia_nivel}° Año
                            </span>
                          </div>
                          <p className="text-xs font-bold text-blue-700 mt-1 line-clamp-1">{c.materia_nombre}</p>
                        </div>
                        <button
                          onClick={() => toggleComision(c.id, c.activa)}
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full border transition shrink-0 ${
                            c.activa === 1
                              ? "bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100"
                              : "bg-rose-50 text-rose-700 border-rose-300 hover:bg-rose-100"
                          }`}
                        >
                          {c.activa === 1 ? "● Activa" : "○ Inactiva"}
                        </button>
                      </div>

                      {/* Details */}
                      <div className="mt-3 space-y-1 text-xs text-slate-600">
                        <p>
                          <span className="text-slate-400">Docente:</span>{" "}
                          <span className="font-medium text-slate-800">{c.docente || "No especificado"}</span>
                        </p>
                        {c.aula_oficial && (
                          <p>
                            <span className="text-slate-400">Aula General:</span>{" "}
                            <span className="font-medium text-slate-800">{c.aula_oficial}</span>
                          </p>
                        )}
                        <p>
                          <span className="text-slate-400">Inscriptos:</span>{" "}
                          <span className="font-bold text-slate-800">{c.inscritos_count || 0} estudiantes</span>
                        </p>
                      </div>

                      {/* Schedule Blocks & Aulas per Day */}
                      <div className="mt-4 pt-3 border-t border-slate-100">
                        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                          Horarios y Aulas por Día:
                        </p>
                        {c.bloques && c.bloques.length > 0 ? (
                          <div className="space-y-1.5">
                            {c.bloques.map((b, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between text-xs bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100"
                              >
                                <div className="font-semibold text-slate-800">
                                  <span>{DIAS_MAP[b.dia_semana] || `Día ${b.dia_semana}`}</span>{" "}
                                  <span className="text-slate-500 font-normal">
                                    ({b.hora_inicio} - {b.hora_fin})
                                  </span>
                                </div>
                                <span className="text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-200 px-2 py-0.5 rounded-md">
                                  📍 {b.aula || c.aula_oficial || "Sin aula"}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-slate-400 italic">Sin horarios registrados</p>
                        )}
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400">ID #{c.id}</span>
                      <button
                        onClick={() => deleteComision(c.id, c.nombre)}
                        className="text-xs text-rose-600 hover:text-rose-800 font-semibold transition"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Modal: Crear Nueva Comisión / Curso Intensivo */}
            {modalComisionOpen && (
              <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 my-8">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">Registrar Comisión o Curso Intensivo</h2>
                      <p className="text-xs text-slate-500">
                        Configura la materia, nombre, docente y las aulas asignadas para cada día.
                      </p>
                    </div>
                    <button
                      onClick={() => setModalComisionOpen(false)}
                      className="text-slate-400 hover:text-slate-600 text-lg p-2"
                    >
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleSaveComision} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Materia */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-slate-700 mb-1">Materia Asignada *</label>
                        <select
                          value={formComision.materia_id}
                          onChange={(e) =>
                            setFormComision({ ...formComision, materia_id: Number(e.target.value) })
                          }
                          required
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Selecciona una materia...</option>
                          {materias.map((m) => (
                            <option key={m.id} value={m.id}>
                              [{m.nivel}° Año] {m.nombre} ({m.tipo})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Nombre Comisión */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Nombre Comisión / Curso *
                        </label>
                        <input
                          type="text"
                          placeholder="Ej: 1K1, 2K5, INT-VERANO"
                          value={formComision.nombre}
                          onChange={(e) => setFormComision({ ...formComision, nombre: e.target.value })}
                          required
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      {/* Docente */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Docente Titular</label>
                        <input
                          type="text"
                          placeholder="Ej: Ing. Pérez, Juan"
                          value={formComision.docente}
                          onChange={(e) => setFormComision({ ...formComision, docente: e.target.value })}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      {/* Aula Oficial General */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Aula General / Por Defecto
                        </label>
                        <input
                          type="text"
                          placeholder="Ej: Aula 102, Edificio Central (opcional como fallback)"
                          value={formComision.aula_oficial}
                          onChange={(e) => setFormComision({ ...formComision, aula_oficial: e.target.value })}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    {/* Días y Horarios Dinámicos con Aulas Específicas */}
                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="text-xs font-bold text-slate-800">
                            Días de Cursada y Aulas Físicas Específicas
                          </h4>
                          <p className="text-[11px] text-slate-500">
                            Puedes asignar aulas distintas según el día (ej. Lunes en Aula 102, Miércoles en Lab 3).
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleAddBloque}
                          className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-1.5 rounded-lg transition"
                        >
                          + Agregar Día
                        </button>
                      </div>

                      <div className="space-y-3">
                        {formComision.bloques.map((b, idx) => (
                          <div
                            key={idx}
                            className="bg-slate-50 p-3 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
                          >
                            {/* Día */}
                            <div className="sm:col-span-3">
                              <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Día</label>
                              <select
                                value={b.dia_semana}
                                onChange={(e) => handleBloqueChange(idx, "dia_semana", Number(e.target.value))}
                                className="w-full text-xs p-1.5 bg-white border border-slate-300 rounded-lg"
                              >
                                <option value={2}>Lunes</option>
                                <option value={3}>Martes</option>
                                <option value={4}>Miércoles</option>
                                <option value={5}>Jueves</option>
                                <option value={6}>Viernes</option>
                                <option value={7}>Sábado</option>
                              </select>
                            </div>

                            {/* Inicio */}
                            <div className="sm:col-span-2">
                              <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Inicio</label>
                              <input
                                type="text"
                                value={b.hora_inicio}
                                onChange={(e) => handleBloqueChange(idx, "hora_inicio", e.target.value)}
                                placeholder="18:15"
                                className="w-full text-xs p-1.5 bg-white border border-slate-300 rounded-lg"
                              />
                            </div>

                            {/* Fin */}
                            <div className="sm:col-span-2">
                              <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Fin</label>
                              <input
                                type="text"
                                value={b.hora_fin}
                                onChange={(e) => handleBloqueChange(idx, "hora_fin", e.target.value)}
                                placeholder="22:30"
                                className="w-full text-xs p-1.5 bg-white border border-slate-300 rounded-lg"
                              />
                            </div>

                            {/* Aula Específica para este Día */}
                            <div className="sm:col-span-4">
                              <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                                Aula Física (este día)
                              </label>
                              <input
                                type="text"
                                value={b.aula}
                                onChange={(e) => handleBloqueChange(idx, "aula", e.target.value)}
                                placeholder="Ej: Aula 201 / Lab 3"
                                className="w-full text-xs p-1.5 bg-white border border-slate-300 rounded-lg"
                              />
                            </div>

                            {/* Eliminar Bloque */}
                            <div className="sm:col-span-1 flex justify-center pt-3 sm:pt-0">
                              {formComision.bloques.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveBloque(idx)}
                                  className="text-rose-500 hover:text-rose-700 text-xs font-bold"
                                  title="Eliminar este bloque"
                                >
                                  ✕
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setModalComisionOpen(false)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        disabled={savingComision}
                        className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition shadow-md disabled:opacity-50"
                      >
                        {savingComision ? "Guardando..." : "Crear Comisión"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: MATERIAS Y PLAN 2023 */}
        {/* ========================================================================= */}
        {activeTab === "materias" && (
          <div className="space-y-6">
            {/* Filters and Add Subject Button */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500">Año:</span>
                {["all", 1, 2, 3, 4, 5].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setFiltroNivelMateria(lvl as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      filtroNivelMateria === lvl
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {lvl === "all" ? "Todos" : `${lvl}°`}
                  </button>
                ))}

                <span className="text-xs font-bold text-slate-500 ml-2">Tipo:</span>
                {[
                  { id: "all", label: "Todas" },
                  { id: "obligatoria", label: "Obligatorias" },
                  { id: "electiva", label: "Electivas" },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setFiltroTipoMateria(t.id as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      filtroTipoMateria === t.id
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Buscar materia..."
                  value={searchMateria}
                  onChange={(e) => setSearchMateria(e.target.value)}
                  className="px-3.5 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 w-full sm:w-60"
                />
                <button
                  onClick={() => setModalMateriaOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition shadow-sm shrink-0"
                >
                  <span>+</span>
                  <span>Nueva Materia / Electiva</span>
                </button>
              </div>
            </div>

            {/* Subjects Table */}
            {loadingMaterias ? (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 animate-pulse">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-10 bg-slate-100 rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                        <th className="py-3 px-4">Nivel</th>
                        <th className="py-3 px-4">Nombre de la Materia</th>
                        <th className="py-3 px-4">Tipo</th>
                        <th className="py-3 px-4">Modalidad</th>
                        <th className="py-3 px-4">Carga / Créditos</th>
                        <th className="py-3 px-4">Comisiones</th>
                        <th className="py-3 px-4 text-right">Estado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredMaterias.map((m) => (
                        <tr key={m.id} className="hover:bg-slate-50/80 transition">
                          <td className="py-3.5 px-4 font-bold text-slate-800">
                            <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
                              {m.nivel}°
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-900">
                            {m.nombre}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                                m.tipo === "electiva"
                                  ? "bg-purple-100 text-purple-700 border border-purple-200"
                                  : "bg-slate-100 text-slate-700 border border-slate-200"
                              }`}
                            >
                              {m.tipo}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 font-medium">
                            {m.modalidad === "A" ? "Anual" : m.modalidad}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">
                            {m.tipo === "electiva" ? `${m.creditos || 0} créditos` : `${m.carga_horaria_semanal || 4} hs/sem`}
                          </td>
                          <td className="py-3.5 px-4 text-slate-700 font-bold">
                            {m.comisiones_count || 0}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => toggleMateria(m.id, m.activa)}
                              className={`px-3 py-1 rounded-full text-xs font-bold border transition ${
                                m.activa === 1
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100"
                                  : "bg-rose-50 text-rose-700 border-rose-300 hover:bg-rose-100"
                              }`}
                            >
                              {m.activa === 1 ? "Activa" : "Inactiva"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Modal: Nueva Materia */}
            {modalMateriaOpen && (
              <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">Agregar Nueva Materia / Electiva</h2>
                      <p className="text-xs text-slate-500">Se incorporará al catálogo del Plan de Estudio 2023.</p>
                    </div>
                    <button
                      onClick={() => setModalMateriaOpen(false)}
                      className="text-slate-400 hover:text-slate-600 text-lg p-2"
                    >
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleSaveMateria} className="mt-6 space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Nombre de la Materia *</label>
                      <input
                        type="text"
                        placeholder="Ej: Taller de Ciberseguridad Avanzada"
                        value={formMateria.nombre}
                        onChange={(e) => setFormMateria({ ...formMateria, nombre: e.target.value })}
                        required
                        className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Nivel (Año) *</label>
                        <select
                          value={formMateria.nivel}
                          onChange={(e) => setFormMateria({ ...formMateria, nivel: Number(e.target.value) })}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                        >
                          {[1, 2, 3, 4, 5].map((lvl) => (
                            <option key={lvl} value={lvl}>
                              {lvl}° Año
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Tipo de Materia *</label>
                        <select
                          value={formMateria.tipo}
                          onChange={(e) => setFormMateria({ ...formMateria, tipo: e.target.value as any })}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                        >
                          <option value="obligatoria">Obligatoria</option>
                          <option value="electiva">Electiva</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Modalidad</label>
                        <select
                          value={formMateria.modalidad}
                          onChange={(e) => setFormMateria({ ...formMateria, modalidad: e.target.value })}
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                        >
                          <option value="A">Anual (A)</option>
                          <option value="1C">1° Cuatrimestre (1C)</option>
                          <option value="2C">2° Cuatrimestre (2C)</option>
                          <option value="1C-2C">1C o 2C</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {formMateria.tipo === "electiva" ? "Créditos" : "Hs Semanales"}
                        </label>
                        <input
                          type="number"
                          value={formMateria.tipo === "electiva" ? formMateria.creditos : formMateria.carga_horaria_semanal}
                          onChange={(e) =>
                            setFormMateria({
                              ...formMateria,
                              ...(formMateria.tipo === "electiva"
                                ? { creditos: Number(e.target.value) }
                                : { carga_horaria_semanal: Number(e.target.value) }),
                            })
                          }
                          className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setModalMateriaOpen(false)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        disabled={savingMateria}
                        className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition shadow-md disabled:opacity-50"
                      >
                        {savingMateria ? "Guardando..." : "Guardar Materia"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: BASE DE DATOS Y BACKUPS (1-CLIC DESCARGA / RESTAURACIÓN) */}
        {/* ========================================================================= */}
        {activeTab === "backup" && (
          <div className="space-y-6">
            {/* Backup & Restore Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Export Backup Card */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl mb-4">
                    📦
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Exportar Copia de Seguridad Completa</h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Descarga en un solo archivo JSON estructurado toda la base de datos de Cloudflare D1 (materias,
                    comisiones, bloques horarios, planes de estudio, correlativas y relaciones).
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    onClick={handleDownloadBackup}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition shadow-md"
                  >
                    <span>⬇️</span>
                    <span>Descargar Backup JSON ({totalDbRecords} registros)</span>
                  </button>
                </div>
              </div>

              {/* Restore Backup Card */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-2xl mb-4">
                    🔄
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Restaurar Copia de Seguridad</h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Importa un archivo de respaldo previo en formato JSON. Se insertarán y actualizarán las tablas en
                    orden secuencial de dependencias.
                  </p>
                </div>

                <form onSubmit={handleRestoreBackup} className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                  <input
                    type="file"
                    accept=".json"
                    onChange={(e) => setRestoreFile(e.target.files?.[0] || null)}
                    className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />

                  {restoreMessage && (
                    <div
                      className={`p-3 rounded-xl text-xs font-medium ${
                        restoreMessage.type === "success"
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                          : "bg-rose-50 text-rose-800 border border-rose-200"
                      }`}
                    >
                      {restoreMessage.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={!restoreFile || restoring}
                    className="w-full bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition shadow-sm"
                  >
                    <span>{restoring ? "Restaurando base de datos..." : "Subir y Restaurar"}</span>
                  </button>
                </form>
              </div>
            </div>

            {/* D1 Table Health Monitor */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Monitor de Tablas D1 en Vivo</h3>
                  <p className="text-xs text-slate-500">Conteo de registros por entidad del sistema</p>
                </div>
                <button
                  onClick={fetchHealth}
                  disabled={loadingHealth}
                  className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-1.5 rounded-lg transition"
                >
                  {loadingHealth ? "Consultando..." : "🔄 Actualizar"}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3">
                {tableHealth.map((t) => (
                  <div
                    key={t.table}
                    className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-[11px] font-bold text-slate-700 font-mono truncate">{t.table}</p>
                      <p className="text-xs font-black text-slate-900 mt-0.5">{t.count} filas</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
