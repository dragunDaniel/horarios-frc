"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, GraduationCap, User } from "lucide-react";
import { ButtonSpinner } from "@/components/ui/LoadingState";

export default function OnboardingForm({ googleData, planes }: { googleData: any, planes: any[] }) {
  const [legajo, setLegajo] = useState("");
  const [nombreVisible, setNombreVisible] = useState(googleData?.email?.split('@')[0] || "");
  const [planId, setPlanId] = useState(planes[0]?.id || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ legajo, nombreVisible, planId }),
    });

    if (res.ok) {
      router.push("/dashboard");
    } else {
      const data: any = await res.json();
      setError(data.error || "Ocurrió un error");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="text-error text-sm bg-error/10 border border-error/20 p-4 rounded-lg font-medium">
          {error}
        </div>
      )}
      
      <div className="space-y-2">
        <label className="text-sm font-bold text-on-surface flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" /> Legajo Universitario
        </label>
        <input 
          type="number" 
          required 
          value={legajo}
          onChange={e => setLegajo(e.target.value)}
          className="w-full rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-on-surface-variant/50"
          placeholder="Ej: 12345"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-on-surface flex items-center gap-2">
          <User className="w-4 h-4 text-primary" /> Nombre Visible
        </label>
        <input 
          type="text" 
          required 
          value={nombreVisible}
          onChange={e => setNombreVisible(e.target.value)}
          className="w-full rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
        />
        <p className="text-xs text-on-surface-variant mt-1 font-medium">Este nombre verán tus compañeros si compartes horarios.</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-on-surface flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-primary" /> Plan de Estudio
        </label>
        <div className="relative">
          <select 
            required
            value={planId}
            onChange={e => setPlanId(e.target.value)}
            className="w-full rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none cursor-pointer"
          >
            {planes.map(p => (
              <option key={p.id} value={p.id}>{p.carrera_nombre} - {p.plan_nombre}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-on-surface-variant">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-lg shadow-md font-bold text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 transition-all mt-8 group"
      >
        {loading ? (
          <>
            <ButtonSpinner />
            <span>Configurando cuenta...</span>
          </>
        ) : (
          <>
            Comenzar <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>
    </form>
  );
}
