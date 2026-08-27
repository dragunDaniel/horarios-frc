"use client";

import { useState, useEffect } from "react";
import { User, Mail, Moon, Sun, Bell, Shield, Smartphone } from "lucide-react";

export default function PerfilPage() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // Check if light mode is saved in localStorage
    const theme = localStorage.getItem("theme");
    if (theme === "light") {
      setIsDarkMode(false);
      document.documentElement.classList.add("light-mode");
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add("light-mode");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light-mode");
      localStorage.setItem("theme", "dark");
    }
  };

  return (
    <div className="flex flex-col min-h-screen px-gutter pt-stack-md pb-stack-lg bg-background">
      <div className="mb-stack-lg border-b border-[#333] pb-stack-sm">
        <h1 className="font-headline-lg font-bold text-primary mb-1">Configuración</h1>
        <p className="font-body-sm text-on-surface-variant">Administra tus preferencias de cuenta y aplicación.</p>
      </div>

      <div className="max-w-3xl space-y-8">
        {/* Profile Card */}
        <div className="bg-[#0a0a0a] border border-[#333] rounded-xl p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-[#111] border border-[#333] flex items-center justify-center shrink-0">
            <User className="w-10 h-10 text-on-surface-variant" />
          </div>
          <div className="text-center md:text-left flex-1">
            <h2 className="font-headline-md font-bold text-primary mb-1">Estudiante UTN FRC</h2>
            <div className="flex items-center justify-center md:justify-start gap-2 text-on-surface-variant font-mono text-[11px]">
              <Mail className="w-3 h-3" />
              <span>estudiante@frc.utn.edu.ar</span>
            </div>
          </div>
          <button className="px-4 py-2 bg-[#111] hover:bg-[#1a1a1a] border border-[#333] rounded font-body-sm text-primary transition-colors">
            Editar Perfil
          </button>
        </div>

        {/* Settings List */}
        <div className="bg-[#0a0a0a] border border-[#333] rounded-xl overflow-hidden">
          <div className="p-4 border-b border-[#333] bg-[#111]">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-on-surface-variant">Preferencias de Aplicación</h3>
          </div>
          
          <div className="divide-y divide-[#333]">
            {/* Theme Toggle */}
            <div className="p-4 sm:p-6 flex items-center justify-between hover:bg-[#111]/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  {isDarkMode ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-primary" />}
                </div>
                <div>
                  <h4 className="font-body-sm font-bold text-primary">Modo Oscuro</h4>
                  <p className="font-mono text-[11px] text-on-surface-variant mt-1">
                    Cambia la apariencia de la aplicación. (Modo claro en desarrollo).
                  </p>
                </div>
              </div>
              <button 
                onClick={toggleTheme}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isDarkMode ? 'bg-primary' : 'bg-[#333]'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-background transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>

            {/* Notifications */}
            <div className="p-4 sm:p-6 flex items-center justify-between hover:bg-[#111]/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  <Bell className="w-5 h-5 text-on-surface-variant" />
                </div>
                <div>
                  <h4 className="font-body-sm font-bold text-primary">Notificaciones Push</h4>
                  <p className="font-mono text-[11px] text-on-surface-variant mt-1">
                    Recibe alertas sobre mesas de exámenes y correlativas.
                  </p>
                </div>
              </div>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors">
                <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-background transition-transform" />
              </button>
            </div>

            {/* Privacy */}
            <div className="p-4 sm:p-6 flex items-center justify-between hover:bg-[#111]/50 transition-colors opacity-50 cursor-not-allowed">
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  <Shield className="w-5 h-5 text-on-surface-variant" />
                </div>
                <div>
                  <h4 className="font-body-sm font-bold text-primary">Privacidad del Perfil</h4>
                  <p className="font-mono text-[11px] text-on-surface-variant mt-1">
                    Quién puede ver tu situación académica (Próximamente).
                  </p>
                </div>
              </div>
              <div className="font-mono text-[10px] bg-[#222] px-2 py-1 rounded text-on-surface-variant">
                Privado
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
