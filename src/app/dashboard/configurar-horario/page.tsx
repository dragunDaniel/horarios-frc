"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Clock, MapPin, User, CheckCircle2 } from "lucide-react";

export default function ConfigurarHorarioPage() {
  const [materias, setMaterias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMateria, setSelectedMateria] = useState<any | null>(null);
  
  // Refresh function
  const fetchMaterias = () => {
    fetch("/api/subjects")
      .then(res => res.json())
      .then((data: any) => {
        if (Array.isArray(data)) {
          setMaterias(data);
          // Actualizar selectedMateria si ya estaba seleccionada
          if (selectedMateria) {
            setSelectedMateria(data.find(m => m.id === selectedMateria.id));
          }
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMaterias();
  }, []);

  const router = useRouter();
  
  const handleEnroll = async (comision_id: number, enroll: boolean) => {
    await fetch("/api/schedule/enroll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comision_id, enroll })
    });
    fetchMaterias();
    router.refresh(); // Actualiza el dashboard cuando regrese
  };

  const filteredMaterias = materias.filter(m => m.nombre.toLowerCase().includes(searchTerm.toLowerCase()));

  const mapDiaString = (dia: number) => {
    const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    return dias[dia - 1] || "";
  };

  return (
    <div className="flex flex-col min-h-screen p-10 pb-20 pt-10">
      <div className="mb-6 shrink-0">
        <h1 className="font-headline-md text-3xl font-bold text-on-surface mb-2">Armar Horario</h1>
        <p className="font-body-md text-on-surface-variant">Busca tus materias e inscríbete en las comisiones que prefieras.</p>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden">
        {/* Left Panel: Buscador de materias */}
        <div className="w-full lg:w-1/3 flex flex-col bg-surface-container border border-outline-variant rounded-xl overflow-hidden shadow-sm shadow-black/20 shrink-0 lg:h-full h-[40vh]">
          <div className="p-4 border-b border-outline-variant bg-surface-container-high shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
              <input 
                type="text" 
                placeholder="Buscar materia..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant rounded-lg pl-9 pr-4 py-2 text-sm text-on-surface focus:border-primary outline-none"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {loading ? (
              <div className="text-center p-4 text-on-surface-variant text-sm">Cargando...</div>
            ) : filteredMaterias.length === 0 ? (
              <div className="text-center p-4 text-on-surface-variant text-sm">No se encontraron materias.</div>
            ) : (
              filteredMaterias.map((m) => {
                const isEnrolled = m.comisiones.some((c:any) => c.isEnrolled);
                return (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMateria(m)}
                    className={`w-full text-left p-3 rounded-lg mb-1 transition-colors flex items-center justify-between group ${selectedMateria?.id === m.id ? 'bg-primary/20 border border-primary/50' : 'hover:bg-surface-container-high border border-transparent'}`}
                  >
                    <div>
                      <h4 className={`font-bold text-sm ${selectedMateria?.id === m.id ? 'text-primary' : 'text-on-surface'}`}>{m.nombre}</h4>
                      <span className="text-xs text-on-surface-variant">Nivel {m.nivel}</span>
                    </div>
                    {isEnrolled && <CheckCircle2 className="w-4 h-4 text-[#4ade80] shrink-0" />}
                  </button>
                )
              })
            )}
          </div>
        </div>

        {/* Right Panel: Detalle de la materia y comisiones */}
        <div className="w-full lg:w-2/3 bg-surface-container border border-outline-variant rounded-xl overflow-y-auto shadow-sm shadow-black/20 p-4 sm:p-6 lg:h-full h-[60vh]">
          {!selectedMateria ? (
            <div className="h-full flex items-center justify-center text-on-surface-variant text-center p-4">
              Selecciona una materia para ver sus horarios
            </div>
          ) : (
            <div>
              <div className="mb-6 border-b border-outline-variant pb-4">
                <h2 className="text-2xl font-bold text-on-surface mb-1">{selectedMateria.nombre}</h2>
                <div className="flex flex-wrap gap-2 text-sm text-on-surface-variant mt-3">
                  <span className="bg-surface-container-high px-3 py-1 rounded-full border border-outline-variant/50">Código: {selectedMateria.codigo}</span>
                  <span className="bg-surface-container-high px-3 py-1 rounded-full border border-outline-variant/50">{selectedMateria.carga_horaria_semanal} hs semanales</span>
                  <span className="bg-surface-container-high px-3 py-1 rounded-full border border-outline-variant/50">Modalidad {selectedMateria.modalidad}</span>
                </div>
              </div>

              <h3 className="font-bold text-lg text-on-surface mb-4">Comisiones Disponibles</h3>
              
              <div className="space-y-4">
                {selectedMateria.comisiones.length === 0 ? (
                  <p className="text-sm text-on-surface-variant">No hay comisiones cargadas para esta materia.</p>
                ) : (
                  selectedMateria.comisiones.map((c: any) => (
                    <div key={c.id} className={`p-4 sm:p-5 rounded-xl border ${c.isEnrolled ? 'bg-primary/10 border-primary' : 'bg-surface-container-high border-outline-variant'} transition-colors`}>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="font-bold text-on-surface text-lg">Comisión {c.id}</span>
                            {c.isEnrolled && <span className="bg-primary text-on-primary text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">Inscripto</span>}
                          </div>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-on-surface-variant">
                            <span className="flex items-center gap-1"><User className="w-4 h-4 shrink-0" /> {c.docente}</span>
                            <span className="flex items-center gap-1"><MapPin className="w-4 h-4 shrink-0" /> {c.aula_oficial}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleEnroll(c.id, !c.isEnrolled)}
                          className={`w-full sm:w-auto px-4 py-2 rounded-lg font-bold text-sm transition-colors shrink-0 ${c.isEnrolled ? 'bg-error/20 text-error hover:bg-error/30 border border-error/50' : 'bg-primary hover:bg-primary/90 text-on-primary'}`}
                        >
                          {c.isEnrolled ? 'Dar de Baja' : 'Inscribirme'}
                        </button>
                      </div>

                      <div className="bg-surface-container-lowest rounded-lg p-3 border border-outline-variant/50">
                        <p className="text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-wider">Horarios</p>
                        <div className="flex flex-col gap-2">
                          {c.horarios.length === 0 ? (
                            <span className="text-sm text-on-surface-variant">Sin horarios asignados</span>
                          ) : (
                            c.horarios.map((h: any, i: number) => (
                              <div key={i} className="flex flex-wrap items-center gap-3 text-sm text-on-surface">
                                <span className="w-24 font-semibold">{mapDiaString(h.dia_semana)}</span>
                                <span className="flex items-center gap-1 bg-surface-container py-1 px-3 rounded-full border border-outline-variant"><Clock className="w-3 h-3 text-primary shrink-0" /> {h.hora_inicio} - {h.hora_fin}</span>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
