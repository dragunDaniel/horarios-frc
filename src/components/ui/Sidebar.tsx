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
    <aside className="w-[260px] h-screen bg-surface-container-lowest border-r border-[#333] hidden md:flex flex-col fixed left-0 top-0 py-stack-lg z-50">
      <div className="px-gutter mb-stack-lg">
        <div className="flex items-center gap-stack-sm mb-stack-sm">
          <div className="w-8 h-8 rounded bg-surface-variant flex items-center justify-center border border-[#333]">
            <Calendar className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h1 className="font-mono text-body-lg font-bold text-primary">Horarios FRC</h1>
            <p className="text-on-surface-variant text-[10px] mt-1">v2.4.0</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-gutter space-y-1 mt-4 overflow-y-auto pb-4">
        <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider mb-2 mt-4">Principal</div>
        
        <Link href="/dashboard" className="flex items-center gap-stack-sm py-2 px-3 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 ease-in-out rounded-DEFAULT">
          <Calendar className="w-5 h-5" />
          <span className="font-body-sm">Mi Horario</span>
        </Link>

        <Link href="/dashboard/academico" className="flex items-center gap-stack-sm py-2 px-3 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 ease-in-out rounded-DEFAULT">
          <TrendingUp className="w-5 h-5" />
          <span className="font-body-sm">Situación Académica</span>
        </Link>

        <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider mb-2 mt-6">Social</div>
        <Link href="/dashboard/companeros" className="flex items-center gap-stack-sm py-2 px-3 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 ease-in-out rounded-DEFAULT">
          <Users className="w-5 h-5" />
          <span className="font-body-sm">Compañeros</span>
        </Link>

        <Link href="/dashboard/compartir" className="flex items-center gap-stack-sm py-2 px-3 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 ease-in-out rounded-DEFAULT">
          <Share2 className="w-5 h-5" />
          <span className="font-body-sm">Compartir</span>
        </Link>

        <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider mb-2 mt-6">Carga de Datos</div>
        <Link href="/dashboard/configurar-horario" className="flex items-center gap-stack-sm py-2 px-3 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 ease-in-out rounded-DEFAULT">
          <Edit className="w-5 h-5" />
          <span className="font-body-sm">Armar Horario</span>
        </Link>
        <Link href="/dashboard/configurar-academico" className="flex items-center gap-stack-sm py-2 px-3 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 ease-in-out rounded-DEFAULT">
          <CheckSquare className="w-5 h-5" />
          <span className="font-body-sm">Actualizar Estado</span>
        </Link>
      </nav>

      <div className="px-gutter mt-auto pt-4 border-t border-[#333]">
        <Link href="/dashboard/perfil" className="flex items-center gap-stack-sm py-2 px-3 text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 ease-in-out rounded-DEFAULT">
          <Settings className="w-5 h-5" />
          <span className="font-body-sm">Configuración</span>
        </Link>
        <button className="w-full flex items-center gap-stack-sm py-2 px-3 text-error hover:bg-[#331111] transition-all duration-200 ease-in-out rounded-DEFAULT">
          <LogOut className="w-5 h-5" />
          <span className="font-body-sm">Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
}
