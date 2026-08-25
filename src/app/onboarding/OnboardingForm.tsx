"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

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
      const data = await res.json();
      setError(data.error || "Ocurrió un error");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-red-500 text-sm bg-red-50 p-3 rounded">{error}</div>}
      
      <div>
        <label className="block text-sm font-medium text-gray-700">Legajo</label>
        <input 
          type="text" 
          required 
          value={legajo}
          onChange={e => setLegajo(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-black"
          placeholder="Ej: 12345"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Nombre Visible</label>
        <input 
          type="text" 
          required 
          value={nombreVisible}
          onChange={e => setNombreVisible(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-black"
        />
        <p className="text-xs text-gray-500 mt-1">Este nombre verán tus compañeros si compartes horarios.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Plan de Estudio</label>
        <select 
          required
          value={planId}
          onChange={e => setPlanId(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-black"
        >
          {planes.map(p => (
             <option key={p.id} value={p.id}>{p.carrera_nombre} - {p.plan_nombre}</option>
          ))}
        </select>
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none disabled:opacity-50"
      >
        {loading ? "Guardando..." : "Finalizar Registro"}
      </button>
    </form>
  );
}
