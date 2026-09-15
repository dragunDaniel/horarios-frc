"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home,
  Calendar, 
  TrendingUp, 
  Share2, 
  Settings,
  Network
} from "lucide-react";

export default function MobileNav() {
  const pathname = usePathname();

  const navItems = [
    { href: "/dashboard", icon: Home, label: "Inicio", match: (p: string) => p === "/dashboard" },
    { href: "/dashboard/horario", icon: Calendar, label: "Horario", match: (p: string) => p.startsWith("/dashboard/horario") || p.startsWith("/dashboard/configurar-horario") },
    { href: "/dashboard/academico", icon: Network, label: "Grafo & Plan", match: (p: string) => p.startsWith("/dashboard/academico") || p.startsWith("/dashboard/configurar-academico") },
    { href: "/dashboard/compartir", icon: Share2, label: "Social", match: (p: string) => p.startsWith("/dashboard/compartir") || p.startsWith("/dashboard/companeros") },
    { href: "/dashboard/perfil", icon: Settings, label: "Ajustes", match: (p: string) => p.startsWith("/dashboard/perfil") },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 landscape:h-11 bg-surface-container-lowest/95 backdrop-blur-2xl border-t border-outline-variant/80 z-40 pb-[env(safe-area-inset-bottom,0px)] shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <nav className="flex justify-around items-center h-full px-2 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = item.match(pathname);
          const Icon = item.icon;

          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`relative flex flex-col items-center justify-center flex-1 h-full py-1 landscape:py-0.5 transition-all duration-150 active:scale-90 ${
                isActive 
                  ? "text-primary font-bold" 
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <div className={`p-1 landscape:p-0.5 rounded-xl transition-colors ${isActive ? "bg-primary/10 text-primary" : ""}`}>
                <Icon className={`w-5 h-5 landscape:w-4 landscape:h-4 ${isActive ? "stroke-[2.5px]" : "stroke-[1.75px]"}`} />
              </div>
              <span className={`text-[10px] landscape:text-[9px] font-mono tracking-tight leading-none mt-0.5 ${isActive ? "font-bold text-primary" : "text-on-surface-variant"}`}>
                {item.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-primary shadow-xs" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
