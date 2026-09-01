"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowRight, 
  ArrowLeft,
  BookOpen, 
  GraduationCap, 
  User, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Calendar, 
  Check, 
  ChevronDown, 
  ChevronRight,
  MapPin,
  Award
} from "lucide-react";
import { ButtonSpinner, Spinner } from "@/components/ui/LoadingState";
import { getSubjectColors } from "@/lib/colors";

export default function OnboardingForm({ googleData, planes }: { googleData: any, planes: any[] }) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1 State
  const [legajo, setLegajo] = useState("");
  const [nombreVisible, setNombreVisible] = useState(googleData?.name || googleData?.email?.split('@')[0] || "");
  const [planId, setPlanId] = useState(planes[0]?.id || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Step 2 State (Academic Progress)
  const [allMaterias, setAllMaterias] = useState<any[]>([]);
  const [statusMap, setStatusMap] = useState<Record<number, string>>({});
  const [selectedPreset, setSelectedPreset] = useState<string>("ingresante");
  const [customizing, setCustomizing] = useState(false);

  // Step 3 State (Schedule Inscription)
  const [allSubjectsWithComisiones, setAllSubjectsWithComisiones] = useState<any[]>([]);
  const [selectedComisiones, setSelectedComisiones] = useState<Record<number, number>>({}); // materia_id -> comision_id
  const [activeNivelFilter, setActiveNivelFilter] = useState<number>(1);

  // Fetch subjects once Step 1 is done
  const loadAcademicData = async () => {
    try {
      const [progRes, subRes] = await Promise.all([
        fetch("/api/progress"),
        fetch("/api/subjects")
      ]);
      const progData = await progRes.json() as any;
      const subData = await subRes.json() as any;

      if (progData && progData.materias) {
        setAllMaterias(progData.materias);
        const map: Record<number, string> = {};
        progData.materias.forEach((m: any) => {
          map[m.id] = m.estado || "pendiente";
        });
        setStatusMap(map);
      }

      if (Array.isArray(subData)) {
        setAllSubjectsWithComisiones(subData);
      }
    } catch (e) {
      console.error("Error loading onboarding subjects data:", e);
    }
  };

  // STEP 1 SUBMIT -> Creates User & Sets Session Cookie
  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ legajo, nombreVisible, planId }),
      });

      if (res.ok) {
        await loadAcademicData();
        setStep(2);
      } else {
        const data = await res.json() as any;
        setError(data.error || "Ocurrió un error al configurar tu cuenta");
      }
    } catch (err: any) {
      setError("Error de conexión. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  // Preset Selection for Step 2
  const applyPreset = (preset: string) => {
    setSelectedPreset(preset);
    const newMap: Record<number, string> = {};

    allMaterias.forEach((m) => {
      if (preset === "ingresante") {
        newMap[m.id] = "pendiente";
      } else if (preset === "primer_ano") {
        newMap[m.id] = (m.nivel === 1 && m.tipo !== "electiva") ? "aprobada" : "pendiente";
      } else if (preset === "segundo_ano") {
        newMap[m.id] = (m.nivel <= 2 && m.tipo !== "electiva") ? "aprobada" : "pendiente";
      } else if (preset === "tercer_ano") {
        newMap[m.id] = (m.nivel <= 3 && m.tipo !== "electiva") ? "aprobada" : "pendiente";
      } else if (preset === "cuarto_ano") {
        newMap[m.id] = (m.nivel <= 4 && m.tipo !== "electiva") ? "aprobada" : "pendiente";
      }
    });

    setStatusMap(newMap);

    // Auto-set suggested year for step 3 schedule
    if (preset === "ingresante") setActiveNivelFilter(1);
    else if (preset === "primer_ano") setActiveNivelFilter(2);
    else if (preset === "segundo_ano") setActiveNivelFilter(3);
    else if (preset === "tercer_ano") setActiveNivelFilter(4);
    else if (preset === "cuarto_ano") setActiveNivelFilter(5);
  };

  // STEP 2 SUBMIT -> Saves Academic Progress
  const handleStep2Submit = async () => {
    setLoading(true);
    try {
      const updates = Object.entries(statusMap).map(([materiaId, estado]) => ({
        materia_id: Number(materiaId),
        estado,
      }));

      // Apply batch updates
      for (const item of updates) {
        if (item.estado !== "pendiente") {
          await fetch("/api/progress/update", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(item),
          });
        }
      }

      setStep(3);
    } catch (e) {
      console.error(e);
      setStep(3);
    } finally {
      setLoading(false);
    }
  };

  // STEP 3 TOGGLE COMISION
  const toggleComision = (materiaId: number, comisionId: number) => {
    setSelectedComisiones((prev) => {
      const next = { ...prev };
      if (next[materiaId] === comisionId) {
        delete next[materiaId];
      } else {
        next[materiaId] = comisionId;
      }
      return next;
    });
  };

  // STEP 3 SUBMIT -> Enrolls selected commissions
  const handleStep3Submit = async () => {
    setLoading(true);
    try {
      const comisionIds = Object.values(selectedComisiones);
      for (const cId of comisionIds) {
        await fetch("/api/schedule/enroll", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ comision_id: cId, enroll: true }),
        });
      }
      setStep(4);
    } catch (e) {
      console.error(e);
      setStep(4);
    } finally {
      setLoading(false);
    }
  };

  // Progress summary percentage calculation
  const approvedCount = Object.values(statusMap).filter((s) => s === "aprobada").length;
  const enrolledCount = Object.keys(selectedComisiones).length;

  return (
    <div className="w-full max-w-xl mx-auto select-none">
      
      {/* Steps Indicator Bar */}
      <div className="flex items-center justify-between gap-2 mb-6">
        {[
          { num: 1, label: "Perfil" },
          { num: 2, label: "Avance" },
          { num: 3, label: "Horario" },
          { num: 4, label: "Listo" },
        ].map((s) => {
          const isCurrent = step === s.num;
          const isDone = step > s.num;

          return (
            <div key={s.num} className="flex-1 flex flex-col items-center gap-1.5">
              <div className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                isDone 
                  ? "bg-emerald-500" 
                  : isCurrent 
                    ? "bg-primary shadow-sm shadow-blue-500/50" 
                    : "bg-surface-container-high"
              }`} />
              <span className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                isCurrent ? "text-primary" : isDone ? "text-emerald-500" : "text-on-surface-variant/60"
              }`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* STEP 1: DATOS BÁSICOS & PERFIL */}
      {/* ========================================================================= */}
      {step === 1 && (
        <form onSubmit={handleStep1Submit} className="space-y-5 animate-in fade-in duration-300">
          <div>
            <h2 className="font-headline-md text-2xl font-bold text-on-surface mb-1">
              Bienvenido a Horarios FRC
            </h2>
            <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant">
              Configuremos tu cuenta para acceder a tu plan de estudios y horarios.
            </p>
          </div>

          {error && (
            <div className="text-red-500 text-xs bg-red-500/10 border border-red-500/20 p-3.5 rounded-2xl font-medium">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-bold font-mono text-on-surface uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-primary" /> Legajo Universitario
            </label>
            <input 
              type="number" 
              required 
              value={legajo}
              onChange={(e) => setLegajo(e.target.value)}
              className="w-full rounded-2xl border border-outline-variant bg-surface-container px-4 py-3 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-on-surface-variant/40"
              placeholder="Ej: 89452"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold font-mono text-on-surface uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-primary" /> Nombre Visible
            </label>
            <input 
              type="text" 
              required 
              value={nombreVisible}
              onChange={(e) => setNombreVisible(e.target.value)}
              className="w-full rounded-2xl border border-outline-variant bg-surface-container px-4 py-3 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
            <p className="text-[11px] font-mono text-on-surface-variant">
              Este nombre verán tus compañeros si compartes tu horario.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold font-mono text-on-surface uppercase tracking-wider flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-primary" /> Plan de Estudio
            </label>
            <div className="relative">
              <select 
                required
                value={planId}
                onChange={(e) => setPlanId(e.target.value)}
                className="w-full rounded-2xl border border-outline-variant bg-surface-container px-4 py-3 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none cursor-pointer"
              >
                {planes.map((p) => (
                  <option key={p.id} value={p.id}>{p.carrera_nombre} - {p.plan_nombre}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full flex justify-center items-center gap-2 py-3.5 px-4 rounded-2xl shadow-lg shadow-blue-500/25 font-bold text-white bg-primary hover:bg-primary/90 active:scale-95 disabled:opacity-50 transition-all mt-6 text-sm group"
          >
            {loading ? (
              <>
                <ButtonSpinner />
                <span>Creando cuenta...</span>
              </>
            ) : (
              <>
                <span>Continuar a Situación Académica</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>
      )}

      {/* ========================================================================= */}
      {/* STEP 2: ESTADO ACADÉMICO / AVANCE */}
      {/* ========================================================================= */}
      {step === 2 && (
        <div className="space-y-5 animate-in fade-in duration-300">
          <div>
            <h2 className="font-headline-md text-2xl font-bold text-on-surface mb-1">
              ¿Cuál es tu situación académica?
            </h2>
            <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant">
              Selecciona tu avance para calcular tu progreso del Plan 2023 y sugerirte materias.
            </p>
          </div>

          {/* Quick Presets Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              { id: "ingresante", title: "🐣 Soy Ingresante", desc: "Todo pendiente, cursaré 1° año" },
              { id: "primer_ano", title: "📘 Aprobé 1.º Año", desc: "Cursando materias de 2° año" },
              { id: "segundo_ano", title: "📗 Aprobé 1.º y 2.º Año", desc: "Cursando materias de 3° año" },
              { id: "tercer_ano", title: "📙 Aprobé hasta 3.º Año", desc: "Cursando materias de 4° año" },
            ].map((p) => {
              const active = selectedPreset === p.id && !customizing;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setCustomizing(false);
                    applyPreset(p.id);
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    active
                      ? "bg-primary/10 border-primary shadow-sm ring-2 ring-primary/20"
                      : "bg-surface-container border-outline-variant hover:bg-surface-container-high"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-on-surface">{p.title}</span>
                    {active && <CheckCircle2 className="w-4 h-4 text-primary" />}
                  </div>
                  <span className="font-mono text-[10px] text-on-surface-variant mt-1">
                    {p.desc}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Customize link */}
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => setCustomizing(!customizing)}
              className="font-mono text-xs font-bold text-primary hover:underline"
            >
              {customizing ? "Ocultar personalización" : "⚙️ Personalizar materia por materia"}
            </button>
          </div>

          {/* Custom Subject Selector Accordion */}
          {customizing && (
            <div className="max-h-64 overflow-y-auto space-y-2 p-3 bg-surface-container rounded-2xl border border-outline-variant hide-scrollbar">
              {allMaterias.map((m) => {
                const current = statusMap[m.id] || "pendiente";
                return (
                  <div key={m.id} className="flex items-center justify-between gap-2 p-2 rounded-xl bg-surface-container-lowest border border-outline-variant/60">
                    <div className="min-w-0 flex-1">
                      <span className="font-bold text-xs text-on-surface truncate block">
                        {m.nombre}
                      </span>
                      <span className="font-mono text-[10px] text-on-surface-variant">
                        {m.nivel}º Año {m.tipo === "electiva" ? "• Electiva" : ""}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {["aprobada", "regular", "pendiente"].map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatusMap((prev) => ({ ...prev, [m.id]: st }))}
                          className={`px-2 py-1 rounded-lg font-mono text-[10px] font-bold border transition-all ${
                            current === st
                              ? st === "aprobada"
                                ? "bg-emerald-500 text-white border-emerald-500"
                                : st === "regular"
                                  ? "bg-amber-500 text-white border-amber-500"
                                  : "bg-primary text-white border-primary"
                              : "bg-surface-container border-outline-variant text-on-surface-variant"
                          }`}
                        >
                          {st === "aprobada" ? "Aprobada" : st === "regular" ? "Regular" : "Pendiente"}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Quick Counter */}
          <div className="p-3.5 rounded-2xl bg-surface-container border border-outline-variant/80 flex items-center justify-between font-mono text-xs">
            <span className="text-on-surface-variant">Materias seleccionadas como aprobadas:</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{approvedCount}</span>
          </div>

          <div className="flex items-center gap-3 pt-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-3.5 rounded-2xl bg-surface-container border border-outline-variant text-on-surface font-bold text-xs hover:bg-surface-container-high"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={handleStep2Submit}
              className="flex-1 flex justify-center items-center gap-2 py-3.5 px-4 rounded-2xl shadow-lg shadow-blue-500/25 font-bold text-white bg-primary hover:bg-primary/90 active:scale-95 transition-all text-sm group"
            >
              {loading ? (
                <>
                  <ButtonSpinner />
                  <span>Guardando avance...</span>
                </>
              ) : (
                <>
                  <span>Continuar a Armar Horario</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STEP 3: ARMAR HORARIO / SELECCIÓN DE COMISIONES */}
      {/* ========================================================================= */}
      {step === 3 && (
        <div className="space-y-5 animate-in fade-in duration-300">
          <div>
            <h2 className="font-headline-md text-2xl font-bold text-on-surface mb-1">
              ¿Qué materias vas a cursar?
            </h2>
            <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant">
              Elige las materias y comisiones para armar tu horario inicial.
            </p>
          </div>

          {/* Year Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 hide-scrollbar">
            {[1, 2, 3, 4, 5].map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setActiveNivelFilter(y)}
                className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border transition-all ${
                  activeNivelFilter === y
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-surface-container border-outline-variant/60 text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                {y}º Año
              </button>
            ))}
          </div>

          {/* Subjects and Commissions List */}
          <div className="max-h-80 overflow-y-auto space-y-3 pr-1 hide-scrollbar">
            {allSubjectsWithComisiones
              .filter((s) => s.nivel === activeNivelFilter)
              .map((sub) => {
                const isSelectedMateria = !!selectedComisiones[sub.id];
                const selectedComisionId = selectedComisiones[sub.id];

                return (
                  <div
                    key={sub.id}
                    className="p-3.5 rounded-3xl bg-surface-container border border-outline-variant/80 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h4 className="font-bold text-sm text-on-surface">{sub.nombre}</h4>
                        <span className="font-mono text-[10px] text-on-surface-variant">
                          {sub.modalidad === "A" ? "Anual" : "Cuatrimestral"} {sub.tipo === "electiva" ? "• Electiva" : ""}
                        </span>
                      </div>
                      {isSelectedMateria && (
                        <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                          Inscripta
                        </span>
                      )}
                    </div>

                    {/* Commissions buttons */}
                    <div className="space-y-1.5 pt-1 border-t border-outline-variant/40">
                      <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider block">
                        Elegir Comisión:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {sub.comisiones?.map((com: any) => {
                          const isEnrolled = selectedComisionId === com.id;
                          return (
                            <button
                              key={com.id}
                              type="button"
                              onClick={() => toggleComision(sub.id, com.id)}
                              className={`p-2 rounded-xl font-mono text-left border transition-all flex flex-col justify-between ${
                                isEnrolled
                                  ? "bg-primary text-white border-primary shadow-sm"
                                  : "bg-surface-container-lowest border-outline-variant/60 text-on-surface hover:border-primary/40"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-xs">{com.nombre}</span>
                                {isEnrolled && <Check className="w-3.5 h-3.5 text-white" />}
                              </div>
                              <span className={`text-[10px] truncate ${isEnrolled ? "text-blue-100" : "text-on-surface-variant"}`}>
                                {com.aula_oficial} • {com.docente}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Enrolled Summary Banner */}
          <div className="p-3.5 rounded-2xl bg-surface-container border border-outline-variant flex items-center justify-between font-mono text-xs">
            <span className="text-on-surface-variant">Comisiones seleccionadas para tu horario:</span>
            <span className="font-bold text-primary">{enrolledCount}</span>
          </div>

          <div className="flex items-center gap-3 pt-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-4 py-3.5 rounded-2xl bg-surface-container border border-outline-variant text-on-surface font-bold text-xs hover:bg-surface-container-high"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={handleStep3Submit}
              className="flex-1 flex justify-center items-center gap-2 py-3.5 px-4 rounded-2xl shadow-lg shadow-blue-500/25 font-bold text-white bg-primary hover:bg-primary/90 active:scale-95 transition-all text-sm group"
            >
              {loading ? (
                <>
                  <ButtonSpinner />
                  <span>Configurando tu horario...</span>
                </>
              ) : (
                <>
                  <span>Finalizar Configuración</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STEP 4: ¡TODO LISTO! / CONFIRMACIÓN */}
      {/* ========================================================================= */}
      {step === 4 && (
        <div className="text-center py-6 space-y-6 animate-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/25">
            <Sparkles className="w-8 h-8" />
          </div>

          <div>
            <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface mb-2">
              ¡Todo listo, {nombreVisible.split(" ")[0]}! 🎉
            </h2>
            <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant max-w-sm mx-auto">
              Tu cuenta, tu progreso del Plan 2023 y tus horarios ya están configurados y sincronizados.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
            <div className="p-4 rounded-2xl bg-surface-container border border-outline-variant flex flex-col items-center">
              <span className="font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {approvedCount}
              </span>
              <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">
                Materias Aprobadas
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-surface-container border border-outline-variant flex flex-col items-center">
              <span className="font-mono text-2xl font-bold text-primary">
                {enrolledCount}
              </span>
              <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">
                Comisiones en Horario
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="w-full max-w-sm mx-auto flex justify-center items-center gap-2 py-4 px-6 rounded-2xl shadow-xl shadow-blue-500/30 font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:scale-95 transition-all text-base group"
          >
            <span>Ir a mi Dashboard</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}

    </div>
  );
}
