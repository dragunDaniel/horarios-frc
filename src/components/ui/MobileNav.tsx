"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Calendar, TrendingUp, Users, Settings, PlusCircle
} from "lucide-react";
import { useState, useEffect } from "react";

export default function MobileNav() {
  const pathname = usePathname();
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = 0;
    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement;
      // Filter out horizontal scrolling elements or non-scrolling targets
      if (!target || typeof target.scrollTop !== 'number') return;
      
      const currentScrollY = target.scrollTop || window.scrollY;
      
      // Allow some threshold before hiding to avoid jitter
      if (currentScrollY > lastScrollY + 5 && currentScrollY > 50) {
        setHidden(true);
      } else if (currentScrollY < lastScrollY - 5) {
        setHidden(false);
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { capture: true, passive: true });
    return () => window.removeEventListener("scroll", handleScroll, { capture: true });
  }, []);

  const navItems = [
    { href: "/dashboard", icon: Calendar, label: "Horario" },
    { href: "/dashboard/academico", icon: TrendingUp, label: "Progreso" },
    { href: "action:add", icon: PlusCircle, label: "Añadir", special: true },
    { href: "/dashboard/companeros", icon: Users, label: "Red" },
    { href: "/dashboard/perfil", icon: Settings, label: "Ajustes" },
  ];

  return (
    <>
      {/* Mobile Top Header */}
      <div className={`lg:hidden flex items-center justify-between px-gutter h-16 bg-background/80 backdrop-blur-md border-b border-[#333] sticky top-0 z-40 transition-transform duration-300 ${hidden ? '-translate-y-full' : 'translate-y-0'}`}>
        <div className="flex items-center gap-stack-sm">
          <div className="w-8 h-8 rounded bg-[#1a1a1a] border border-[#333] flex items-center justify-center">
            <Calendar className="w-4 h-4 text-primary" />
          </div>
          <h2 className="font-mono text-body-lg font-bold text-primary">Horarios FRC</h2>
        </div>
      </div>

      {/* Floating Add Menu (Glassmorphism Modal) */}
      {showAddMenu && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-end justify-center pb-24 px-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowAddMenu(false)}>
          <div className="w-full bg-[#111] border border-[#333] rounded-xl p-4 flex flex-col gap-2 animate-in slide-in-from-bottom-4" onClick={(e) => e.stopPropagation()}>
            <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider mb-2">Acciones</div>
            <Link onClick={() => setShowAddMenu(false)} href="/dashboard/configurar-horario" className="flex items-center gap-3 text-primary px-4 py-3 bg-[#1a1a1a] hover:bg-[#222] border border-[#333] rounded-lg">
              <Calendar className="w-5 h-5" /> <span className="font-body-sm">Armar Horario</span>
            </Link>
            <Link onClick={() => setShowAddMenu(false)} href="/dashboard/configurar-academico" className="flex items-center gap-3 text-primary px-4 py-3 bg-[#1a1a1a] hover:bg-[#222] border border-[#333] rounded-lg">
              <TrendingUp className="w-5 h-5" /> <span className="font-body-sm">Actualizar Estado Académico</span>
            </Link>
            <Link onClick={() => setShowAddMenu(false)} href="/dashboard/compartir" className="flex items-center gap-3 text-primary px-4 py-3 bg-[#1a1a1a] hover:bg-[#222] border border-[#333] rounded-lg">
              <PlusCircle className="w-5 h-5" /> <span className="font-body-sm">Compartir Código QR</span>
            </Link>
            <button onClick={() => setShowAddMenu(false)} className="mt-2 text-on-surface-variant font-body-sm py-2">Cancelar</button>
          </div>
        </div>
      )}

      {/* Bottom Navigation Bar */}
      <div className={`lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-background/90 backdrop-blur-lg border-t border-[#333] z-40 pb-safe transition-transform duration-300 ${hidden ? 'translate-y-full' : 'translate-y-0'}`}>
        <nav className="flex justify-around items-center h-full px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            
            if (item.special) {
              return (
                <button 
                  key="add-btn"
                  onClick={() => setShowAddMenu(!showAddMenu)}
                  className="flex flex-col items-center justify-center w-12 h-12 -mt-6 rounded-full bg-primary text-background shadow-lg shadow-primary/20 border-4 border-background"
                >
                  <Icon className="w-6 h-6" />
                </button>
              );
            }

            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'fill-primary/10' : ''}`} />
                <span className="text-[10px] font-mono tracking-tighter">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
