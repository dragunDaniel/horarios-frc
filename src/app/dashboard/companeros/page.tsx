"use client";

import { useEffect, useState } from "react";
import { Users, Clock, CheckCircle2, ChevronLeft, MapPin } from "lucide-react";
import { PageLoading } from "@/components/ui/LoadingState";

export const runtime = "edge";

export default function CompanerosPage() {
  const [friends, setFriends] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFriend, setSelectedFriend] = useState<string | null>(null);
  const [friendData, setFriendData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/shared/received", { cache: "no-store" })
      .then(res => res.json())
      .then((data: any) => {
        if (Array.isArray(data)) setFriends(data);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!selectedFriend) {
      setFriendData(null);
      return;
    }
    
    setFriendData(null);
    fetch(`/api/shared/${selectedFriend}`, { cache: "no-store" })
      .then(res => res.json())
      .then((data: any) => setFriendData(data));
  }, [selectedFriend]);

  const mapDiaString = (dia: number) => {
    const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    return dias[dia - 1] || "";
  };

  if (selectedFriend) {
    if (!friendData) {
      return (
        <div className="max-w-4xl mx-auto min-h-screen flex flex-col p-10 pb-20 pt-10">
          <button onClick={() => setSelectedFriend(null)} className="flex items-center gap-2 text-primary font-bold mb-8 hover:underline w-fit">
            <ChevronLeft className="w-5 h-5" /> Volver a compañeros
          </button>
          <PageLoading icon={Users} label="Cargando perfil del compañero..." sublabel="Obteniendo horarios y situación académica" />
        </div>
      );
    }

    if (friendData.error) {
      return (
        <div className="p-8">
          <button onClick={() => setSelectedFriend(null)} className="flex items-center gap-2 text-primary font-bold mb-6 hover:underline">
            <ChevronLeft className="w-5 h-5" /> Volver
          </button>
          <div className="bg-error/10 text-error p-4 rounded-lg">{friendData.error}</div>
        </div>
      );
    }

    return (
      <div className="max-w-6xl mx-auto min-h-screen flex flex-col p-10 pb-20 pt-10">
        <button onClick={() => setSelectedFriend(null)} className="flex items-center gap-2 text-primary font-bold mb-4 hover:underline w-fit">
          <ChevronLeft className="w-5 h-5" /> Volver a compañeros
        </button>
        
        <div className="mb-8 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary-container text-primary flex items-center justify-center font-headline-md text-2xl font-bold">
            {friendData.amigo.nombre_visible.substring(0,2).toUpperCase()}
          </div>
          <div>
            <h1 className="font-headline-md text-3xl font-bold text-on-surface mb-1">{friendData.amigo.nombre_visible}</h1>
            <p className="font-body-md text-on-surface-variant">Legajo: {friendData.amigo.legajo}</p>
          </div>
        </div>

        <div className="flex flex-col gap-8 flex-1 overflow-y-auto pr-4">
          {/* Horario */}
          {friendData.permiso.comparte_horario ? (
            <div className="bg-surface-container border border-outline-variant rounded-xl p-6">
              <h2 className="text-xl font-bold text-on-surface mb-4 border-b border-outline-variant pb-2">Horario Semanal</h2>
              <div className="flex flex-col gap-4">
                {friendData.schedule.length === 0 ? (
                  <p className="text-on-surface-variant">No tiene materias inscriptas.</p>
                ) : (
                  [2,3,4,5,6,7].map(diaNum => {
                    const materiasDia = friendData.schedule.filter((b:any) => b.dia_semana === diaNum).sort((a:any,b:any) => a.hora_inicio.localeCompare(b.hora_inicio));
                    if (materiasDia.length === 0) return null;
                    
                    return (
                      <div key={diaNum} className="bg-surface-container-high rounded-lg p-4">
                        <h3 className="font-bold text-primary mb-3">{mapDiaString(diaNum)}</h3>
                        <div className="space-y-3">
                          {materiasDia.map((block:any, idx:number) => (
                            <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-surface-container-lowest rounded-md gap-3">
                              <span className="font-bold text-on-surface text-sm sm:text-base">{block.materia}</span>
                              <div className="flex flex-wrap gap-2">
                                <span className="flex items-center gap-1 text-xs sm:text-sm bg-surface-container py-1 px-2 rounded-full border border-outline-variant shrink-0"><Clock className="w-3 h-3 text-primary" /> {block.hora_inicio} - {block.hora_fin}</span>
                                <span className="flex items-center gap-1 text-xs sm:text-sm bg-surface-container py-1 px-2 rounded-full border border-outline-variant shrink-0"><MapPin className="w-3 h-3 text-secondary" /> {block.aula_oficial}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          ) : (
            <div className="bg-surface-container-high border border-outline-variant rounded-xl p-6 text-center text-on-surface-variant">
              No tienes permiso para ver su horario.
            </div>
          )}

          {/* Progreso */}
          {friendData.permiso.comparte_situacion_academica ? (
            <div className="bg-surface-container border border-outline-variant rounded-xl p-6">
              <h2 className="text-xl font-bold text-on-surface mb-4 border-b border-outline-variant pb-2">Situación Académica</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {friendData.progress.materias
                  .filter((m:any) => m.estado !== 'pendiente')
                  .map((m:any) => (
                  <div key={m.id} className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-start gap-3">
                    {m.estado === 'aprobada' && <CheckCircle2 className="w-5 h-5 text-[#4ade80] mt-0.5" />}
                    {m.estado === 'regular' && <Clock className="w-5 h-5 text-[#facc15] mt-0.5" />}
                    {m.estado === 'cursando' && <Clock className="w-5 h-5 text-[#3D8BFF] mt-0.5" />}
                    <div>
                      <h4 className="font-bold text-sm text-on-surface leading-tight mb-1">{m.nombre}</h4>
                      <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">{m.estado}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-surface-container-high border border-outline-variant rounded-xl p-6 text-center text-on-surface-variant">
              No tienes permiso para ver su situación académica.
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto min-h-screen flex flex-col p-10 pb-20 pt-10">
      <div className="mb-8 shrink-0">
        <h1 className="font-headline-md text-3xl font-bold text-on-surface mb-2">Compañeros</h1>
        <p className="font-body-md text-on-surface-variant">Explora los perfiles de los amigos que te han compartido su acceso.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-surface-container border border-outline-variant rounded-xl p-6 animate-pulse space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container-high shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-surface-container-highest rounded w-3/4" />
                  <div className="h-3 bg-surface-container-high rounded w-1/2" />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="h-5 w-14 bg-surface-container-highest rounded" />
                <div className="h-5 w-16 bg-surface-container-highest rounded" />
              </div>
            </div>
          ))
        ) : friends.length === 0 ? (
          <div className="col-span-full bg-surface-container border border-outline-variant rounded-xl p-8 text-center flex flex-col items-center">
            <Users className="w-12 h-12 text-outline mb-4" />
            <h3 className="text-lg font-bold text-on-surface mb-2">Aún no tienes compañeros</h3>
            <p className="text-on-surface-variant text-sm mb-6">Pídele a un amigo que te comparta su código QR desde la sección "Compartir".</p>
          </div>
        ) : (
          friends.map(friend => (
            <button 
              key={friend.amigo_id}
              onClick={() => setSelectedFriend(friend.amigo_id)}
              className="bg-surface-container border border-outline-variant rounded-xl p-6 text-left hover:-translate-y-1 hover:shadow-lg transition-all group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary-container text-primary flex items-center justify-center font-bold text-lg group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  {friend.nombre_visible.substring(0,2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-on-surface text-lg">{friend.nombre_visible}</h3>
                  <p className="text-xs text-on-surface-variant">Amigos desde {new Date(friend.fecha_otorgado).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {friend.comparte_horario && <span className="bg-surface-container-highest text-xs font-bold px-2 py-1 rounded text-on-surface">Horario</span>}
                {friend.comparte_situacion_academica && <span className="bg-surface-container-highest text-xs font-bold px-2 py-1 rounded text-on-surface">Progreso</span>}
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
