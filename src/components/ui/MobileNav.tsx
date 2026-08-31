"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home,
  Calendar, 
  TrendingUp, 
  Share2, 
  Edit
} from "lucide-react";
import { useState, useEffect } from "react";

export default function MobileNav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = 0;
    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement;
      if (!target || typeof target.scrollTop !== 'number') return;
      
      const currentScrollY = target.scrollTop || window.scrollY;
      
      // Allow some threshold before hiding to avoid jitter
      if (currentScrollY > lastScrollY + 10 && currentScrollY > 60) {
        setHidden(true);
      } else if (currentScrollY < lastScrollY - 10) {
        setHidden(false);
      }
      
      lastScrollY = currentScrollY;
    };

    // Also hide on touch for the schedule grid
    const handleTouch = (e: TouchEvent) => {
      if ((e.target as HTMLElement).closest('.schedule-grid')) {
        setHidden(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { capture: true, passive: true });
    window.addEventListener("touchstart", handleTouch, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll, { capture: true });
      window.removeEventListener("touchstart", handleTouch);
    };
  }, []);

  const navItems = [
    { href: "/dashboard", icon: Home, label: "Inicio" },
    { href: "/dashboard/horario", icon: Calendar, label: "Horario" },
    { href: "/dashboard/configurar-horario", icon: Edit, label: "Armar", special: true },
    { href: "/dashboard/academico", icon: TrendingUp, label: "Plan & Grafo" },
    { href: "/dashboard/compartir", icon: Share2, label: "Compartir" },
  ];

  return (
    <div 
      className={`lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-background/95 backdrop-blur-lg border-t border-outline-variant z-40 pb-safe transition-transform duration-300 ${
        hidden ? 'translate-y-full' : 'translate-y-0'
      }`}
    >
      <nav className="flex justify-around items-center h-full px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          if (item.special) {
            return (
              <Link 
                key={item.href}
                href={item.href}
                className="flex flex-col items-center justify-center -mt-5"
                title="Armar Horario"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 border-4 border-background ${
                  isActive ? "bg-tertiary text-on-tertiary" : "bg-primary text-background shadow-primary/25"
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-[10px] font-mono font-bold tracking-tight mt-0.5 ${isActive ? 'text-primary' : 'text-on-surface-variant'}`}>
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex flex-col items-center justify-center w-14 h-full gap-1 transition-colors ${
                isActive ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
              <span className="text-[10px] font-mono tracking-tighter truncate max-w-full">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
