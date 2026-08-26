"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Menu, X, Calendar, TrendingUp, Users, Share2, Edit, CheckSquare, LogOut, Settings
} from "lucide-react";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-surface-container-low border-b border-surface-container-high sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center">
            <Calendar className="w-4 h-4 text-primary" />
          </div>
          <h2 className="text-on-surface font-headline-sm text-lg font-bold">Horarios FRC</h2>
        </div>
        <button onClick={() => setIsOpen(true)} className="p-2 bg-surface-container rounded-md border border-outline-variant">
          <Menu className="w-5 h-5 text-on-surface" />
        </button>
      </div>

      {/* Fullscreen Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-surface flex flex-col animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between p-4 border-b border-surface-container-high">
            <h2 className="text-on-surface font-headline-sm text-lg font-bold ml-2">Menú Principal</h2>
            <button onClick={() => setIsOpen(false)} className="p-2 bg-surface-container rounded-md border border-outline-variant">
              <X className="w-5 h-5 text-on-surface" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            <div className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 mt-2 px-2">Principal</div>
            <Link onClick={() => setIsOpen(false)} href="/dashboard" className="flex items-center gap-3 text-on-surface px-4 py-3 bg-surface-container hover:bg-surface-container-high rounded-lg">
              <Calendar className="w-5 h-5 text-primary" /> <span className="font-semibold">Mi Horario</span>
            </Link>
            <Link onClick={() => setIsOpen(false)} href="/dashboard/academico" className="flex items-center gap-3 text-on-surface px-4 py-3 bg-surface-container hover:bg-surface-container-high rounded-lg">
              <TrendingUp className="w-5 h-5 text-primary" /> <span className="font-semibold">Situación Académica</span>
            </Link>

            <div className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 mt-6 px-2">Social</div>
            <Link onClick={() => setIsOpen(false)} href="/dashboard/companeros" className="flex items-center gap-3 text-on-surface px-4 py-3 bg-surface-container hover:bg-surface-container-high rounded-lg">
              <Users className="w-5 h-5 text-primary" /> <span className="font-semibold">Compañeros</span>
            </Link>
            <Link onClick={() => setIsOpen(false)} href="/dashboard/compartir" className="flex items-center gap-3 text-on-surface px-4 py-3 bg-surface-container hover:bg-surface-container-high rounded-lg">
              <Share2 className="w-5 h-5 text-primary" /> <span className="font-semibold">Compartir</span>
            </Link>

            <div className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 mt-6 px-2">Carga de Datos</div>
            <Link onClick={() => setIsOpen(false)} href="/dashboard/configurar-horario" className="flex items-center gap-3 text-on-surface px-4 py-3 bg-surface-container hover:bg-surface-container-high rounded-lg">
              <Edit className="w-5 h-5 text-primary" /> <span className="font-semibold">Armar Horario</span>
            </Link>
            <Link onClick={() => setIsOpen(false)} href="/dashboard/configurar-academico" className="flex items-center gap-3 text-on-surface px-4 py-3 bg-surface-container hover:bg-surface-container-high rounded-lg">
              <CheckSquare className="w-5 h-5 text-primary" /> <span className="font-semibold">Actualizar Estado</span>
            </Link>
          </nav>

          <div className="p-4 border-t border-surface-container-high space-y-2">
            <Link onClick={() => setIsOpen(false)} href="/dashboard/perfil" className="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant bg-surface-container">
              <Settings className="w-5 h-5" /> Configuración
            </Link>
            <button onClick={() => setIsOpen(false)} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-error bg-error/10">
              <LogOut className="w-5 h-5" /> Cerrar Sesión
            </button>
          </div>
        </div>
      )}
    </>
  );
}
