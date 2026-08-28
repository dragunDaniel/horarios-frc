"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { 
  Calendar, 
  TrendingUp, 
  Share2, 
  Settings, 
  LogOut,
  Users,
  Edit,
  CheckSquare,
  AlertTriangle
} from "lucide-react";

export default function Sidebar() {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    // Redirect to home which handles logout or just clear cookie (NextJS handles this in middleware usually, or we can fetch a logout endpoint)
    document.cookie = "session_token=; path=/; max-age=0";
    router.push("/");
  };

  return (
    <aside className="w-[260px] h-screen bg-surface-container-lowest border-r border-outline-variant hidden lg:flex flex-col fixed left-0 top-0 py-6 z-50">
      <div className="px-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-surface-container flex items-center justify-center border border-outline-variant shrink-0">
            <Calendar className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h1 className="font-mono text-sm font-bold text-primary leading-tight">Horarios FRC</h1>
            <p className="text-on-surface-variant font-mono text-[10px] mt-0.5">v2.4.0</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-0.5 overflow-y-auto pb-4 hide-scrollbar">
        <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest mb-2 mt-4 px-2">Principal</div>
        
        <Link href="/dashboard" className="flex items-center gap-3 py-2.5 px-2 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 rounded">
          <Calendar className="w-4 h-4 shrink-0" />
          <span className="font-body-sm">Mi Horario</span>
        </Link>

        <Link href="/dashboard/academico" className="flex items-center gap-3 py-2.5 px-2 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 rounded">
          <TrendingUp className="w-4 h-4 shrink-0" />
          <span className="font-body-sm">Situación Académica</span>
        </Link>

        <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest mb-2 mt-6 px-2">Social</div>
        <Link href="/dashboard/companeros" className="flex items-center gap-3 py-2.5 px-2 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 rounded">
          <Users className="w-4 h-4 shrink-0" />
          <span className="font-body-sm">Compañeros</span>
        </Link>

        <Link href="/dashboard/compartir" className="flex items-center gap-3 py-2.5 px-2 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 rounded">
          <Share2 className="w-4 h-4 shrink-0" />
          <span className="font-body-sm">Compartir</span>
        </Link>

        <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest mb-2 mt-6 px-2">Carga de Datos</div>
        <Link href="/dashboard/configurar-horario" className="flex items-center gap-3 py-2.5 px-2 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 rounded">
          <Edit className="w-4 h-4 shrink-0" />
          <span className="font-body-sm">Armar Horario</span>
        </Link>
        <Link href="/dashboard/configurar-academico" className="flex items-center gap-3 py-2.5 px-2 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 rounded">
          <CheckSquare className="w-4 h-4 shrink-0" />
          <span className="font-body-sm">Actualizar Estado</span>
        </Link>
      </nav>

      <div className="px-4 mt-auto pt-4 border-t border-outline-variant">
        <Link href="/dashboard/perfil" className="flex items-center gap-3 py-2.5 px-2 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 rounded">
          <Settings className="w-4 h-4 shrink-0" />
          <span className="font-body-sm">Configuración</span>
        </Link>
        <button 
          onClick={() => setShowLogoutConfirm(true)}
          className="w-full flex items-center gap-3 py-2.5 px-2 text-error hover:bg-[#2a1111] transition-all duration-200 rounded"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span className="font-body-sm">Cerrar Sesión</span>
        </button>
      </div>

      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 max-w-sm w-full mx-4 shadow-2xl">
            <div className="flex items-center gap-3 text-error mb-4">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="font-headline-md font-bold">Cerrar Sesión</h3>
            </div>
            <p className="text-on-surface-variant font-body-sm mb-6">
              ¿Estás seguro que deseas cerrar tu sesión?
            </p>
            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-primary transition-colors font-body-sm font-semibold"
              >
                Cancelar
              </button>
              <button 
                onClick={handleLogout}
                className="px-4 py-2 rounded bg-error text-on-error hover:bg-error/90 transition-colors font-body-sm font-semibold"
              >
                Sí, salir
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
