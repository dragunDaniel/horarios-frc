import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Logo from "@/components/ui/Logo";
import { 
  Network, 
  Calendar, 
  ShieldCheck, 
  ArrowRight,
  GraduationCap,
  ChevronDown,
  Share2,
  Clock,
  Eye,
  Target,
  Zap,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { 
  ScheduleGridPreview,
  GraphInteractivePreview,
  DayClassesPreview,
  ShareExportPreview,
  AcademicProgressPreview
} from "@/components/features/LandingPreviewCards";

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
            className="flex items-center gap-1.5 text-xs font-mono font-bold text-primary hover:text-primary/80 transition-colors px-3 py-1.5 rounded-xl bg-primary/10"
          >
            <Network className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Ver Grafo Completo</span>
            <span className="sm:hidden">Grafo</span>
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center relative z-10">
        
        {/* ═══════════════════════ HERO SECTION ═══════════════════════ */}
        <section className="flex flex-col items-center justify-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 lg:py-16 min-h-[calc(100svh-5rem)] flex-1 text-center">
          {/* Status Badge */}
          <ScrollReveal animation="fade-in" delay={100}>
            <div className="inline-flex items-center gap-2 bg-surface-container/85 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-mono font-medium text-on-surface-variant shadow-xs mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-primary font-bold">Plan de Estudio 2023</span>
              <span>•</span>
              <span>UTN Facultad Regional Córdoba</span>
            </div>
          </ScrollReveal>

          {/* Hero Title */}
          <ScrollReveal animation="fade-up" delay={200}>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-on-surface leading-[1.12] max-w-3xl">
              Tu plan de estudio y tus horarios en la UTN FRC,{" "}
              <span className="text-primary bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                claros y organizados.
              </span>
            </h1>
          </ScrollReveal>

          {/* Subtitle — Voseo cordobés, enfocado en valor */}
          <ScrollReveal animation="fade-up" delay={350}>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-on-surface-variant max-w-2xl leading-relaxed">
              Armá tus horarios, explorá las correlatividades del plan y seguí tu progreso académico en una sola plataforma. Diseñada por y para estudiantes de ISI en la FRC.
            </p>
          </ScrollReveal>

          {/* Compact Inline CTAs */}
          <ScrollReveal animation="fade-up" delay={500}>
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
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/90 dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 text-on-surface font-mono font-bold text-xs py-3.5 px-5 rounded-2xl active:scale-95 transition-all shadow-sm backdrop-blur-md"
              >
                <Network className="w-4 h-4 text-primary" />
                <span>Ver Grafo Libre</span>
              </Link>
            </div>
          </ScrollReveal>

          {/* Privacy Note */}
          <ScrollReveal animation="fade-in" delay={650}>
            <div className="mt-4 flex items-center justify-center gap-2 font-mono text-[11px] text-on-surface-variant">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>Sin contraseñas de Autogestión · Privacidad 100% garantizada</span>
            </div>
          </ScrollReveal>

          {/* Gentle Scroll Prompt */}
          <div className="mt-8 sm:mt-12 flex flex-col items-center gap-1 text-on-surface-variant/60 text-[11px] font-mono select-none">
            <span>Descubrí todo lo que podés hacer</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-primary" />
          </div>
        </section>


        {/* ═══════════════════════ VALUE SECTIONS ═══════════════════════ */}
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-24 sm:space-y-32">

          {/* ── Section 1: Armado de Horarios ── */}
          <section className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <ScrollReveal animation="fade-right" className="flex-1 order-2 lg:order-1">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-emerald-500 font-mono text-xs font-bold uppercase tracking-wider">
                  <Calendar className="w-4 h-4" />
                  Gestión de Horarios
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-on-surface tracking-tight leading-tight">
                  Armá tus horarios{" "}
                  <span className="text-emerald-500">en minutos</span>
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-lg">
                  Elegí tus comisiones, compará los turnos disponibles y armá tu grilla semanal sin choques de horario. Gestioná tu tiempo con eficacia y sencillez, sin planillas ni cálculos manuales.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full">
                    <Zap className="w-3 h-3" /> Selección de comisiones
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full">
                    <Clock className="w-3 h-3" /> Grilla semanal
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-left" delay={150} className="flex-1 order-1 lg:order-2 w-full">
              <ScheduleGridPreview />
            </ScrollReveal>
          </section>

          {/* ── Section 2: Árbol de Correlatividades ── */}
          <section className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <ScrollReveal animation="fade-right" delay={150} className="flex-1 order-1 w-full">
              <GraphInteractivePreview />
            </ScrollReveal>

            <ScrollReveal animation="fade-left" className="flex-1 order-2">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-primary font-mono text-xs font-bold uppercase tracking-wider">
                  <Network className="w-4 h-4" />
                  Árbol de Correlativas
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-on-surface tracking-tight leading-tight">
                  Visualizá el árbol de{" "}
                  <span className="text-primary">correlatividades</span>
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-lg">
                  Explorá un grafo interactivo que muestra las dependencias entre todas las materias de la carrera. Priorizá qué cursar de forma más inteligente y tomá mejores decisiones académicas.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full">
                    <Eye className="w-3 h-3" /> Grafo interactivo
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full">
                    <Target className="w-3 h-3" /> Búsqueda por siglas
                  </span>
                </div>
                <Link
                  href="/plan"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-primary hover:text-primary/80 transition-all group mt-2"
                >
                  <span>Explorar grafo sin registrarse</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>
          </section>

          {/* ── Section 3: Horarios del Día ── */}
          <section className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <ScrollReveal animation="fade-right" className="flex-1 order-2 lg:order-1">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-cyan-500 font-mono text-xs font-bold uppercase tracking-wider">
                  <Clock className="w-4 h-4" />
                  Tu día al instante
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-on-surface tracking-tight leading-tight">
                  Consultá tus clases{" "}
                  <span className="text-cyan-500">del día al instante</span>
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-lg">
                  Accedé a tus horarios del día de forma inmediata, con el aula y la ubicación de cada clase incluidas. Más fácil, más rápido. Sin buscar en PDFs ni planillas.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-3 py-1.5 rounded-full">
                    <Zap className="w-3 h-3" /> Acceso inmediato
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-3 py-1.5 rounded-full">
                    <Eye className="w-3 h-3" /> Aulas y ubicación
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-left" delay={150} className="flex-1 order-1 lg:order-2 w-full">
              <DayClassesPreview />
            </ScrollReveal>
          </section>

          {/* ── Section 4: Compartir y Exportar ── */}
          <section className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <ScrollReveal animation="fade-right" delay={150} className="flex-1 order-1 w-full">
              <ShareExportPreview />
            </ScrollReveal>

            <ScrollReveal animation="fade-left" className="flex-1 order-2">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-purple-500 font-mono text-xs font-bold uppercase tracking-wider">
                  <Share2 className="w-4 h-4" />
                  Compartir y Exportar
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-on-surface tracking-tight leading-tight">
                  Compartí tu horario y{" "}
                  <span className="text-purple-500">tu estado académico</span>
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-lg">
                  Generá un código QR para que tus compañeros vean tu situación académica o tus horarios directamente en la plataforma. Exportá tu grilla a PNG, JPG o PDF y compartila por WhatsApp o redes sociales. Encontrá tiempos en común y organizá mejor el cursado con tus compañeros.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-purple-600 dark:text-purple-400 bg-purple-500/10 px-3 py-1.5 rounded-full">
                    <Share2 className="w-3 h-3" /> Código QR
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-purple-600 dark:text-purple-400 bg-purple-500/10 px-3 py-1.5 rounded-full">
                    <Clock className="w-3 h-3" /> PNG · JPG · PDF
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </section>

          {/* ── Section 5: Progreso Académico ── */}
          <section className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <ScrollReveal animation="fade-right" className="flex-1 order-2 lg:order-1">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-amber-500 font-mono text-xs font-bold uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4" />
                  Progreso en la Carrera
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-on-surface tracking-tight leading-tight">
                  Seguí tu avance{" "}
                  <span className="text-amber-500">hacia el título</span>
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-lg">
                  Visualizá tu progreso en forma porcentual: materias obligatorias aprobadas, electivas completadas, créditos acumulados y cuánto te falta para recibirte. Todo claro, en un solo lugar.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-full">
                    <TrendingUp className="w-3 h-3" /> Porcentaje de avance
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-full">
                    <Sparkles className="w-3 h-3" /> Créditos y electivas
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-left" delay={150} className="flex-1 order-1 lg:order-2 w-full">
              <AcademicProgressPreview />
            </ScrollReveal>
          </section>

          {/* ── Final CTA ── */}
          <ScrollReveal animation="fade-up">
            <section className="text-center py-8 sm:py-12 space-y-5">
              <h2 className="text-xl sm:text-3xl font-black text-on-surface tracking-tight">
                ¿Listo para organizar tu carrera?
              </h2>
              <p className="text-sm text-on-surface-variant max-w-md mx-auto">
                Ingresá con tu cuenta de Google y empezá a gestionar tu plan de estudio. O explorá las correlativas del plan sin registrarte.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link
                  href="/api/auth/google"
                  className="flex items-center justify-center gap-2.5 bg-primary hover:bg-primary/90 text-white font-bold py-3.5 px-8 rounded-2xl shadow-lg shadow-blue-500/25 active:scale-95 transition-all text-sm group"
                >
                  <span>Empezar ahora</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/plan"
                  className="flex items-center justify-center gap-2 text-on-surface-variant hover:text-on-surface font-mono font-bold text-xs py-3.5 px-5 rounded-2xl active:scale-95 transition-all"
                >
                  <Network className="w-4 h-4 text-primary" />
                  <span>Ver Árbol de Correlativas</span>
                </Link>
              </div>
            </section>
          </ScrollReveal>

        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-black/[0.06] dark:border-white/[0.06] text-center font-mono text-[11px] text-on-surface-variant bg-surface/50">
        Horarios FRC · ISI Plan 2023 · UTN Facultad Regional Córdoba
      </footer>
    </div>
  );
}
