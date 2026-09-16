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
  QrCode,
  FileImage,
  Clock,
  BarChart3,
  Eye,
  Target,
  Zap,
  TrendingUp,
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

            <ScrollReveal animation="fade-left" delay={150} className="flex-1 order-1 lg:order-2">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-500/10 via-emerald-600/5 to-cyan-500/10 dark:from-emerald-500/15 dark:via-emerald-600/10 dark:to-cyan-500/15 backdrop-blur-sm">
                <div className="absolute inset-0 flex flex-col p-5 sm:p-6 gap-2">
                  {/* Simulated schedule grid header */}
                  <div className="flex gap-2">
                    {["Lun", "Mar", "Mié", "Jue", "Vie"].map((day) => (
                      <div key={day} className="flex-1 text-center text-[10px] sm:text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 py-1.5 rounded-xl bg-emerald-500/10">{day}</div>
                    ))}
                  </div>
                  {/* Simulated time blocks */}
                  <div className="flex-1 grid grid-cols-5 gap-2 pt-1">
                    <div className="col-span-1 row-span-2 bg-emerald-500/20 dark:bg-emerald-500/25 rounded-xl flex items-center justify-center">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300 text-center leading-tight px-1">AED<br/>8:00</span>
                    </div>
                    <div className="col-start-2 col-span-1 bg-blue-500/20 dark:bg-blue-500/25 rounded-xl flex items-center justify-center">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-blue-700 dark:text-blue-300 text-center leading-tight px-1">AM I<br/>9:00</span>
                    </div>
                    <div className="col-start-3 col-span-1 row-span-2 bg-purple-500/20 dark:bg-purple-500/25 rounded-xl flex items-center justify-center">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-purple-700 dark:text-purple-300 text-center leading-tight px-1">ACO<br/>10:00</span>
                    </div>
                    <div className="col-start-4 col-span-1 bg-amber-500/20 dark:bg-amber-500/25 rounded-xl flex items-center justify-center">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-amber-700 dark:text-amber-300 text-center leading-tight px-1">IyS<br/>14:00</span>
                    </div>
                    <div className="col-start-5 col-span-1 row-span-2 bg-cyan-500/20 dark:bg-cyan-500/25 rounded-xl flex items-center justify-center">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-cyan-700 dark:text-cyan-300 text-center leading-tight px-1">FIS I<br/>16:00</span>
                    </div>
                    <div className="col-start-2 col-span-1 bg-emerald-500/15 dark:bg-emerald-500/20 rounded-xl flex items-center justify-center">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300 text-center leading-tight px-1">AGA<br/>11:00</span>
                    </div>
                    <div className="col-start-4 col-span-1 bg-rose-500/20 dark:bg-rose-500/25 rounded-xl flex items-center justify-center">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-rose-700 dark:text-rose-300 text-center leading-tight px-1">QUI<br/>16:00</span>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
            </ScrollReveal>
          </section>

          {/* ── Section 2: Árbol de Correlatividades ── */}
          <section className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <ScrollReveal animation="fade-right" delay={150} className="flex-1 order-1">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-blue-500/10 via-indigo-600/5 to-primary/10 dark:from-blue-500/15 dark:via-indigo-600/10 dark:to-primary/15 backdrop-blur-sm">
                <div className="absolute inset-0 p-5 sm:p-6 flex items-center justify-center">
                  {/* Simulated graph nodes */}
                  <div className="relative w-full h-full">
                    {/* Connecting lines (behind nodes) */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M100 80 L200 60" stroke="currentColor" strokeWidth="1.5" className="text-blue-500/30 dark:text-blue-400/30" strokeDasharray="4 3" />
                      <path d="M100 80 L200 130" stroke="currentColor" strokeWidth="1.5" className="text-blue-500/30 dark:text-blue-400/30" strokeDasharray="4 3" />
                      <path d="M100 160 L200 130" stroke="currentColor" strokeWidth="1.5" className="text-emerald-500/30 dark:text-emerald-400/30" strokeDasharray="4 3" />
                      <path d="M100 220 L200 200" stroke="currentColor" strokeWidth="1.5" className="text-blue-500/30 dark:text-blue-400/30" strokeDasharray="4 3" />
                      <path d="M200 60 L320 90" stroke="currentColor" strokeWidth="1.5" className="text-amber-500/30 dark:text-amber-400/30" strokeDasharray="4 3" />
                      <path d="M200 130 L320 150" stroke="currentColor" strokeWidth="1.5" className="text-blue-500/30 dark:text-blue-400/30" strokeDasharray="4 3" />
                      <path d="M200 200 L320 210" stroke="currentColor" strokeWidth="1.5" className="text-purple-500/30 dark:text-purple-400/30" strokeDasharray="4 3" />
                    </svg>
                    {/* Nodes - Column 1 */}
                    <div className="absolute left-[5%] top-[18%] bg-blue-500/20 dark:bg-blue-500/30 rounded-xl px-3 py-2 backdrop-blur-sm">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-blue-700 dark:text-blue-300">AM I</span>
                    </div>
                    <div className="absolute left-[5%] top-[45%] bg-emerald-500/20 dark:bg-emerald-500/30 rounded-xl px-3 py-2 backdrop-blur-sm">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300">AED</span>
                    </div>
                    <div className="absolute left-[5%] top-[68%] bg-blue-500/20 dark:bg-blue-500/30 rounded-xl px-3 py-2 backdrop-blur-sm">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-blue-700 dark:text-blue-300">FIS I</span>
                    </div>
                    {/* Nodes - Column 2 */}
                    <div className="absolute left-[38%] top-[12%] bg-blue-500/20 dark:bg-blue-500/30 rounded-xl px-3 py-2 backdrop-blur-sm">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-blue-700 dark:text-blue-300">AM II</span>
                    </div>
                    <div className="absolute left-[38%] top-[38%] bg-primary/25 dark:bg-primary/35 rounded-xl px-3 py-2 backdrop-blur-sm ring-2 ring-primary/40">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-primary">SSL</span>
                    </div>
                    <div className="absolute left-[38%] top-[62%] bg-blue-500/20 dark:bg-blue-500/30 rounded-xl px-3 py-2 backdrop-blur-sm">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-blue-700 dark:text-blue-300">FIS II</span>
                    </div>
                    {/* Nodes - Column 3 */}
                    <div className="absolute right-[8%] top-[22%] bg-amber-500/20 dark:bg-amber-500/30 rounded-xl px-3 py-2 backdrop-blur-sm">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-amber-700 dark:text-amber-300">EST</span>
                    </div>
                    <div className="absolute right-[8%] top-[42%] bg-blue-500/20 dark:bg-blue-500/30 rounded-xl px-3 py-2 backdrop-blur-sm">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-blue-700 dark:text-blue-300">DSI</span>
                    </div>
                    <div className="absolute right-[8%] top-[65%] bg-purple-500/20 dark:bg-purple-500/30 rounded-xl px-3 py-2 backdrop-blur-sm">
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-purple-700 dark:text-purple-300">COM</span>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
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

            <ScrollReveal animation="fade-left" delay={150} className="flex-1 order-1 lg:order-2">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-cyan-500/10 via-sky-600/5 to-blue-500/10 dark:from-cyan-500/15 dark:via-sky-600/10 dark:to-blue-500/15 backdrop-blur-sm">
                <div className="absolute inset-0 p-5 sm:p-6 flex flex-col gap-3">
                  <div className="text-center">
                    <span className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">Lunes 15 de Septiembre</span>
                  </div>
                  {/* Simulated day schedule cards */}
                  {[
                    { time: "08:00 – 10:00", subject: "Análisis Matemático I", room: "Aula 303 · Edificio Central", color: "blue" },
                    { time: "10:15 – 12:15", subject: "Algoritmos y Estructura de Datos", room: "Lab 102 · Edificio Nuevo", color: "emerald" },
                    { time: "14:00 – 16:00", subject: "Ingeniería y Sociedad", room: "Aula 201 · Edificio Central", color: "amber" },
                  ].map((item, i) => (
                    <div key={i} className={`flex items-start gap-3 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm rounded-2xl px-4 py-3 transition-all`}>
                      <div className={`w-1 h-full min-h-[40px] rounded-full shrink-0 ${item.color === 'blue' ? 'bg-blue-500' : item.color === 'emerald' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] text-on-surface-variant font-bold">{item.time}</span>
                        <p className="text-xs sm:text-sm font-bold text-on-surface leading-tight">{item.subject}</p>
                        <p className="text-[10px] font-mono text-on-surface-variant mt-0.5">{item.room}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
            </ScrollReveal>
          </section>

          {/* ── Section 4: Compartir y Exportar ── */}
          <section className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <ScrollReveal animation="fade-right" delay={150} className="flex-1 order-1">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-purple-500/10 via-fuchsia-600/5 to-violet-500/10 dark:from-purple-500/15 dark:via-fuchsia-600/10 dark:to-violet-500/15 backdrop-blur-sm">
                <div className="absolute inset-0 p-5 sm:p-6 flex flex-col items-center justify-center gap-4">
                  {/* QR mock */}
                  <div className="bg-white/90 dark:bg-slate-800/90 rounded-2xl p-4 shadow-xl backdrop-blur-sm">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 grid grid-cols-8 grid-rows-8 gap-[2px]">
                      {Array.from({ length: 64 }).map((_, i) => (
                        <div key={i} className={`rounded-[2px] ${Math.random() > 0.4 ? 'bg-purple-900 dark:bg-purple-200' : 'bg-transparent'}`} />
                      ))}
                    </div>
                  </div>
                  {/* Export buttons mock */}
                  <div className="flex gap-2">
                    {["PNG", "JPG", "PDF"].map((fmt) => (
                      <span key={fmt} className="text-[10px] font-mono font-bold text-purple-600 dark:text-purple-400 bg-purple-500/15 px-3 py-1.5 rounded-xl">{fmt}</span>
                    ))}
                  </div>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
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
                    <QrCode className="w-3 h-3" /> Código QR
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-purple-600 dark:text-purple-400 bg-purple-500/10 px-3 py-1.5 rounded-full">
                    <FileImage className="w-3 h-3" /> PNG · JPG · PDF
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
                    <BarChart3 className="w-3 h-3" /> Porcentaje de avance
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-full">
                    <TrendingUp className="w-3 h-3" /> Créditos y electivas
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-left" delay={150} className="flex-1 order-1 lg:order-2">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-amber-500/10 via-orange-600/5 to-yellow-500/10 dark:from-amber-500/15 dark:via-orange-600/10 dark:to-yellow-500/15 backdrop-blur-sm">
                <div className="absolute inset-0 p-5 sm:p-6 flex flex-col items-center justify-center gap-5">
                  {/* Circular progress mock */}
                  <div className="relative w-28 h-28 sm:w-36 sm:h-36">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" className="text-amber-500/15 dark:text-amber-500/20" />
                      <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="264" strokeDashoffset="132" strokeLinecap="round" className="text-amber-500" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl sm:text-3xl font-black text-amber-500">50%</span>
                      <span className="text-[9px] font-mono font-bold text-on-surface-variant">de la carrera</span>
                    </div>
                  </div>
                  {/* Stats row */}
                  <div className="flex gap-4 sm:gap-6">
                    {[
                      { label: "Obligatorias", value: "24/48" },
                      { label: "Electivas", value: "2/4" },
                      { label: "Créditos", value: "120" },
                    ].map((stat) => (
                      <div key={stat.label} className="text-center">
                        <span className="text-sm sm:text-base font-black text-on-surface">{stat.value}</span>
                        <p className="text-[9px] sm:text-[10px] font-mono text-on-surface-variant font-bold">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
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
