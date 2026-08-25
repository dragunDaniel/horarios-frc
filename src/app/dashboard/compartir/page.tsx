import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import QRCodeGenerator from "@/components/features/QRCodeGenerator";

export const runtime = "edge";

export default async function CompartirPage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_token");

  if (!sessionToken) {
    redirect("/");
  }

  // En un caso real, el token para compartir no es el session_token,
  // sino un token público temporal (JWT o UUID firmado).
  const shareToken = "test_public_share_token_123";
  // Obtendríamos el hostname real o lo hardcodeamos para desarrollo
  const shareUrl = `http://localhost:3000/qr/${shareToken}`;

  return (
    <main className="p-10 max-w-7xl mx-auto font-body-md h-[calc(100vh-2rem)] flex flex-col">
      <div className="mb-8">
        <h2 className="font-headline-md text-3xl font-bold text-on-surface">Horarios FRC</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        {/* Left Column: QR Code */}
        <div className="col-span-1 lg:col-span-5 flex flex-col gap-6">
          <div className="bg-surface-container border border-outline-variant rounded-xl p-8 flex flex-col items-center text-center">
            <h3 className="font-headline-sm text-2xl font-bold text-on-surface mb-2">Tu Código de Acceso</h3>
            <p className="text-on-surface-variant mb-8">Escanea para compartir tu configuración de horarios y progreso.</p>
            
            <QRCodeGenerator url={shareUrl} />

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
              <label className="flex items-center justify-between cursor-pointer group p-4 border border-outline-variant/50 rounded-lg hover:border-primary/50 transition-colors">
                <div className="flex flex-col">
                  <span className="text-on-surface font-semibold">Compartir mi grilla de horarios</span>
                  <span className="text-sm text-on-surface-variant">Permite a tus compañeros de confianza ver tu horario.</span>
                </div>
                {/* Custom Toggle UI */}
                <div className="relative inline-block w-12 h-6 rounded-full bg-primary transition-colors">
                  <div className="absolute left-1 top-1 w-4 h-4 rounded-full bg-white transition-transform translate-x-6"></div>
                </div>
              </label>
              
              <label className="flex items-center justify-between cursor-pointer group p-4 border border-outline-variant/50 rounded-lg hover:border-primary/50 transition-colors">
                <div className="flex flex-col">
                  <span className="text-on-surface font-semibold">Compartir mi situación académica</span>
                  <span className="text-sm text-on-surface-variant">Incluye materias aprobadas, regulares y cursando.</span>
                </div>
                {/* Custom Toggle UI - Disabled */}
                <div className="relative inline-block w-12 h-6 rounded-full bg-surface-container-highest border border-outline-variant transition-colors">
                  <div className="absolute left-1 top-1 w-4 h-4 rounded-full bg-outline-variant transition-transform"></div>
                </div>
              </label>
            </div>
          </div>

          {/* Access List */}
          <div className="bg-surface-container border border-outline-variant rounded-xl flex-1 flex flex-col min-h-[300px]">
            <div className="p-6 border-b border-outline-variant flex justify-between items-center">
              <h3 className="font-headline-sm text-lg font-bold text-on-surface">Compañeros con acceso</h3>
              <span className="text-xs font-bold text-on-surface-variant bg-surface-container-highest px-3 py-1 rounded-full">3 ACTIVOS</span>
            </div>
            <div className="flex-1 overflow-y-auto">
              {/* Dummy List */}
              <div className="flex items-center justify-between p-4 border-b border-outline-variant/50 hover:bg-surface-container-highest/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center font-bold">
                    CM
                  </div>
                  <div>
                    <h4 className="text-on-surface font-semibold">Carlos Mendoza</h4>
                    <p className="text-sm text-on-surface-variant">Acceso Completo • Hace 2 días</p>
                  </div>
                </div>
                <button className="text-error font-bold text-sm px-4 py-2 rounded border border-error/30 hover:bg-error/10 transition-colors">
                  Revocar
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
