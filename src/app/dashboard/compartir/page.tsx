"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import QRCodeGenerator from "@/components/features/QRCodeGenerator";

function CompartirContent() {
  const searchParams = useSearchParams();
  const isSuccess = searchParams.get("success") === "true";
  
  const [shareSchedule, setShareSchedule] = useState(true);
  const [shareProgress, setShareProgress] = useState(false);
  const [qrToken, setQrToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [granted, setGranted] = useState<any[]>([]);

  const fetchGranted = () => {
    fetch("/api/shared/granted")
      .then(res => res.json())
      .then((data: any) => {
        if (Array.isArray(data)) setGranted(data);
      })
      .catch(console.error);
  };

  useEffect(() => {
    fetchGranted();
  }, []);

  const handleRevoke = async (permiso_id: number) => {
    if (!confirm("¿Estás seguro de que quieres revocar el acceso a este compañero?")) return;
    
    await fetch("/api/shared/revoke", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ permiso_id })
    });
    fetchGranted();
  };

  useEffect(() => {
    // Si ambas opciones están desactivadas, no generamos token (la BD exige al menos 1)
    if (!shareSchedule && !shareProgress) {
      setQrToken(null);
      return;
    }

    setLoading(true);
    fetch("/api/qr/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        comparte_horario: shareSchedule,
        comparte_situacion_academica: shareProgress
      })
    })
      .then(res => res.json())
      .then((data: any) => {
        if (data.token) {
          setQrToken(data.token);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [shareSchedule, shareProgress]);

  // En local, apuntamos a localhost:3000. En prod, window.location.origin
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
  const shareUrl = qrToken ? `${baseUrl}/qr/${qrToken}` : baseUrl;

  return (
    <main className="p-10 max-w-7xl mx-auto font-body-md min-h-screen flex flex-col pb-20 pt-10">
      <div className="mb-8">
        <h2 className="font-headline-md text-3xl font-bold text-on-surface">Horarios FRC</h2>
      </div>

      {isSuccess && (
        <div className="mb-6 p-4 bg-[#4ade80]/10 border border-[#4ade80] rounded-lg text-[#4ade80] font-bold">
          ¡Código QR canjeado exitosamente! Ahora tienes acceso al perfil de tu compañero.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        {/* Left Column: QR Code */}
        <div className="col-span-1 lg:col-span-5 flex flex-col gap-6">
          <div className="bg-surface-container border border-outline-variant rounded-xl p-8 flex flex-col items-center text-center">
            <h3 className="font-headline-sm text-2xl font-bold text-on-surface mb-2">Tu Código de Acceso</h3>
            <p className="text-on-surface-variant mb-8">Escanea para compartir tu configuración de horarios y progreso.</p>
            
            {loading ? (
              <div className="w-[250px] h-[250px] bg-surface-container-highest animate-pulse rounded-xl flex items-center justify-center text-on-surface-variant font-bold">
                Generando QR...
              </div>
            ) : qrToken ? (
              <QRCodeGenerator url={shareUrl} />
            ) : (
              <div className="w-[250px] h-[250px] bg-surface-container-highest rounded-xl flex items-center justify-center p-4 text-center border border-dashed border-outline-variant">
                <p className="text-on-surface-variant text-sm">Debes compartir al menos un elemento para generar tu código.</p>
              </div>
            )}

            <button className="w-full mt-6 bg-[#3D8BFF] hover:bg-[#3D8BFF]/90 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2">
              Escanear QR de un compañero
            </button>
          </div>
        </div>

        {/* Right Column: Settings & Access List */}
        <div className="col-span-1 lg:col-span-7 flex flex-col gap-6">
          {/* Privacy Toggles */}
          <div className="bg-surface-container border border-outline-variant rounded-xl p-6">
            <h3 className="font-headline-sm text-xl font-bold text-on-surface mb-6">Preferencias para compartir</h3>
            
            <div className="space-y-4">
              <label 
                className="flex items-center justify-between cursor-pointer group p-4 border border-outline-variant/50 rounded-lg hover:border-primary/50 transition-colors"
                onClick={() => setShareSchedule(!shareSchedule)}
              >
                <div className="flex flex-col">
                  <span className="text-on-surface font-semibold">Compartir mi grilla de horarios</span>
                  <span className="text-sm text-on-surface-variant">Permite a tus compañeros de confianza ver tu horario.</span>
                </div>
                <div className={`relative inline-block w-12 h-6 rounded-full transition-colors ${shareSchedule ? 'bg-primary' : 'bg-surface-container-highest border border-outline-variant'}`}>
                  <div className={`absolute left-1 top-1 w-4 h-4 rounded-full transition-transform ${shareSchedule ? 'bg-white translate-x-6' : 'bg-outline-variant'}`}></div>
                </div>
              </label>
              
              <label 
                className="flex items-center justify-between cursor-pointer group p-4 border border-outline-variant/50 rounded-lg hover:border-primary/50 transition-colors"
                onClick={() => setShareProgress(!shareProgress)}
              >
                <div className="flex flex-col">
                  <span className="text-on-surface font-semibold">Compartir mi situación académica</span>
                  <span className="text-sm text-on-surface-variant">Incluye materias aprobadas, regulares y cursando.</span>
                </div>
                <div className={`relative inline-block w-12 h-6 rounded-full transition-colors ${shareProgress ? 'bg-primary' : 'bg-surface-container-highest border border-outline-variant'}`}>
                  <div className={`absolute left-1 top-1 w-4 h-4 rounded-full transition-transform ${shareProgress ? 'bg-white translate-x-6' : 'bg-outline-variant'}`}></div>
                </div>
              </label>
            </div>
          </div>

          {/* Access List */}
          <div className="bg-surface-container border border-outline-variant rounded-xl flex-1 flex flex-col min-h-[300px]">
            <div className="p-6 border-b border-outline-variant flex justify-between items-center">
              <h3 className="font-headline-sm text-lg font-bold text-on-surface">Compañeros con acceso</h3>
              <span className="text-xs font-bold text-on-surface-variant bg-surface-container-highest px-3 py-1 rounded-full">{granted.length} ACTIVOS</span>
            </div>
            <div className="flex-1 overflow-y-auto">
              {granted.length === 0 ? (
                <div className="p-8 text-center text-on-surface-variant text-sm">
                  Aún no has compartido tu código con nadie.
                </div>
              ) : (
                granted.map((g: any) => (
                  <div key={g.id} className="flex items-center justify-between p-4 border-b border-outline-variant/50 hover:bg-surface-container-highest/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center font-bold">
                        {g.nombre_visible.substring(0,2).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="text-on-surface font-semibold">{g.nombre_visible}</h4>
                        <p className="text-xs text-on-surface-variant">
                          {[g.comparte_horario && 'Horario', g.comparte_situacion_academica && 'Progreso'].filter(Boolean).join(' y ')} • {new Date(g.fecha_otorgado).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleRevoke(g.id)}
                      className="text-error font-bold text-sm px-4 py-2 rounded border border-error/30 hover:bg-error/10 transition-colors"
                    >
                      Revocar
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

export default function CompartirPage() {
  return (
    <Suspense fallback={<div className="p-10 text-on-surface">Cargando preferencias...</div>}>
      <CompartirContent />
    </Suspense>
  );
}
