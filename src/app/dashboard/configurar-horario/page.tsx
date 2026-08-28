"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Clock, MapPin, User, CheckCircle2 } from "lucide-react";

export default function ConfigurarHorarioPage() {
  const [materias, setMaterias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedMateria, setSelectedMateria] = useState<any | null>(null);
  const [loadingEnroll, setLoadingEnroll] = useState<number | null>(null);
  
  const fetchMaterias = () => {
    fetch("/api/subjects")
      .then(res => res.json())
      .then((data: any) => {
        if (Array.isArray(data)) {
          setMaterias(data);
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
    setLoadingEnroll(comision_id);
    await fetch("/api/schedule/enroll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comision_id, enroll })
    });
    fetchMaterias();
    router.refresh();
    setLoadingEnroll(null);
  };

  const filteredMaterias = materias.filter(m => {
    const matchesSearch = m.nombre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesYear = selectedYear ? m.nivel === selectedYear : true;
    return matchesSearch && matchesYear;
  });

  const mapDiaString = (dia: number) => {
    const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    return dias[dia - 1] || "";
  };

  return (
    <div className="flex flex-col h-[calc(100dvh-64px)] lg:h-screen px-0 lg:px-gutter pt-0 lg:pt-stack-md lg:pb-stack-lg bg-background">
      <div className="hidden lg:block mb-stack-md shrink-0 pb-stack-sm">
        <h1 className="font-headline-lg font-bold text-primary mb-1">Armar Horario</h1>
        <p className="font-body-sm text-on-surface-variant">Busca tus materias e inscríbete en las comisiones que prefieras.</p>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-0 lg:gap-stack-md overflow-hidden min-h-0">
        {/* Left Panel: Buscador de materias */}
        <div className="w-full lg:w-1/3 flex flex-col bg-surface-container-lowest lg:border border-outline-variant lg:rounded-xl overflow-hidden shadow-sm shrink-0 h-[40vh] lg:h-full">
          <div className="p-3 border-b border-outline-variant bg-surface-container shrink-0 flex flex-col gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
              <input 
                type="text" 
                placeholder="Buscar materia..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant rounded pl-9 pr-3 py-1.5 font-body-sm text-on-surface focus:border-primary focus:outline-none transition-colors"
              />
            </div>
            {/* Year Filters */}
            <div className="flex gap-1 overflow-x-auto hide-scrollbar pb-1">
              <button 
                onClick={() => setSelectedYear(null)} 
                className={`px-3 py-1 rounded-full font-mono text-[10px] whitespace-nowrap transition-colors border ${selectedYear === null ? 'bg-primary text-background border-primary' : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary/50'}`}
              >
                Todos
              </button>
              {[1,2,3,4,5].map(year => (
                <button 
                  key={year}
                  onClick={() => setSelectedYear(year)} 
                  className={`px-3 py-1 rounded-full font-mono text-[10px] whitespace-nowrap transition-colors border ${selectedYear === year ? 'bg-primary text-background border-primary' : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary/50'}`}
                >
                  {year}º Año
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 pb-8 relative" style={{ maskImage: "linear-gradient(to bottom, black 85%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 85%, transparent 100%)" }}>
            {loading ? (
              <div className="text-center p-4 font-mono text-[11px] text-on-surface-variant">Cargando...</div>
            ) : filteredMaterias.length === 0 ? (
              <div className="text-center p-4 font-mono text-[11px] text-on-surface-variant">No se encontraron materias.</div>
            ) : (
              filteredMaterias.map((m) => {
                const isEnrolled = m.comisiones.some((c:any) => c.isEnrolled);
                return (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMateria(m)}
                    className={`w-full text-left p-3 rounded mb-1 transition-colors flex items-center justify-between group ${selectedMateria?.id === m.id ? 'bg-surface-container-highest border border-[#555]' : 'bg-surface-container-lowest hover:bg-surface-container border border-transparent hover:border-outline-variant'}`}
                  >
                    <div>
                      <h4 className={`font-body-sm font-semibold ${selectedMateria?.id === m.id ? 'text-primary' : 'text-on-surface'}`}>{m.nombre}</h4>
                      <span className="font-mono text-[10px] text-on-surface-variant">Nivel {m.nivel}</span>
                    </div>
                    {isEnrolled && <CheckCircle2 className="w-4 h-4 text-primary shrink-0 opacity-70" />}
                  </button>
                )
              })
            )}
          </div>
        </div>

        {/* Right Panel: Detalle de la materia y comisiones */}
          <div 
            className="w-full lg:w-2/3 bg-background lg:border border-outline-variant lg:rounded-xl overflow-y-auto lg:shadow-sm p-4 sm:p-6 pb-24 lg:pb-6 h-[calc(100dvh-64px-40vh)] lg:h-full z-20 relative"
            style={{ 
              maskImage: "linear-gradient(to bottom, transparent 0%, black 5%, black 90%, transparent 100%)", 
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 5%, black 90%, transparent 100%)" 
            }}
          >
          {!selectedMateria ? (
            <div className="h-full flex items-center justify-center font-mono text-[11px] text-on-surface-variant text-center p-4 border-2 border-dashed border-outline-variant rounded-lg">
              Selecciona una materia para ver sus horarios
            </div>
          ) : (
            <div>
              <div className="mb-6 border-b border-outline-variant pb-4">
                <h2 className="font-headline-md font-bold text-primary mb-2">{selectedMateria.nombre}</h2>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-surface-container font-mono text-[10px] px-2 py-1 rounded border border-outline-variant text-on-surface-variant uppercase">Cod {selectedMateria.codigo}</span>
                  <span className="bg-surface-container font-mono text-[10px] px-2 py-1 rounded border border-outline-variant text-on-surface-variant uppercase">{selectedMateria.carga_horaria_semanal} hs semanales</span>
                  <span className="bg-surface-container font-mono text-[10px] px-2 py-1 rounded border border-outline-variant text-on-surface-variant uppercase">Modalidad {selectedMateria.modalidad}</span>
                </div>
              </div>

              <h3 className="font-body-lg font-bold text-primary mb-4">Comisiones Disponibles</h3>
              
              <div className="space-y-4">
                {selectedMateria.comisiones.length === 0 ? (
                  <p className="font-mono text-[11px] text-on-surface-variant">No hay comisiones cargadas para esta materia.</p>
                ) : (
                  selectedMateria.comisiones.map((c: any) => (
                    <div key={c.id} className={`p-4 rounded-xl border transition-colors ${c.isEnrolled ? 'bg-surface-container-highest border-outline' : 'bg-surface-container border-outline-variant'}`}>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="font-bold text-primary font-body-sm">Comisión {c.nombre || c.id}</span>
                            {c.isEnrolled && <span className="bg-[#222] text-primary border border-outline-variant font-mono text-[9px] uppercase px-2 py-0.5 rounded">Inscripto</span>}
                          </div>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-mono text-[11px] text-on-surface-variant">
                            <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 shrink-0" /> {c.docente}</span>
                            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 shrink-0" /> {c.aula_oficial}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleEnroll(c.id, !c.isEnrolled)}
                          disabled={loadingEnroll === c.id}
                          className={`w-full sm:w-auto px-4 py-1.5 rounded font-mono text-[11px] font-bold transition-colors shrink-0 border relative flex items-center justify-center min-w-[120px] ${c.isEnrolled ? 'bg-[#2a1111] text-error hover:bg-[#331111] border-[#552222]' : 'bg-primary text-background hover:bg-tertiary-container border-primary'} ${loadingEnroll === c.id ? 'opacity-70 cursor-wait' : ''}`}
                        >
                          {loadingEnroll === c.id ? (
                            <div className="flex gap-1 items-center justify-center h-4">
                              <span className="w-1.5 h-1.5 rounded-full bg-current animate-[bounce_1s_infinite_0ms]"></span>
                              <span className="w-1.5 h-1.5 rounded-full bg-current animate-[bounce_1s_infinite_200ms]"></span>
                              <span className="w-1.5 h-1.5 rounded-full bg-current animate-[bounce_1s_infinite_400ms]"></span>
                            </div>
                          ) : (
                            c.isEnrolled ? 'Anular Cursado' : 'Registrar Cursado'
                          )}
                        </button>
                      </div>

                      <div className="bg-surface-container-lowest rounded border border-outline-variant p-3">
                        <p className="font-mono text-[9px] text-on-surface-variant mb-2 uppercase tracking-widest">Horarios</p>
                        <div className="flex flex-col gap-2">
                          {c.horarios.length === 0 ? (
                            <span className="font-mono text-[11px] text-on-surface-variant">Sin horarios asignados</span>
                          ) : (
                            c.horarios.map((h: any, i: number) => (
                              <div key={i} className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-primary">
                                <span className="w-24 font-bold">{mapDiaString(h.dia_semana)}</span>
                                <span className="flex items-center gap-1.5 bg-surface-container py-1 px-2.5 rounded border border-outline-variant"><Clock className="w-3 h-3 text-on-surface-variant shrink-0" /> {h.hora_inicio} - {h.hora_fin}</span>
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
