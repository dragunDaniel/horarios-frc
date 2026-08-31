"use client";

import { LucideIcon, Loader2, Sparkles, GraduationCap, Calendar, Users } from "lucide-react";

interface SpinnerProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  color?: string;
}

export function Spinner({ size = "md", className = "", color = "text-primary" }: SpinnerProps) {
  const sizeClasses = {
    xs: "w-3.5 h-3.5 border-[1.5px]",
    sm: "w-4 h-4 border-2",
    md: "w-6 h-6 border-2",
    lg: "w-9 h-9 border-[3px]",
    xl: "w-12 h-12 border-4",
  };

  return (
    <div
      className={`inline-block animate-spin rounded-full border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite] ${sizeClasses[size]} ${color} ${className}`}
      role="status"
    >
      <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
        Cargando...
      </span>
    </div>
  );
}

export function ButtonSpinner({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-[bounce_1s_infinite_0ms]" />
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-[bounce_1s_infinite_200ms]" />
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-[bounce_1s_infinite_400ms]" />
    </span>
  );
}

interface PageLoadingProps {
  label?: string;
  icon?: LucideIcon;
  sublabel?: string;
  className?: string;
}

export function PageLoading({
  label = "Cargando información...",
  icon: Icon = Sparkles,
  sublabel = "Sincronizando con el servidor",
  className = "",
}: PageLoadingProps) {
  return (
    <div className={`flex flex-col items-center justify-center h-full min-h-[300px] p-8 text-center select-none ${className}`}>
      <div className="relative mb-5 flex items-center justify-center">
        {/* Pulsing Outer Ring */}
        <div className="absolute w-16 h-16 rounded-2xl bg-primary/10 animate-ping opacity-75" />
        
        {/* Inner Container */}
        <div className="relative w-14 h-14 rounded-2xl bg-surface-container border border-outline-variant shadow-lg flex items-center justify-center">
          <Icon className="w-7 h-7 text-primary animate-pulse" />
        </div>

        {/* Orbiting Spinner Ring */}
        <div className="absolute -inset-1 rounded-2xl border-2 border-primary/40 border-t-primary animate-spin" />
      </div>

      <h3 className="font-headline-sm font-bold text-primary text-base sm:text-lg mb-1 flex items-center gap-1.5 justify-center">
        <span>{label}</span>
      </h3>
      {sublabel && (
        <p className="font-mono text-xs text-on-surface-variant max-w-xs">{sublabel}</p>
      )}
    </div>
  );
}

/* Shimmering Schedule Grid Skeleton */
export function ScheduleGridSkeleton() {
  return (
    <div className="bg-surface-container-lowest lg:border border-outline-variant lg:rounded-xl overflow-hidden shadow-lg h-full w-full flex flex-col animate-pulse">
      {/* Header Skeleton */}
      <div className="grid grid-cols-7 border-b border-outline-variant bg-surface-container">
        {["Hora", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"].map((day, i) => (
          <div key={i} className="p-4 border-r border-outline-variant text-center">
            <div className="h-3.5 bg-surface-container-highest rounded-md w-16 mx-auto" />
          </div>
        ))}
      </div>

      {/* Grid Rows Skeleton */}
      <div className="flex-1 grid grid-cols-7 relative p-4 gap-4">
        {/* Time column placeholder */}
        <div className="space-y-12 border-r border-outline-variant/40 pr-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-3 bg-surface-container-high rounded w-10 mx-auto" />
          ))}
        </div>

        {/* Random placeholder cards */}
        {Array.from({ length: 6 }).map((_, col) => (
          <div key={col} className="space-y-6">
            {col % 2 === 0 ? (
              <div className="h-28 bg-surface-container rounded-xl border border-outline-variant/60 p-3 space-y-2">
                <div className="h-4 bg-surface-container-highest rounded w-3/4" />
                <div className="h-3 bg-surface-container-high rounded w-1/2" />
                <div className="h-4 bg-primary/10 rounded w-1/3 mt-4" />
              </div>
            ) : (
              <div className="h-36 bg-surface-container rounded-xl border border-outline-variant/60 p-3 space-y-2 mt-12">
                <div className="h-4 bg-surface-container-highest rounded w-4/5" />
                <div className="h-3 bg-surface-container-high rounded w-2/3" />
                <div className="h-4 bg-primary/10 rounded w-1/3 mt-6" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Shimmering Academic Plan Skeleton */
export function AcademicPlanSkeleton() {
  return (
    <div className="space-y-6 animate-pulse p-4 lg:p-6">
      {/* Top KPI Card Skeleton */}
      <div className="bg-surface-container border border-outline-variant rounded-2xl p-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="w-16 h-16 rounded-2xl bg-surface-container-high" />
            <div className="space-y-2 flex-1">
              <div className="h-3 bg-surface-container-highest rounded w-24" />
              <div className="h-5 bg-surface-container-highest rounded w-44" />
              <div className="h-3 bg-surface-container-high rounded w-32" />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-16 w-28 bg-surface-container-lowest rounded-xl p-3" />
            ))}
          </div>
        </div>
        <div className="h-3 bg-surface-container-lowest rounded-full mt-6 w-full" />
      </div>

      {/* Toolbar Skeleton */}
      <div className="flex items-center justify-between gap-4">
        <div className="h-10 bg-surface-container rounded-xl w-full max-w-sm" />
        <div className="h-10 bg-surface-container rounded-xl w-32" />
      </div>

      {/* Accordion Skeletons */}
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-surface-container rounded-xl" />
              <div className="space-y-1.5">
                <div className="h-4 bg-surface-container-highest rounded w-36" />
                <div className="h-3 bg-surface-container-high rounded w-24" />
              </div>
            </div>
            <div className="h-3 bg-surface-container rounded-full w-28" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* List Skeleton (for subjects picker or companions) */
export function ListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-2.5 p-2 animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-3.5 flex items-center justify-between">
          <div className="space-y-2 flex-1">
            <div className="h-4 bg-surface-container-highest rounded w-3/5" />
            <div className="h-3 bg-surface-container-high rounded w-1/3" />
          </div>
          <div className="w-6 h-6 rounded-full bg-surface-container-high" />
        </div>
      ))}
    </div>
  );
}
