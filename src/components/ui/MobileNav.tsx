"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home,
  Calendar, 
  TrendingUp, 
  Share2, 
  Edit,
  Plus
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
      
      if (currentScrollY > lastScrollY + 12 && currentScrollY > 70) {
        setHidden(true);
      } else if (currentScrollY < lastScrollY - 12) {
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
    { href: "/dashboard/configurar-horario", icon: Plus, label: "Armar", special: true },
    { href: "/dashboard/academico", icon: TrendingUp, label: "Plan" },
    { href: "/dashboard/compartir", icon: Share2, label: "Social" },
  ];

  return (
    <div 
      className={`lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface-container-lowest/85 backdrop-blur-2xl border-t border-outline-variant z-40 pb-safe transition-transform duration-300 ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <nav className="flex justify-around items-center h-full px-2 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          if (item.special) {
            return (
              <Link 
                key={item.href}
                href={item.href}
                className="flex flex-col items-center justify-center -mt-6 group"
                title="Armar Horario"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-200 active:scale-95 border-4 border-background ${
                  isActive 
                    ? "bg-primary text-white shadow-blue-500/40 ring-2 ring-blue-500/50" 
                    : "bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-blue-500/25 group-hover:scale-105"
                }`}>
                  <Icon className="w-6 h-6 stroke-[2.5px]" />
                </div>
                <span className={`text-[10px] font-mono font-bold tracking-tight mt-0.5 ${
                  isActive ? "text-primary" : "text-on-surface-variant"
                }`}>
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`relative flex flex-col items-center justify-center w-14 h-full gap-1 transition-all duration-200 active:scale-95 ${
                isActive ? "text-primary font-bold" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5px]" : "stroke-2"}`} />
              <span className="text-[10px] font-mono tracking-tighter truncate max-w-full">
                {item.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1.5 w-1 h-1 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
