"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { 
  Home,
  Calendar, 
  TrendingUp, 
  Share2, 
  Settings, 
  LogOut,
  Users,
  Edit,
  AlertTriangle
} from "lucide-react";

export default function Sidebar() {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = "session_token=; path=/; max-age=0";
    router.push("/");
  };

  const navLinks = [
    { href: "/dashboard", icon: Home, label: "Inicio" },
    { href: "/dashboard/horario", icon: Calendar, label: "Mi Horario" },
    { href: "/dashboard/academico", icon: TrendingUp, label: "Plan & Grafo" },
    { href: "/dashboard/configurar-horario", icon: Edit, label: "Armar Horario" },
    { href: "/dashboard/companeros", icon: Users, label: "Compañeros" },
    { href: "/dashboard/compartir", icon: Share2, label: "Compartir QR" },
  ];

  return (
    <aside className="w-[260px] h-screen bg-surface-container-lowest border-r border-outline-variant hidden lg:flex flex-col fixed left-0 top-0 py-6 z-50 select-none">
      {/* Brand Header */}
      <div className="px-6 mb-6">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-primary text-background flex items-center justify-center shadow-md shadow-primary/20 group-hover:scale-105 transition-transform shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-mono text-sm font-bold text-primary leading-tight">Horarios FRC</h1>
            <p className="text-on-surface-variant font-mono text-[10px] mt-0.5">Plan 2023 • UTN</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto pb-4 hide-scrollbar">
        <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest mb-2 mt-2 px-2.5 font-bold">
          Menú Principal
        </div>
        
        {navLinks.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link 
              key={item.href}
              href={item.href} 
              className={`flex items-center gap-3 py-2.5 px-3 rounded-xl transition-all duration-200 font-body-sm font-medium ${
                isActive 
                  ? "bg-primary text-background shadow-sm font-bold" 
                  : "text-on-surface-variant hover:bg-surface-container hover:text-primary"
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-background" : ""}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer / Account */}
      <div className="px-4 mt-auto pt-4 border-t border-outline-variant space-y-1">
        <Link 
          href="/dashboard/perfil" 
          className={`flex items-center gap-3 py-2.5 px-3 rounded-xl transition-all duration-200 font-body-sm font-medium ${
            pathname === "/dashboard/perfil"
              ? "bg-primary text-background shadow-sm font-bold"
              : "text-on-surface-variant hover:bg-surface-container hover:text-primary"
          }`}
        >
          <Settings className="w-4 h-4 shrink-0" />
          <span>Configuración</span>
        </Link>
        <button 
          onClick={() => setShowLogoutConfirm(true)}
          className="w-full flex items-center gap-3 py-2.5 px-3 text-red-500 hover:bg-red-500/10 transition-all duration-200 rounded-xl font-body-sm font-medium"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Cerrar Sesión</span>
        </button>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3 text-red-500 mb-3">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="font-headline-md font-bold text-lg text-on-surface">Cerrar Sesión</h3>
            </div>
            <p className="text-on-surface-variant font-body-sm text-sm mb-6">
              ¿Estás seguro de que deseas salir? Podrás volver a ingresar en cualquier momento.
            </p>
            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2 rounded-xl bg-surface-container border border-outline-variant text-on-surface-variant hover:text-primary transition-colors font-body-sm font-semibold text-xs"
              >
                Cancelar
              </button>
              <button 
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 transition-colors font-body-sm font-semibold text-xs shadow-md"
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
