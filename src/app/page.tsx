import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { 
  Network, 
  Calendar, 
  QrCode, 
  ShieldCheck, 
  Sparkles, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  ArrowRight,
  GraduationCap,
  Layers,
  Code
} from "lucide-react";

export const runtime = "edge";

export default async function Home() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_token");

  if (sessionToken?.value) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#0A0E17] text-[#DFE2EF] flex flex-col font-sans selection:bg-cyan-500/20 selection:text-cyan-300 relative overflow-x-hidden">
      {/* Background Decorative Gradients & Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(2,132,199,0.15),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B0A_1px,transparent_1px),linear-gradient(to_bottom,#1E293B0A_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Top Navigation Bar */}
      <header className="h-16 border-b border-slate-800/80 bg-[#0F131C]/80 backdrop-blur sticky top-0 z-50 px-4 sm:px-8 flex items-center justify-between max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-black text-white shadow-lg shadow-cyan-500/20">
            ⚡
          </div>
          <div>
            <span className="text-base font-bold text-white tracking-tight">Horarios FRC</span>
            <span className="hidden sm:inline-block ml-2 font-mono text-[10px] text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2 py-0.5 rounded-full">
              ISI · Plan 2023
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-400">
          <a href="#caracteristicas" className="hover:text-white transition">Características</a>
          <Link href="/plan" className="hover:text-cyan-400 transition flex items-center gap-1.5">
            <span>Árbol de Correlativas</span>
            <span className="font-mono text-[9px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-1.5 py-0.2 rounded font-bold">Libre</span>
          </Link>
          <a href="#plan2023" className="hover:text-white transition">Plan de Estudio</a>
          <Link href="/admin/login" className="hover:text-slate-300 transition text-[11px] text-slate-500">Admin</Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/plan"
            className="hidden sm:flex items-center gap-1.5 text-xs font-mono font-bold text-slate-300 bg-slate-900/90 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 transition"
          >
            <Network className="w-3.5 h-3.5 text-cyan-400" />
            <span>Ver Grafo Libre</span>
          </Link>
          <Link
            href="/api/auth/google"
            className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold px-4 py-2 rounded-lg shadow-sm shadow-cyan-500/20 border border-cyan-400/30 transition flex items-center gap-2"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#FFF"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#FFF"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FFF"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#FFF"></path>
            </svg>
            <span>Ingresar</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 flex flex-col items-center text-center relative z-10">
        {/* Status Announcement Pill */}
        <div className="inline-flex items-center gap-2 bg-slate-900/90 border border-slate-700/80 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium text-slate-300 shadow-sm mb-6">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="text-cyan-300 font-bold">Plan de Estudio 2023</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400">UTN Facultad Regional Córdoba</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl leading-[1.1]">
          Tu vida académica en la UTN FRC,{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
            clara, visual y sin choques.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-sm sm:text-base lg:text-lg text-slate-400 max-w-2xl leading-relaxed">
          Arma tus horarios sin superposiciones, explora el grafo de correlativas interactivo por siglas, conoce las
          aulas exactas de cada día y comparte tu cursada con amigos mediante código QR instantáneo.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <Link
            href="/api/auth/google"
            className="w-full sm:w-auto bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-lg shadow-cyan-600/25 border border-cyan-400/40 transition flex items-center justify-center gap-3 group"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#FFF"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#FFF"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FFF"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#FFF"></path>
            </svg>
            <span>Ingresar con Google Institucional</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/plan"
            className="w-full sm:w-auto bg-slate-900/90 hover:bg-slate-800 text-cyan-300 font-mono font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl border border-cyan-500/30 hover:border-cyan-400 transition flex items-center justify-center gap-2 shadow-sm"
          >
            <Network className="w-4 h-4 text-cyan-400" />
            <span>⚡ Ver Árbol de Correlativas (Sin Registro)</span>
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-500">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 100% Gratuito y Open Source
          </span>
          <span className="text-slate-700">•</span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Aulas verificadas por día
          </span>
          <span className="text-slate-700">•</span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Sin almacenar contraseñas
          </span>
        </div>

        {/* High-Fidelity Dashboard Mockup Card */}
        <div className="mt-14 w-full max-w-5xl rounded-2xl border border-slate-800 bg-[#0F131C] p-2 sm:p-4 shadow-2xl shadow-cyan-950/20 relative">
          {/* Window Chrome */}
          <div className="h-8 bg-slate-900/90 rounded-xl px-4 flex items-center justify-between border border-slate-800/80 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="font-mono text-[11px] text-slate-400">horarios-frc.utn.edu.ar — Dashboard</span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
              ● API En Línea
            </span>
          </div>

          {/* Interactive Preview Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-left p-2">
            {/* Column 1: Today's Classes */}
            <div className="bg-[#141A24] p-4 rounded-xl border border-slate-800/80">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" /> Clases de Hoy (Lunes)
                </span>
                <span className="text-[10px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800 px-1.5 py-0.5 rounded">
                  2 Materias
                </span>
              </div>
              <div className="space-y-2.5">
                <div className="p-3 bg-[#181F2C] rounded-lg border border-cyan-500/30">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-white">Comunicación de Datos</span>
                    <span className="text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">
                      13:15 — 14:45
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Comisión 3K2 · Ing. Carlos Rossi</p>
                  <p className="text-[11px] text-cyan-400 font-medium mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Aula 402 — Edificio Central
                  </p>
                </div>

                <div className="p-3 bg-[#181F2C] rounded-lg border border-slate-800">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-white">Seguridad en Desarrollo</span>
                    <span className="text-[9px] font-mono bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">
                      20:40 — 23:05
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Comisión 5K1 · Ing. Laura Gómez</p>
                  <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Lab Sistemas 2
                  </p>
                </div>
              </div>
            </div>

            {/* Column 2: Correlative Trace Preview */}
            <div className="bg-[#141A24] p-4 rounded-xl border border-slate-800/80">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Network className="w-3.5 h-3.5 text-cyan-400" /> Trazabilidad de Correlativas
                </span>
                <span className="text-[10px] font-mono text-slate-400">Plan 2023</span>
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-[#181F2C] border border-emerald-500/30 flex items-center justify-between">
                  <span>Arquitectura de Computadores</span>
                  <span className="text-emerald-400 text-[10px] font-bold">Aprobada ✓</span>
                </div>
                <div className="flex justify-center text-cyan-400 text-xs">↓ habilita</div>
                <div className="p-2.5 rounded-lg bg-[#181F2C] border border-emerald-500/30 flex items-center justify-between">
                  <span>Sistemas Operativos (SO)</span>
                  <span className="text-emerald-400 text-[10px] font-bold">Aprobada ✓</span>
                </div>
                <div className="flex justify-center text-cyan-400 text-xs">↓ habilita</div>
                <div className="p-2.5 rounded-lg bg-[#181F2C] border border-cyan-500/50 shadow-sm flex items-center justify-between">
                  <span className="text-white font-bold">Comunicación de Datos (COM)</span>
                  <span className="text-cyan-300 text-[10px] font-bold">Cursando</span>
                </div>
              </div>
            </div>

            {/* Column 3: Quick Stats & QR */}
            <div className="bg-[#141A24] p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <QrCode className="w-3.5 h-3.5 text-cyan-400" /> Conexión QR & Social
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">Activo</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Comparte tu cursada con un clic escaneando el código QR para armar grupos de estudio con tus compañeros de comisión.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500">Detector de Choques:</span>
                <span className="text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                  ✓ 0 Superposiciones
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <section id="caracteristicas" className="mt-24 w-full text-left">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Diseñado con rigor para estudiantes de Sistemas
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Todas las herramientas necesarias para transitar tu carrera en la UTN sin sorpresas ni desorganización.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-[#101520] p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center text-lg mb-4">
                  🧠
                </div>
                <h3 className="text-base font-bold text-white">Árbol de Correlativas con Omni-Search</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Busca materias escribiendo directamente o usando siglas conocidas (ej. <code className="text-cyan-300 bg-slate-900 px-1 py-0.5 rounded">com</code> para Comunicación de Datos, <code className="text-cyan-300 bg-slate-900 px-1 py-0.5 rounded">isc</code> para Ingeniería de Software).
                </p>
              </div>
              <Link href="/plan" className="mt-4 text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                <span>Explorar Árbol sin registro</span>
                <span>→</span>
              </Link>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#101520] p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center text-lg mb-4">
                  📍
                </div>
                <h3 className="text-base font-bold text-white">Aulas Físicas Diferenciadas por Día</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  ¿Tienes clase los lunes en Aula 102 y los miércoles en Laboratorio 3? Horarios FRC mapea las aulas exactas de cada bloque y te permite personalizarlas.
                </p>
              </div>
              <div className="mt-4 text-xs font-mono text-slate-500 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Actualizado ciclo 2025
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#101520] p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center text-lg mb-4">
                  📲
                </div>
                <h3 className="text-base font-bold text-white">Conexión Social QR & Privacidad</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Genera códigos QR de un solo uso para sincronizar tus cursadas con amigos. Cero almacenamiento de contraseñas de Autogestión ni recopilación de datos invasivos.
                </p>
              </div>
              <div className="mt-4 text-xs font-mono text-slate-500 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Privacidad 100% Protegida
              </div>
            </div>
          </div>
        </section>

        {/* CTA Bottom Banner */}
        <section className="mt-20 w-full bg-gradient-to-r from-slate-900 via-[#10192A] to-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-800 text-center shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">¿Listo para armar tu cuatrimestre?</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl mx-auto">
            Ingresa con tu cuenta de Google institucional o personal para guardar tu horario o navega libremente el plan de estudios.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center items-center gap-3">
            <Link
              href="/api/auth/google"
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md border border-cyan-400/40 transition flex items-center gap-2"
            >
              <span>Continuar con Google</span>
              <span>→</span>
            </Link>
            <Link
              href="/plan"
              className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 font-mono text-xs px-5 py-3 rounded-xl border border-slate-700 transition"
            >
              Explorar Plan 2023 como Invitado
            </Link>
          </div>
        </section>
      </main>

      {/* Minimalist Academic Footer */}
      <footer className="border-t border-slate-800/80 bg-[#0A0E17] py-8 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2025 Horarios FRC · UTN Facultad Regional Córdoba · ISI Plan 2023</p>
          <div className="flex items-center gap-4">
            <Link href="/plan" className="hover:text-cyan-400 transition">Grafo de Correlativas</Link>
            <Link href="/admin/login" className="hover:text-slate-400 transition">Panel Administrador</Link>
            <a href="https://github.com/dragunCarrerasDanielAlejandro/Horarios-FRC" target="_blank" rel="noreferrer" className="hover:text-white transition">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
