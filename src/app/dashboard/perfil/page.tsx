"use client";

import { useState, useEffect } from "react";
import { User, Mail, Moon, Sun, Bell, Wind } from "lucide-react";
import { ButtonSpinner } from "@/components/ui/LoadingState";

export const runtime = "edge";

export default function PerfilPage() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  
  const [profile, setProfile] = useState<{
    nombre_visible: string;
    foto_url: string | null;
    legajo: string;
  } | null>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    nombre_visible: "",
    foto_url: ""
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Theme logic
    const theme = localStorage.getItem("theme") || "dark";
    if (theme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }

    // Animations logic
    const anims = localStorage.getItem("animationsEnabled");
    if (anims === "false") {
      setAnimationsEnabled(false);
      document.documentElement.style.setProperty("--animation-speed", "0s");
    } else {
      setAnimationsEnabled(true);
      document.documentElement.style.removeProperty("--animation-speed");
    }

    // Fetch profile
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch("/api/perfil");
      if (res.ok) {
        const data = (await res.json()) as { nombre_visible: string; foto_url: string | null; legajo: string; };
        setProfile(data);
        setEditForm({
          nombre_visible: data.nombre_visible || "",
          foto_url: data.foto_url || ""
        });
      }
    } catch (err) {
      console.error("Error fetching profile", err);
    }
  };

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const toggleAnimations = () => {
    const newAnims = !animationsEnabled;
    setAnimationsEnabled(newAnims);
    if (newAnims) {
      localStorage.setItem("animationsEnabled", "true");
      document.documentElement.style.removeProperty("--animation-speed");
    } else {
      localStorage.setItem("animationsEnabled", "false");
      document.documentElement.style.setProperty("--animation-speed", "0s");
    }
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/perfil", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm)
      });
      if (res.ok) {
        setProfile((prev) => prev ? { ...prev, ...editForm } : null);
        setIsEditing(false);
      } else {
        alert("Error al guardar el perfil");
      }
    } catch (err) {
      console.error(err);
      alert("Error al guardar el perfil");
    } finally {
      setIsSaving(false);
    }
  };

  const email = profile?.legajo ? `${profile.legajo}@sistemas.frc.utn.edu.ar` : "Cargando...";

  return (
    <div className="flex flex-col min-h-screen px-gutter pt-stack-md pb-stack-lg bg-background">
      <div className="mb-stack-lg border-b border-surface-container-high pb-stack-sm">
        <h1 className="font-headline-lg font-bold text-primary mb-1">Configuración</h1>
        <p className="font-body-sm text-on-surface-variant">Administra tus preferencias de cuenta y aplicación.</p>
      </div>

      <div className="max-w-3xl space-y-8">
        {/* Profile Card */}
        <div className="bg-surface-container-low border border-surface-container-high rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-sm">
          <div className="w-24 h-24 rounded-full bg-surface-container border border-surface-container-high flex items-center justify-center shrink-0 overflow-hidden">
            {profile?.foto_url ? (
              <img src={profile.foto_url} alt="Foto de perfil" className="w-full h-full object-cover" />
            ) : (
              <User className="w-10 h-10 text-on-surface-variant" />
            )}
          </div>
          <div className="text-center md:text-left flex-1">
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-on-surface-variant mb-1.5 uppercase tracking-widest">
                    Nombre Visible
                  </label>
                  <input 
                    type="text" 
                    className="w-full bg-surface-container border border-surface-container-high text-primary px-3 py-2 rounded font-body-sm focus:outline-none focus:border-primary transition-colors" 
                    value={editForm.nombre_visible}
                    onChange={e => setEditForm({...editForm, nombre_visible: e.target.value})}
                    placeholder="Daniel"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-on-surface-variant mb-1.5 uppercase tracking-widest">
                    URL de Foto de Perfil
                  </label>
                  <input 
                    type="text" 
                    className="w-full bg-surface-container border border-surface-container-high text-primary px-3 py-2 rounded font-body-sm focus:outline-none focus:border-primary transition-colors" 
                    value={editForm.foto_url}
                    onChange={e => setEditForm({...editForm, foto_url: e.target.value})}
                    placeholder="https://..."
                  />
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={handleSaveProfile}
                    disabled={isSaving}
                    className="px-4 py-2 bg-primary text-background rounded font-body-sm transition-colors disabled:opacity-50 font-bold flex items-center gap-2"
                  >
                    {isSaving ? (
                      <>
                        <ButtonSpinner />
                        <span>Guardando...</span>
                      </>
                    ) : (
                      "Guardar"
                    )}
                  </button>
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 bg-surface-container hover:bg-surface-container-high border border-surface-container-high rounded font-body-sm text-primary transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="font-headline-md font-bold text-primary mb-1">
                  {profile?.nombre_visible || "Estudiante UTN FRC"}
                </h2>
                <div className="flex items-center justify-center md:justify-start gap-2 text-on-surface-variant font-mono text-[11px]">
                  <Mail className="w-3 h-3" />
                  <span>{email}</span>
                </div>
              </>
            )}
          </div>
          {!isEditing && (
            <button 
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-surface-container hover:bg-surface-container-high border border-surface-container-high rounded font-body-sm text-primary transition-colors font-medium shadow-sm"
            >
              Editar Perfil
            </button>
          )}
        </div>

        {/* Settings List */}
        <div className="bg-surface-container-low border border-surface-container-high rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-surface-container-high bg-surface-container">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-on-surface-variant">
              Preferencias de Aplicación
            </h3>
          </div>
          
          <div className="divide-y divide-surface-container-high">
            {/* Theme Toggle */}
            <div className="p-4 sm:p-6 flex items-center justify-between gap-4 hover:bg-surface-container transition-colors">
              <div className="flex items-center gap-3.5 sm:gap-4 flex-1 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-surface-container border border-outline-variant/60 flex items-center justify-center shrink-0">
                  {isDarkMode ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-primary" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-body-sm font-bold text-primary">Modo Oscuro</h4>
                  <p className="font-mono text-[11px] text-on-surface-variant mt-0.5 truncate sm:whitespace-normal">
                    Cambia la apariencia visual de la aplicación.
                  </p>
                </div>
              </div>
              <button 
                type="button"
                onClick={toggleTheme}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none ${isDarkMode ? 'bg-primary' : 'bg-surface-variant border border-outline-variant'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full transition-transform ${isDarkMode ? 'translate-x-6 bg-background' : 'translate-x-1 bg-primary'}`} />
              </button>
            </div>

            {/* Animations Toggle */}
            <div className="p-4 sm:p-6 flex items-center justify-between gap-4 hover:bg-surface-container transition-colors">
              <div className="flex items-center gap-3.5 sm:gap-4 flex-1 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-surface-container border border-outline-variant/60 flex items-center justify-center shrink-0">
                  <Wind className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-body-sm font-bold text-primary">Animaciones UI</h4>
                  <p className="font-mono text-[11px] text-on-surface-variant mt-0.5 truncate sm:whitespace-normal">
                    Activa transiciones fluidas y efectos de movimiento.
                  </p>
                </div>
              </div>
              <button 
                type="button"
                onClick={toggleAnimations}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none ${animationsEnabled ? 'bg-primary' : 'bg-surface-variant border border-outline-variant'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full transition-transform ${animationsEnabled ? 'translate-x-6 bg-background' : 'translate-x-1 bg-primary'}`} />
              </button>
            </div>

            {/* Notifications */}
            <div className="p-4 sm:p-6 flex items-center justify-between gap-4 hover:bg-surface-container transition-colors opacity-60 cursor-not-allowed">
              <div className="flex items-center gap-3.5 sm:gap-4 flex-1 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-surface-container border border-outline-variant/60 flex items-center justify-center shrink-0">
                  <Bell className="w-5 h-5 text-on-surface-variant" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-body-sm font-bold text-primary">Notificaciones Push</h4>
                  <p className="font-mono text-[11px] text-on-surface-variant mt-0.5 truncate sm:whitespace-normal">
                    Alertas sobre mesas de exámenes y correlativas.
                  </p>
                </div>
              </div>
              <button 
                type="button"
                disabled
                className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-primary opacity-40 cursor-not-allowed"
              >
                <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-background" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
