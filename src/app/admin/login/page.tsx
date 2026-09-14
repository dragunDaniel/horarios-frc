"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import Logo from "@/components/ui/Logo";
import { Lock, User, ShieldCheck, ArrowLeft, ArrowRight } from "lucide-react";

export const runtime = "edge";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      if (res.ok) {
        router.push("/admin/dashboard");
      } else {
        const data = await res.json() as { error?: string };
        setError(data.error || "Credenciales de administrador inválidas.");
        setLoading(false);
      }
    } catch (err) {
      setError("Error de red al conectar con el servidor.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col justify-between font-sans relative overflow-hidden select-none">
      {/* Animated Canvas Background */}
      <AnimatedBackground />

      {/* Top Header */}
      <header className="h-16 px-4 sm:px-8 flex items-center justify-between relative z-10 max-w-5xl w-full mx-auto">
        <Link 
          href="/" 
          className="flex items-center gap-2 text-xs font-mono font-bold text-on-surface-variant hover:text-on-surface transition-colors px-3 py-1.5 rounded-xl hover:bg-surface-container border border-outline-variant"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver al Inicio</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-mono text-[11px] text-on-surface-variant">Panel Seguro FRC</span>
        </div>
      </header>

      {/* Main Form Center Card */}
      <main className="flex-1 flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-md bg-surface-container-lowest border border-outline-variant rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md relative">
          
          {/* Header Icon & Title */}
          <div className="text-center mb-6">
            <div className="mb-3 flex justify-center">
              <Logo size="lg" />
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-on-surface tracking-tight">
              Acceso Administrativo
            </h1>
            <p className="text-xs text-on-surface-variant mt-1 font-mono">
              Horarios FRC · Gestión Institucional y Datos
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-mono flex items-center gap-2">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-mono font-bold text-on-surface uppercase tracking-wider">
                Usuario Administrador
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full bg-surface-container border border-outline-variant rounded-2xl pl-10 pr-4 py-3 text-xs sm:text-sm text-on-surface font-mono placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-mono font-bold text-on-surface uppercase tracking-wider">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-surface-container border border-outline-variant rounded-2xl pl-10 pr-4 py-3 text-xs sm:text-sm text-on-surface font-mono placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-primary hover:bg-primary/90 text-white font-bold text-xs sm:text-sm py-3.5 px-4 rounded-2xl shadow-lg shadow-blue-500/20 active:scale-95 transition flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin inline-block" />
                  <span>Verificando credenciales...</span>
                </>
              ) : (
                <>
                  <span>Ingresar al Panel de Control</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Privacy Note */}
          <div className="mt-6 pt-4 border-t border-outline-variant/60 flex items-center justify-center gap-2 text-[10px] font-mono text-on-surface-variant">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Sesión encriptada con Cookie HttpOnly y SHA-256</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-[11px] font-mono text-on-surface-variant">
        Horarios FRC · UTN Facultad Regional Córdoba · ISI Plan 2023
      </footer>
    </div>
  );
}
