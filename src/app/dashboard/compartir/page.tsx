"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import QRCodeGenerator from "@/components/features/QRCodeGenerator";
import { QrCode, Camera, X, Users } from "lucide-react";
import { Scanner } from "@yudiel/react-qr-scanner";
import { Spinner, PageLoading } from "@/components/ui/LoadingState";

export const runtime = "edge";

function CompartirContent() {
  const searchParams = useSearchParams();
  const isSuccess = searchParams.get("success") === "true";
  
  const [shareSchedule, setShareSchedule] = useState(true);
  const [shareProgress, setShareProgress] = useState(false);
  const [qrToken, setQrToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [granted, setGranted] = useState<any[]>([]);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showScannerModal, setShowScannerModal] = useState(false);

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
    <main className="p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto font-body-md h-[calc(100dvh-64px)] lg:h-screen flex flex-col relative overflow-hidden">
      <div className="mb-4 shrink-0">
        <h2 className="font-headline-md text-2xl lg:text-3xl font-bold text-on-surface">Compañeros</h2>
      </div>

      {isSuccess && (
        <div className="mb-4 shrink-0 p-3 bg-green-500/10 border border-green-500/50 rounded-lg text-green-500 font-bold text-sm">
          ¡Código QR canjeado exitosamente!
        </div>
      )}

      {/* Main Content Area - Split in Desktop, Stacked in Mobile but filling height */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-4 lg:gap-8">
        
        {/* Actions Card (Shows Modals) */}
        <div className="shrink-0 flex flex-row lg:flex-col gap-3 lg:w-[300px]">
          <button 
            onClick={() => setShowQRModal(true)}
            disabled={!qrToken || loading}
            className={`flex-1 lg:flex-none py-3 lg:py-6 rounded-xl font-bold transition-colors flex flex-col items-center justify-center gap-2 border ${qrToken && !loading ? 'bg-primary text-background hover:bg-tertiary-container' : 'bg-surface-container-highest text-on-surface-variant/50 border-outline-variant cursor-not-allowed'}`}
          >
            {loading ? (
              <Spinner size="lg" color="text-primary" />
            ) : (
              <QrCode className="w-6 h-6 lg:w-10 lg:h-10" />
            )}
            <span className="text-sm lg:text-base">{loading ? "Generando QR..." : "Mostrar mi QR"}</span>
          </button>
          
          <button 
            onClick={() => setShowScannerModal(true)}
            className="flex-1 lg:flex-none py-3 lg:py-6 bg-blue-600/10 hover:bg-blue-600/20 text-blue-500 border border-blue-600/30 font-bold rounded-xl transition-colors flex flex-col items-center justify-center gap-2"
          >
            <Camera className="w-6 h-6 lg:w-10 lg:h-10" />
            <span className="text-sm lg:text-base">Escanear QR</span>
          </button>
        </div>

        {/* Settings & Access List Container */}
        <div className="flex-1 min-h-0 flex flex-col gap-4">
          
          {/* Privacy Toggles */}
          <div className="shrink-0 bg-surface-container border border-outline-variant rounded-xl p-4 lg:p-6">
            <h3 className="font-headline-sm text-lg font-bold text-on-surface mb-4">Preferencias para compartir</h3>
            
            <div className="flex flex-col lg:flex-row gap-4">
              <label 
                className="flex-1 flex items-center justify-between cursor-pointer group p-3 border border-outline-variant/50 rounded-lg hover:border-primary/50 transition-colors"
                onClick={() => setShareSchedule(!shareSchedule)}
              >
                <div className="flex flex-col mr-2">
                  <span className="text-on-surface font-semibold text-sm">Mi grilla de horarios</span>
                </div>
                <div className={`shrink-0 relative inline-block w-10 h-5 rounded-full transition-colors ${shareSchedule ? 'bg-primary' : 'bg-surface-container-highest border border-outline-variant'}`}>
                  <div className={`absolute left-1 top-1 w-3 h-3 rounded-full transition-transform ${shareSchedule ? 'bg-white translate-x-5' : 'bg-outline-variant'}`}></div>
                </div>
              </label>
              
              <label 
                className="flex-1 flex items-center justify-between cursor-pointer group p-3 border border-outline-variant/50 rounded-lg hover:border-primary/50 transition-colors"
                onClick={() => setShareProgress(!shareProgress)}
              >
                <div className="flex flex-col mr-2">
                  <span className="text-on-surface font-semibold text-sm">Mi estado académico</span>
                </div>
                <div className={`shrink-0 relative inline-block w-10 h-5 rounded-full transition-colors ${shareProgress ? 'bg-primary' : 'bg-surface-container-highest border border-outline-variant'}`}>
                  <div className={`absolute left-1 top-1 w-3 h-3 rounded-full transition-transform ${shareProgress ? 'bg-white translate-x-5' : 'bg-outline-variant'}`}></div>
                </div>
              </label>
            </div>
            {!qrToken && !loading && (
               <p className="text-error text-xs mt-2 font-mono">Activa al menos una opción para generar tu QR.</p>
            )}
          </div>

          {/* Access List */}
          <div className="bg-surface-container border border-outline-variant rounded-xl flex-1 flex flex-col min-h-0">
            <div className="shrink-0 p-4 lg:p-6 border-b border-outline-variant flex justify-between items-center">
              <h3 className="font-headline-sm text-base lg:text-lg font-bold text-on-surface">Personas con acceso</h3>
              <span className="text-xs font-bold text-on-surface-variant bg-surface-container-highest px-3 py-1 rounded-full">{granted.length} ACTIVOS</span>
            </div>
            <div className="flex-1 overflow-y-auto pb-16 lg:pb-0">
              {granted.length === 0 ? (
                <div className="p-8 text-center text-on-surface-variant text-sm flex flex-col items-center gap-2">
                  <Users className="w-8 h-8 opacity-20" />
                  <span>Aún no has compartido tu código con nadie.</span>
                </div>
              ) : (
                granted.map((g: any) => (
                  <div key={g.id} className="flex items-center justify-between p-4 border-b border-outline-variant/50 hover:bg-surface-container-highest/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                        {g.nombre_visible.substring(0,2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-on-surface font-semibold truncate text-sm lg:text-base">{g.nombre_visible}</h4>
                        <p className="text-[10px] lg:text-xs text-on-surface-variant truncate">
                          {[g.comparte_horario && 'Horario', g.comparte_situacion_academica && 'Progreso'].filter(Boolean).join(' y ')} • {new Date(g.fecha_otorgado).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleRevoke(g.id)}
                      className="text-error font-bold text-xs lg:text-sm px-3 py-1.5 rounded border border-error/30 hover:bg-error/10 transition-colors shrink-0"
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

      {/* QR Modal */}
      {showQRModal && qrToken && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-surface-container border border-outline-variant rounded-2xl p-8 max-w-sm w-full flex flex-col items-center text-center shadow-2xl relative animate-in zoom-in-95 duration-300">
            <button onClick={() => setShowQRModal(false)} className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors">
              <X className="w-6 h-6" />
            </button>
            <h3 className="font-headline-sm text-2xl font-bold text-on-surface mb-2">Tu Código QR</h3>
            <p className="text-on-surface-variant mb-6 text-sm">Escanea este código desde otro dispositivo para compartir tu perfil.</p>
            <div className="bg-white p-4 rounded-xl">
              <QRCodeGenerator url={shareUrl} />
            </div>
            <button onClick={() => setShowQRModal(false)} className="mt-8 w-full py-3 bg-surface-container-highest hover:bg-surface-container-highest/80 text-primary font-bold rounded-xl transition-colors">
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* Scanner Modal */}
      {showScannerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full h-full max-w-lg mx-auto flex flex-col relative">
            <div className="p-4 flex justify-between items-center shrink-0 z-10 bg-gradient-to-b from-black/80 to-transparent">
              <h3 className="font-headline-sm text-lg font-bold text-white">Escanear Código QR</h3>
              <button onClick={() => setShowScannerModal(false)} className="text-white bg-black/50 p-2 rounded-full hover:bg-white/20 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-black">
              <Scanner 
                onScan={(result) => {
                  if (result && result.length > 0) {
                    const scannedUrl = result[0].rawValue;
                    // Simply redirect to the scanned URL
                    window.location.href = scannedUrl;
                  }
                }} 
                components={{
                  finder: true,
                }}
              />
            </div>
            <div className="p-8 text-center text-white/70 text-sm shrink-0 bg-gradient-to-t from-black/80 to-transparent absolute bottom-0 w-full">
              Apunta la cámara al código QR de tu compañero
            </div>
          </div>
        </div>
      )}

    </main>
  );
}

export default function CompartirPage() {
  return (
    <Suspense fallback={<PageLoading label="Cargando configuración de compartir..." />}>
      <CompartirContent />
    </Suspense>
  );
}
