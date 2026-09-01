"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home,
  Calendar, 
  TrendingUp, 
  Share2, 
  Settings
} from "lucide-react";
import { useState, useEffect } from "react";

export default function MobileNav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = 0;
    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement;
      if (!target || typeof target.scrollTop !== "number") return;
      
      const currentScrollY = target.scrollTop || window.scrollY;
      
      if (currentScrollY > lastScrollY + 15 && currentScrollY > 80) {
        setHidden(true);
      } else if (currentScrollY < lastScrollY - 15) {
        setHidden(false);
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { capture: true, passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll, { capture: true });
    };
  }, []);

  const navItems = [
    { href: "/dashboard", icon: Home, label: "Inicio" },
    { href: "/dashboard/horario", icon: Calendar, label: "Horario" },
    { href: "/dashboard/academico", icon: TrendingUp, label: "Plan & Grafo" },
    { href: "/dashboard/compartir", icon: Share2, label: "Social" },
    { href: "/dashboard/perfil", icon: Settings, label: "Ajustes" },
  ];

  return (
    <div 
      className={`lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface-container-lowest/90 backdrop-blur-2xl border-t border-outline-variant z-40 pb-safe transition-transform duration-300 ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <nav className="flex justify-around items-center h-full px-3 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`relative flex flex-col items-center justify-center w-14 h-full gap-1 transition-all duration-200 active:scale-90 ${
                isActive ? "text-primary font-bold" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5px]" : "stroke-2"}`} />
              <span className="text-[10px] font-mono tracking-tighter truncate max-w-full">
                {item.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-primary shadow-sm shadow-blue-500/50" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
