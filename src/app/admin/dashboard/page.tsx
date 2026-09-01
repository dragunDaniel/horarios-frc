"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export const runtime = "edge";

type Materia = {
  id: number;
  nombre: string;
  nivel: number;
  activa: number;
};

type Comision = {
  id: number;
  nombre: string;
  docente: string;
  activa: number;
  materia_nombre: string;
};

export default function AdminDashboardPage() {
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [comisiones, setComisiones] = useState<Comision[]>([]);
  const [selectedMateria, setSelectedMateria] = useState<number | null>(null);
  const [loadingMaterias, setLoadingMaterias] = useState(true);
  const [loadingComisiones, setLoadingComisiones] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchMaterias();
  }, []);

  const fetchMaterias = async () => {
    setLoadingMaterias(true);
    const res = await fetch("/api/admin/materias");
    if (res.ok) {
      const data: Materia[] = await res.json();
      setMaterias(data);
    }
    setLoadingMaterias(false);
  };

  const fetchComisiones = async (materiaId: number) => {
    setLoadingComisiones(true);
    const res = await fetch(`/api/admin/comisiones?materiaId=${materiaId}`);
    if (res.ok) {
      const data: Comision[] = await res.json();
      setComisiones(data);
    }
    setLoadingComisiones(false);
  };

  const toggleMateria = async (id: number, current: number) => {
    const newVal = current === 1 ? 0 : 1;
    const res = await fetch("/api/admin/materias", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, activa: newVal }),
    });
    if (res.ok) {
      setMaterias(materias.map(m => (m.id === id ? { ...m, activa: newVal } : m)));
    }
  };

  const toggleComision = async (id: number, current: number) => {
    const newVal = current === 1 ? 0 : 1;
    const res = await fetch("/api/admin/comisiones", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, activa: newVal }),
    });
    if (res.ok) {
      setComisiones(comisiones.map(c => (c.id === id ? { ...c, activa: newVal } : c)));
    }
  };

  return (
    <div className="min-h-[100dvh] bg-gray-50 flex flex-col">
      <header className="bg-gray-900 text-white p-4 shadow">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Panel de Administrador</h1>
          <button 
            onClick={() => router.push("/")}
            className="text-sm bg-gray-700 px-3 py-1 rounded hover:bg-gray-600"
          >
            Volver al Inicio
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 flex flex-col md:flex-row gap-6">
        <section className="flex-1 bg-white p-4 rounded-xl shadow overflow-auto">
          <h2 className="text-lg font-bold mb-4 border-b pb-2">Materias</h2>
          {loadingMaterias ? (
            <div className="space-y-2 animate-pulse">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-12 bg-gray-100 rounded-lg p-2 flex items-center justify-between">
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                  <div className="h-6 w-16 bg-gray-200 rounded" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {materias.map((m) => (
                <div 
                  key={m.id} 
                  className={`flex items-center justify-between p-2 border rounded ${selectedMateria === m.id ? "bg-blue-50 border-blue-200" : ""}`}
                >
                  <div 
                    className="flex-1 cursor-pointer"
                    onClick={() => {
                      setSelectedMateria(m.id);
                      fetchComisiones(m.id);
                    }}
                  >
                    <span className="font-semibold">{m.nombre}</span>
                    <span className="text-xs text-gray-500 ml-2">Nivel {m.nivel}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMateria(m.id, m.activa);
                    }}
                    className={`px-3 py-1 rounded text-sm font-medium ${m.activa === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                  >
                    {m.activa === 1 ? 'Activa' : 'Inactiva'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="flex-1 bg-white p-4 rounded-xl shadow overflow-auto">
          <h2 className="text-lg font-bold mb-4 border-b pb-2">Comisiones {selectedMateria && `(Materia ID: ${selectedMateria})`}</h2>
          {loadingComisiones ? (
            <div className="space-y-2 animate-pulse">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-12 bg-gray-100 rounded-lg p-2 flex items-center justify-between">
                  <div className="h-4 bg-gray-200 rounded w-1/3" />
                  <div className="h-6 w-16 bg-gray-200 rounded" />
                </div>
              ))}
            </div>
          ) : !selectedMateria ? (
            <p className="text-gray-500 text-sm">Selecciona una materia para ver sus comisiones.</p>
          ) : comisiones.length === 0 ? (
            <p className="text-gray-500 text-sm">No hay comisiones para esta materia.</p>
          ) : (
            <div className="space-y-2">
              {comisiones.map((c) => (
                <div key={c.id} className="flex items-center justify-between p-2 border rounded">
                  <div>
                    <span className="font-semibold">{c.nombre}</span>
                    <p className="text-xs text-gray-500">Docente: {c.docente}</p>
                  </div>
                  <button
                    onClick={() => toggleComision(c.id, c.activa)}
                    className={`px-3 py-1 rounded text-sm font-medium ${c.activa === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                  >
                    {c.activa === 1 ? 'Activa' : 'Inactiva'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
