import Link from "next/link";
import SubjectGraph from "@/components/features/SubjectGraph";
import HorizontalMap from "@/components/features/HorizontalMap";
import { ArrowLeft, BookOpen, Network, ShieldCheck, Sparkles } from "lucide-react";

export const runtime = "edge";

export default function PublicPlanPage() {
  return (
    <div className="min-h-screen bg-[#090D16] text-[#DFE2EF] flex flex-col font-sans selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Top Public Header */}
      <header className="h-16 border-b border-slate-800/80 bg-[#0F131C]/90 backdrop-blur sticky top-0 z-40 px-4 sm:px-8 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-mono font-bold text-slate-400 hover:text-white transition-colors px-2.5 py-1.5 rounded-lg hover:bg-slate-800/60 border border-slate-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Inicio</span>
          </Link>

          <div className="h-4 w-px bg-slate-800" />

          <div className="flex items-center gap-2">
            <span className="text-cyan-400 font-bold text-base">⚡</span>
            <div>
              <h1 className="text-sm sm:text-base font-bold text-white tracking-tight leading-none">
                Árbol de Correlativas — ISI Plan 2023
              </h1>
              <p className="text-[10px] font-mono text-slate-400 mt-0.5">
                UTN Facultad Regional Córdoba · Modo Exploración Libre
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:flex items-center gap-1.5 font-mono text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Plan Oficial 2023
          </span>

          <Link
            href="/api/auth/google"
            className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg border border-cyan-400/40 shadow-sm transition flex items-center gap-1.5"
          >
            <span>Iniciar Sesión</span>
            <span className="text-cyan-200">→</span>
          </Link>
        </div>
      </header>

      {/* Main Graph Workspace */}
      <main className="flex-1 w-full h-[calc(100vh-64px)] relative overflow-hidden bg-[#090D16]">
        <SubjectGraph isPublic={true} />
      </main>
    </div>
  );
}
