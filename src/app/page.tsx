import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import Logo from "@/components/ui/Logo";
import SubjectGraph from "@/components/features/SubjectGraph";
import { 
  Network, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  Sparkles, 
  Clock, 
  ArrowRight,
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Search,
  MousePointerClick
} from "lucide-react";

export const runtime = "edge";

export default async function Home() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_token");

  if (sessionToken?.value) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col font-sans relative overflow-x-hidden select-none">
      {/* Animated Canvas Background */}
      <AnimatedBackground />

      {/* Top Navbar */}
      <header className="h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-surface/80 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 flex items-center justify-between max-w-6xl w-full mx-auto">
        <Link href="/" className="flex items-center gap-3 group">
          <Logo size="md" showText={true} />
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/plan"
            className="flex items-center gap-1.5 text-xs font-mono font-bold text-primary hover:text-primary/80 transition-colors px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20"
          >
            <Network className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Ver Grafo Completo</span>
            <span className="sm:hidden">Grafo</span>
          </Link>
          <Link
            href="/admin/login"
            className="text-[11px] font-mono text-on-surface-variant hover:text-on-surface transition-colors px-2 py-1"
          >
            Admin
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col items-center text-center relative z-10 space-y-12">
        
        {/* Hero Section */}
        <section className="flex flex-col items-center max-w-4xl mx-auto">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 bg-surface-container border border-slate-200/80 dark:border-slate-800/80 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium text-on-surface-variant shadow-sm mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-primary font-bold">Plan de Estudio 2023</span>
            <span>•</span>
            <span>UTN Facultad Regional Córdoba</span>
          </div>

          {/* Hero Title */}
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-on-surface leading-tight max-w-3xl">
            Tu plan de estudio y tus horarios en la UTN FRC,{" "}
            <span className="text-primary bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              claros y organizados.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 text-sm sm:text-base text-on-surface-variant max-w-2xl leading-relaxed">
            Plataforma libre para estudiantes de Ingeniería en Sistemas de Información. Consulta correlativas interactivas con búsqueda por siglas, arma tu horario sin solapamientos y encuentra las aulas de cada día.
          </p>

          {/* Action CTAs Card */}
          <div className="mt-8 w-full max-w-md bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-5 sm:p-7 shadow-xl backdrop-blur-md">
            <div className="space-y-3">
              {/* Google Login Button */}
              <Link
                href="/api/auth/google"
                className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-white font-bold py-3.5 px-4 rounded-2xl shadow-lg shadow-blue-500/20 active:scale-95 transition-all text-sm group"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#FFF"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#FFF"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FFF"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#FFF"></path>
                </svg>
                <span>Continuar con Google</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Direct Full Graph Link */}
              <Link
                href="/plan"
                className="w-full flex items-center justify-center gap-2 bg-surface-container hover:bg-surface-container-high border border-slate-200/80 dark:border-slate-800/80 text-on-surface font-mono font-bold text-xs py-3 px-4 rounded-2xl active:scale-95 transition-all shadow-sm"
              >
                <Network className="w-4 h-4 text-primary" />
                <span>Abrir Árbol a Pantalla Completa</span>
              </Link>
            </div>

            {/* Privacy Note */}
            <div className="mt-4 pt-3.5 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-center gap-2 font-mono text-[10px] text-on-surface-variant">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Sin contraseñas de Autogestión · Privacidad 100% garantizada</span>
            </div>
          </div>
        </section>

        {/* Live Interactive Graph Showcase */}
        <section className="w-full flex flex-col items-center text-left">
          <div className="w-full mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
                <span className="font-mono text-[10px] uppercase font-bold text-cyan-600 dark:text-cyan-400">
                  Previsualización en Vivo
                </span>
              </div>
              <h2 className="text-lg sm:text-2xl font-bold text-on-surface">
                Árbol Dinámico de Correlativas — Plan 2023
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5">
                Haz clic en cualquier materia para ver dependencias o escribe directamente una sigla (<code className="text-primary bg-surface-container px-1 py-0.5 rounded font-mono">com</code>, <code className="text-primary bg-surface-container px-1 py-0.5 rounded font-mono">isc</code>, <code className="text-primary bg-surface-container px-1 py-0.5 rounded font-mono">aed</code>, <code className="text-primary bg-surface-container px-1 py-0.5 rounded font-mono">ssl</code>).
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-on-surface-variant bg-surface-container px-3 py-1.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80">
                <MousePointerClick className="w-3.5 h-3.5 text-primary" /> Interactivo
              </span>
            </div>
          </div>

          {/* Interactive Graph Box */}
          <div className="w-full h-[520px] sm:h-[580px] rounded-3xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden shadow-2xl bg-white/50 dark:bg-slate-950/70 backdrop-blur-md relative group">
            <SubjectGraph isPublic={true} />
          </div>
        </section>

        {/* Feature Highlights Grid */}
        <section className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          
          <div className="bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200 space-y-2.5">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-3">
              <Network className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-on-surface">Grafo con Búsqueda por Siglas</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Encuentra materias escribiendo su abreviatura (<code className="text-primary bg-surface-container px-1 py-0.5 rounded font-mono">com</code>, <code className="text-primary bg-surface-container px-1 py-0.5 rounded font-mono">isc</code>, <code className="text-primary bg-surface-container px-1 py-0.5 rounded font-mono">aed</code>, <code className="text-primary bg-surface-container px-1 py-0.5 rounded font-mono">ssl</code>, <code className="text-primary bg-surface-container px-1 py-0.5 rounded font-mono">so</code>) y visualiza correlativas al instante.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-emerald-500/40 hover:-translate-y-0.5 transition-all duration-200 space-y-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-3">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-on-surface">Armador Sin Superposiciones</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Inscríbete en comisiones con detección automática de choques horarios y conoce las aulas asignadas para cada día de la semana.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-purple-500/40 hover:-translate-y-0.5 transition-all duration-200 space-y-2.5">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500 mb-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-on-surface">Conexión con Compañeros</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Comparte tu cursada mediante código QR temporal con tus amigos de comisión para armar grupos de estudio fácilmente.
            </p>
          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-200/60 dark:border-slate-800/60 text-center font-mono text-[11px] text-on-surface-variant bg-surface/50">
        Horarios FRC · ISI Plan 2023 · UTN Facultad Regional Córdoba
      </footer>
    </div>
  );
}


