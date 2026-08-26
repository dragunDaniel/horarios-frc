import Link from "next/link";
import { 
  Calendar, 
  TrendingUp, 
  Share2, 
  Settings, 
  LogOut,
  Users,
  Edit,
  CheckSquare
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-[260px] h-screen bg-surface-container-low border-r border-surface-container-high hidden md:flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center">
          <Calendar className="w-4 h-4 text-primary" />
        </div>
        <h2 className="text-on-surface font-headline-sm text-lg font-bold">Horarios FRC</h2>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto pb-4">
        <div className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 mt-4 px-4">Principal</div>
        <Link href="/dashboard" className="flex items-center gap-3 text-on-surface-variant hover:text-on-surface px-4 py-3 hover:bg-surface-container-high transition-colors duration-200 active:scale-95 rounded-lg">
          <Calendar className="w-5 h-5" />
          <span className="font-semibold text-sm">Mi Horario</span>
        </Link>

        <Link href="/dashboard/academico" className="flex items-center gap-3 text-on-surface-variant hover:text-on-surface px-4 py-3 hover:bg-surface-container-high transition-colors duration-200 active:scale-95 rounded-lg">
          <TrendingUp className="w-5 h-5" />
          <span className="font-semibold text-sm">Situación Académica</span>
        </Link>

        <div className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 mt-6 px-4">Social</div>
        <Link href="/dashboard/companeros" className="flex items-center gap-3 text-on-surface-variant hover:text-on-surface px-4 py-3 hover:bg-surface-container-high transition-colors duration-200 active:scale-95 rounded-lg">
          <Users className="w-5 h-5" />
          <span className="font-semibold text-sm">Compañeros</span>
        </Link>

        <Link href="/dashboard/compartir" className="flex items-center gap-3 text-on-surface-variant hover:text-on-surface px-4 py-3 hover:bg-surface-container-high transition-colors duration-200 active:scale-95 rounded-lg">
          <Share2 className="w-5 h-5" />
          <span className="font-semibold text-sm">Compartir</span>
        </Link>

        <div className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 mt-6 px-4">Carga de Datos</div>
        <Link href="/dashboard/configurar-horario" className="flex items-center gap-3 text-on-surface-variant hover:text-on-surface px-4 py-3 hover:bg-surface-container-high transition-colors duration-200 active:scale-95 rounded-lg">
          <Edit className="w-5 h-5" />
          <span className="font-semibold text-sm">Armar Horario</span>
        </Link>
        <Link href="/dashboard/configurar-academico" className="flex items-center gap-3 text-on-surface-variant hover:text-on-surface px-4 py-3 hover:bg-surface-container-high transition-colors duration-200 active:scale-95 rounded-lg">
          <CheckSquare className="w-5 h-5" />
          <span className="font-semibold text-sm">Actualizar Estado</span>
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
