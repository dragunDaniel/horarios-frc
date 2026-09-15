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
  MousePointerClick,
  ChevronDown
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
      <header className="h-16 border-b border-black/[0.06] dark:border-white/[0.06] bg-surface/80 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 flex items-center justify-between max-w-6xl w-full mx-auto">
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
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center relative z-10">
        
        {/* Hero Section: Centered & Balanced Viewport */}
        <section className="flex flex-col items-center justify-center max-w-4xl mx-auto py-8 sm:py-14 lg:py-16 min-h-[calc(100svh-5rem)] flex-1">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 bg-surface-container/85 backdrop-blur-sm border border-black/[0.06] dark:border-white/[0.08] px-3.5 py-1.5 rounded-full text-xs font-mono font-medium text-on-surface-variant shadow-xs mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-primary font-bold">Plan de Estudio 2023</span>
            <span>•</span>
            <span>UTN Facultad Regional Córdoba</span>
          </div>

          {/* Hero Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-on-surface leading-[1.12] max-w-3xl">
            Tu plan de estudio y tus horarios en la UTN FRC,{" "}
            <span className="text-primary bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              claros y organizados.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-on-surface-variant max-w-2xl leading-relaxed">
            Plataforma libre para estudiantes de Ingeniería en Sistemas de Información. Consulta correlativas interactivas con búsqueda inteligente por siglas, arma tu horario sin choques y encuentra las aulas de cada día.
          </p>

          {/* Compact Inline CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md mx-auto">
            {/* Google Login Button */}
            <Link
              href="/api/auth/google"
              className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2.5 bg-primary hover:bg-primary/90 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-blue-500/25 active:scale-95 transition-all text-sm group"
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
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/90 dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 border border-black/[0.08] dark:border-white/[0.08] text-on-surface font-mono font-bold text-xs py-3.5 px-5 rounded-2xl active:scale-95 transition-all shadow-sm backdrop-blur-md"
            >
              <Network className="w-4 h-4 text-primary" />
              <span>Ver Grafo Libre</span>
            </Link>
          </div>

          {/* Privacy Note */}
          <div className="mt-4 flex items-center justify-center gap-2 font-mono text-[11px] text-on-surface-variant">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>Sin contraseñas de Autogestión · Privacidad 100% garantizada</span>
          </div>

          {/* Gentle Scroll Prompt */}
          <div className="mt-8 sm:mt-12 flex flex-col items-center gap-1 text-on-surface-variant/60 text-[11px] font-mono select-none">
            <span>Conoce todas las funciones</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-primary" />
          </div>
        </section>

        {/* Feature Highlights Section: Dedicated & Uncluttered */}
        <section className="w-full py-12 sm:py-16 border-t border-black/[0.06] dark:border-white/[0.06]">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12 space-y-2">
            <span className="font-mono text-[10px] sm:text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
              Funcionalidades Clave
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-on-surface tracking-tight">
              Diseñado para el día a día en la FRC
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Herramientas pensadas para que no pierdas tiempo con planillas complejas ni dudas sobre correlatividades.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            
            <div className="group bg-white/85 dark:bg-slate-900/85 border border-black/[0.06] dark:border-white/[0.08] rounded-3xl p-5 shadow-xs hover:shadow-xl hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/15 transition-all" />
              <div className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-3.5 group-hover:scale-105 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-xs">
                <Network className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-on-surface group-hover:text-primary transition-colors">
                Grafo con Búsqueda Rápida
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed mt-1.5">
                Encuentra materias al instante tipeando siglas (<code className="text-primary bg-primary/10 px-1 py-0.5 rounded font-mono font-semibold">com</code>, <code className="text-primary bg-primary/10 px-1 py-0.5 rounded font-mono font-semibold">isc</code>, <code className="text-primary bg-primary/10 px-1 py-0.5 rounded font-mono font-semibold">ssl</code>) y navega con flechas y Enter.
              </p>
            </div>

            <div className="group bg-white/85 dark:bg-slate-900/85 border border-black/[0.06] dark:border-white/[0.08] rounded-3xl p-5 shadow-xs hover:shadow-xl hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl group-hover:bg-emerald-500/15 transition-all" />
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-3.5 group-hover:scale-105 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 shadow-xs">
                <Calendar className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-on-surface group-hover:text-emerald-500 transition-colors">
                Grilla Semanal & Aulas
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed mt-1.5">
                Consulta tus clases por día o en grilla completa con la ubicación física y aula asignada para cada comisión.
              </p>
            </div>

            <div className="group bg-white/85 dark:bg-slate-900/85 border border-black/[0.06] dark:border-white/[0.08] rounded-3xl p-5 shadow-xs hover:shadow-xl hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl group-hover:bg-purple-500/15 transition-all" />
              <div className="w-11 h-11 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500 mb-3.5 group-hover:scale-105 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300 shadow-xs">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-on-surface group-hover:text-purple-500 transition-colors">
                Exportar & Compartir
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed mt-1.5">
                Exporta tu horario en formato PNG, JPG o PDF de alta definición y compártelo directo a WhatsApp o con amigos en un toque.
              </p>
            </div>

            <div className="group bg-white/85 dark:bg-slate-900/85 border border-black/[0.06] dark:border-white/[0.08] rounded-3xl p-5 shadow-xs hover:shadow-xl hover:border-cyan-500/50 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl group-hover:bg-cyan-500/15 transition-all" />
              <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500 mb-3.5 group-hover:scale-105 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300 shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-on-surface group-hover:text-cyan-500 transition-colors">
                Progreso Académico
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed mt-1.5">
                Monitorea materias aprobadas, regulares y créditos electivos del Plan 2023 con cálculo exacto de avance hacia el título.
              </p>
            </div>

          </div>
        </section>

        {/* Quick Preview Callout */}
        <section className="w-full pb-16">
          <div className="w-full bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-cyan-500/10 border border-primary/20 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6 backdrop-blur-md hover:border-primary/40 transition-all">
            <div className="text-left space-y-1.5">
              <div className="inline-flex items-center gap-2 text-primary font-mono text-xs font-bold uppercase tracking-wider">
                <Network className="w-4 h-4" /> Exploración Sin Registro
              </div>
              <h2 className="text-base sm:text-xl font-bold text-on-surface">
                ¿Querés ver las correlativas oficiales antes de ingresar?
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant max-w-xl">
                Accede al visualizador completo del Plan 2023 para consultar prerrequisitos y materias que habilita cada asignatura.
              </p>
            </div>

            <Link
              href="/plan"
              className="shrink-0 w-full sm:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold text-xs sm:text-sm py-3.5 px-6 rounded-2xl shadow-md shadow-blue-500/20 active:scale-95 transition-all group"
            >
              <span>Ver Árbol de Correlativas</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-black/[0.06] dark:border-white/[0.06] text-center font-mono text-[11px] text-on-surface-variant bg-surface/50">
        Horarios FRC · ISI Plan 2023 · UTN Facultad Regional Córdoba
      </footer>
    </div>
  );
}


