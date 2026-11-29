import Link from "next/link";
import SubjectGraph from "@/components/features/SubjectGraph";
import Logo from "@/components/ui/Logo";
import { ArrowLeft } from "lucide-react";

export const runtime = "edge";

export default function PublicPlanPage() {
  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col font-sans select-none">
      {/* Top Public Header */}
      <header className="h-16 border-b border-black/[0.06] dark:border-white/[0.06] bg-surface-container-lowest/80 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-mono font-bold text-on-surface-variant hover:text-on-surface transition-all px-3 py-1.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.05] hover:bg-black/[0.08] dark:hover:bg-white/[0.1]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Inicio</span>
          </Link>

          <div className="h-4 w-px bg-black/[0.08] dark:bg-white/[0.08]" />

          <div>
            <h1 className="text-sm sm:text-base font-bold text-on-surface tracking-tight leading-none">
              Árbol de Correlativas — Plan 2023
            </h1>
            <p className="text-[10px] font-mono text-on-surface-variant mt-0.5">
              UTN Facultad Regional Córdoba · Modo Exploración Libre
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:flex items-center gap-1.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Plan Oficial 2023
          </span>

          <Link
            href="/api/auth/google"
            className="bg-accent hover:bg-accent/90 text-on-accent text-xs font-bold px-3.5 py-2 rounded-xl shadow-sm transition flex items-center gap-1.5"
          >
            <span>Iniciar Sesión</span>
            <span>→</span>
          </Link>
        </div>
      </header>

      {/* Main Graph Workspace */}
      <main className="flex-1 w-full h-[calc(100vh-64px)] relative overflow-hidden bg-background">
        <SubjectGraph isPublic={true} />
      </main>
    </div>
  );
}

