import Link from "next/link";
import { 
  Calendar, 
  LineChart, 
  Share2, 
  Settings, 
  LogOut 
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-[260px] h-screen bg-surface-container-low border-r border-surface-container-high flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center">
          <Calendar className="w-4 h-4 text-primary" />
        </div>
        <h2 className="text-on-surface font-headline-sm text-lg font-bold">Horarios FRC</h2>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary font-label-lg">
          <Calendar className="w-5 h-5" />
          Mi Horario
        </Link>
        <Link href="/dashboard/academico" className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors font-label-lg">
          <LineChart className="w-5 h-5" />
          Situación Académica
        </Link>
        <Link href="/dashboard/compartir" className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors font-label-lg">
          <Share2 className="w-5 h-5" />
          Compartir
        </Link>
      </nav>

      <div className="p-4 border-t border-surface-container-high space-y-2">
        <Link href="/dashboard/perfil" className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors font-label-lg">
          <Settings className="w-5 h-5" />
          Configuración
        </Link>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-error hover:bg-error/10 transition-colors font-label-lg">
          <LogOut className="w-5 h-5" />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
}
