"use client";

import { useEffect, useState, useMemo, useRef } from 'react';
import { CheckCircle2, Clock, Lock, Circle, AlertTriangle } from 'lucide-react';

export default function HorizontalMap() {
  const [loading, setLoading] = useState(true);
  const [materias, setMaterias] = useState<any[]>([]);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/progress", { cache: "no-store" })
      .then(res => res.json())
      .then((data: any) => {
        if (data.materias) {
          setMaterias(data.materias);
        }
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  // Compute active focus years
  const focusYears = useMemo(() => {
    const years = new Set<number>();
    materias.forEach(m => {
      if (m.estado === 'cursando') {
        years.add(m.nivel);
      }
    });
    // If no subjects in progress, fallback to highest regular/aprobada + 1, or just 1
    if (years.size === 0) {
      let maxApprovedYear = 0;
      materias.forEach(m => {
        if (m.estado === 'aprobada' || m.estado === 'regular') {
          maxApprovedYear = Math.max(maxApprovedYear, m.nivel);
        }
      });
      years.add(Math.min(maxApprovedYear + 1, 5));
    }
    return Array.from(years);
  }, [materias]);

  const minFocusYear = Math.min(...focusYears);
  const maxFocusYear = Math.max(...focusYears);

  // Group by year
  const yearsArray = [1, 2, 3, 4, 5];
  const materiasByYear = yearsArray.map(year => {
    return {
      year,
      subjects: materias.filter(m => m.nivel === year).sort((a, b) => a.id - b.id)
    };
  });

  const getVisibilityClass = (year: number) => {
    if (year >= minFocusYear && year <= maxFocusYear) return "col-focus";
    if (year === minFocusYear - 1 || year === maxFocusYear + 1) return "col-context";
    return "col-periphery";
  };

  const getStatusUI = (status: string, isException = false) => {
    if (status === 'aprobada') return { icon: CheckCircle2, color: "text-green-600 dark:text-green-400", label: "Aprobada", border: "bg-green-500/10 border-green-500/20" };
    if (status === 'regular') return { icon: CheckCircle2, color: "text-yellow-600 dark:text-yellow-400", label: "Regular", border: "bg-yellow-500/10 border-yellow-500/20" };
    if (status === 'cursando') return { icon: Clock, color: "text-blue-600 dark:text-blue-400", label: "En curso", border: "bg-blue-500/10 border-blue-500/30" };
    // Pendiente
    if (isException) return { icon: AlertTriangle, color: "text-error", label: "Pendiente", border: "border-error/50 bg-error/10", isAlert: true };
    return { icon: Lock, color: "text-on-surface-variant/50", label: "Pendiente", border: "border-outline-variant/30 opacity-60" };
  };

  // Smooth scrolling state
  const targetScroll = useRef<number | null>(null);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const lerpScroll = () => {
      if (mapRef.current && targetScroll.current !== null) {
        const currentScroll = mapRef.current.scrollLeft;
        const diff = targetScroll.current - currentScroll;
        
        // Stop lerping if we are close enough
        if (Math.abs(diff) > 0.5) {
          mapRef.current.scrollLeft = currentScroll + diff * 0.1; // 0.1 lerp factor (smoothness)
          rafId.current = requestAnimationFrame(lerpScroll);
        } else {
          mapRef.current.scrollLeft = targetScroll.current;
          rafId.current = null;
        }
      } else {
        rafId.current = null;
      }
    };

    if (targetScroll.current !== null && !rafId.current) {
      rafId.current = requestAnimationFrame(lerpScroll);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mapRef.current) return;
    const { clientWidth, scrollWidth } = mapRef.current;
    if (scrollWidth <= clientWidth) return;

    const rect = mapRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    
    // We add a bit of padding (e.g. 10%) so you don't have to go to the VERY edge
    const padding = clientWidth * 0.15;
    let percentage = (x - padding) / (clientWidth - padding * 2);
    percentage = Math.max(0, Math.min(1, percentage));
    
    const maxScroll = scrollWidth - clientWidth;
    targetScroll.current = maxScroll * percentage;
    
    // Start animation loop if not running
    if (!rafId.current) {
      rafId.current = requestAnimationFrame(function loop() {
        if (!mapRef.current || targetScroll.current === null) return;
        const currentScroll = mapRef.current.scrollLeft;
        const diff = targetScroll.current - currentScroll;
        
        if (Math.abs(diff) > 0.5) {
          mapRef.current.scrollLeft = currentScroll + diff * 0.08; // smooth factor
          rafId.current = requestAnimationFrame(loop);
        } else {
          mapRef.current.scrollLeft = targetScroll.current;
          rafId.current = null;
        }
      });
    }
  };

  if (loading) {
    return <div className="flex-1 flex items-center justify-center font-mono text-[11px] text-on-surface-variant">Cargando mapa...</div>;
  }

  return (
    <div 
      ref={mapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { targetScroll.current = null; }} // Cancel auto-scroll on leave
      className="flex-1 overflow-x-auto hide-scrollbar map-container py-stack-md relative h-full select-none"
    >
      <div className="flex px-gutter gap-section-gap min-w-max h-full">
        {materiasByYear.map(({ year, subjects }) => {
          const visibilityClass = getVisibilityClass(year);
          return (
            <div key={year} className={`w-64 flex flex-col ${visibilityClass}`}>
              <div className="font-mono text-[10px] text-on-surface-variant mb-6 tracking-widest border-b border-outline-variant pb-2 uppercase">
                {year}.º AÑO
              </div>
              <div className="space-y-4">
                {subjects.map(subject => {
                  const isException = (visibilityClass === 'col-periphery' || visibilityClass === 'col-context') 
                                      && subject.estado === 'pendiente' 
                                      && year < minFocusYear;
                  
                  const ui = getStatusUI(subject.estado, isException);
                  const Icon = ui.icon;

                  return (
                    <div key={subject.id} className={`subject-block p-3 rounded flex items-start gap-3 ${ui.border}`}>
                      <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${ui.color}`} />
                      <div>
                        <div className={`font-body-sm leading-tight ${ui.isAlert ? 'text-primary font-bold' : (subject.estado === 'cursando' ? 'text-primary font-bold' : 'text-on-surface-variant')}`}>
                          {subject.nombre}
                        </div>
                        {(subject.estado === 'cursando' || isException) && (
                          <div className={`font-mono text-[10px] mt-1.5 uppercase tracking-widest ${ui.isAlert ? 'text-primary' : 'text-primary'}`}>
                            {ui.label}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
