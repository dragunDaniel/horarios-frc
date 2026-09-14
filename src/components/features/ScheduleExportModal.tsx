"use client";

import React, { useState, useRef } from "react";
import { 
  Download, 
  Share2, 
  FileText, 
  Image as ImageIcon, 
  Check, 
  Copy, 
  X, 
  Loader2, 
  Calendar,
  Sparkles,
  MapPin,
  User,
  Clock
} from "lucide-react";
import { toPng, toJpeg } from "html-to-image";
import jsPDF from "jspdf";
import { getSubjectColors } from "@/lib/colors";

interface HorarioBlock {
  dia_semana: number;
  hora_inicio: string;
  hora_fin: string;
  materia: string;
  docente: string;
  aula_oficial: string;
  tipo?: string;
}

interface ScheduleExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  blocks: HorarioBlock[];
  viewMode: "grid" | "day" | "week";
  selectedDay: number;
  gridElementRef?: React.RefObject<HTMLDivElement | null>;
}

const DIAS_LABEL: Record<number, string> = {
  2: "Lunes",
  3: "Martes",
  4: "Miércoles",
  5: "Jueves",
  6: "Viernes",
  7: "Sábado",
};

export default function ScheduleExportModal({
  isOpen,
  onClose,
  blocks,
  viewMode,
  selectedDay,
}: ScheduleExportModalProps) {
  const [format, setFormat] = useState<"png" | "jpg" | "pdf">("png");
  const [scope, setScope] = useState<"grid" | "day" | "list">("grid");
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const exportTemplateRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  // Compute time boundaries for the schedule template
  let startHour = 8;
  let endHour = 23;
  if (blocks.length > 0) {
    const hours = blocks.flatMap(b => [
      parseInt(b.hora_inicio.split(":")[0], 10),
      parseInt(b.hora_fin.split(":")[0], 10) + (parseInt(b.hora_fin.split(":")[1], 10) > 0 ? 1 : 0)
    ]).filter(h => !isNaN(h));
    
    if (hours.length > 0) {
      startHour = Math.max(7, Math.min(8, Math.min(...hours)));
      endHour = Math.min(24, Math.max(18, Math.max(...hours)));
    }
  }

  const totalHours = endHour - startHour;
  const HOUR_HEIGHT = 52; // px per hour in export template
  const TIME_COL_WIDTH = 70; // px
  const DAY_COL_WIDTH = 195; // px for each of the 6 days (70 + 6 * 195 = 1240px total)
  const TOTAL_GRID_WIDTH = TIME_COL_WIDTH + 6 * DAY_COL_WIDTH; // 1240px

  const getTopOffset = (timeStr: string) => {
    const [h, m] = timeStr.split(":").map(Number);
    const diff = (h - startHour) + (m / 60);
    return Math.max(0, diff * HOUR_HEIGHT);
  };

  const getBlockHeight = (startStr: string, endStr: string) => {
    const [h1, m1] = startStr.split(":").map(Number);
    const [h2, m2] = endStr.split(":").map(Number);
    const diff = (h2 - h1) + (m2 - m1) / 60;
    return Math.max(32, diff * HOUR_HEIGHT - 3);
  };

  const generatePlainTextSchedule = () => {
    let text = "📚 *Mi Horario de Cursada — UTN FRC (Plan 2023)*\n\n";

    const days = scope === "day" ? [selectedDay] : [2, 3, 4, 5, 6, 7];
    days.forEach((d) => {
      const dayBlocks = blocks
        .filter((b) => b.dia_semana === d)
        .sort((a, b) => a.hora_inicio.localeCompare(b.hora_inicio));

      if (dayBlocks.length > 0) {
        text += `🗓️ *${DIAS_LABEL[d] || "Día"}*:\n`;
        dayBlocks.forEach((b) => {
          text += `  • ${b.hora_inicio} - ${b.hora_fin} | *${b.materia}*\n    📍 Aula: ${b.aula_oficial || "TBD"} — 👤 ${b.docente || "A designar"}\n`;
        });
        text += "\n";
      }
    });

    text += "Generado desde Horarios FRC 🎓";
    return text;
  };

  const captureTemplateImage = async (imgFormat: "png" | "jpg"): Promise<string> => {
    if (!exportTemplateRef.current) {
      throw new Error("Plantilla de exportación no encontrada");
    }

    const element = exportTemplateRef.current;
    
    // Temporarily make element visible for rasterization
    element.style.opacity = "1";
    element.style.zIndex = "1";

    try {
      if (imgFormat === "png") {
        return await toPng(element, {
          quality: 0.98,
          pixelRatio: 2,
          backgroundColor: "#ffffff",
          cacheBust: true,
        });
      } else {
        return await toJpeg(element, {
          quality: 0.94,
          pixelRatio: 2,
          backgroundColor: "#ffffff",
          cacheBust: true,
        });
      }
    } finally {
      element.style.opacity = "0";
      element.style.zIndex = "-50";
    }
  };

  const handleDownload = async () => {
    setIsProcessing(true);
    setStatusMessage("Generando archivo en alta calidad...");

    try {
      const fileName = `Horario_UTN_FRC_${scope}_${new Date().toISOString().slice(0, 10)}`;

      if (format === "pdf") {
        const dataUrl = await captureTemplateImage("png");

        const doc = new jsPDF({
          orientation: "landscape",
          unit: "mm",
          format: "a4",
        });

        const imgProps = doc.getImageProperties(dataUrl);
        const pageWidth = 297;
        const pageHeight = 210;
        const margin = 8;
        const availableW = pageWidth - margin * 2;
        const availableH = pageHeight - margin * 2;

        const ratio = imgProps.width / imgProps.height;
        let printW = availableW;
        let printH = printW / ratio;

        if (printH > availableH) {
          printH = availableH;
          printW = printH * ratio;
        }

        const xPos = margin + (availableW - printW) / 2;
        const yPos = margin + (availableH - printH) / 2;

        doc.addImage(dataUrl, "PNG", xPos, yPos, printW, printH);
        doc.save(`${fileName}.pdf`);
      } else {
        const dataUrl = await captureTemplateImage(format);

        const link = document.createElement("a");
        link.download = `${fileName}.${format}`;
        link.href = dataUrl;
        link.click();
      }

      setStatusMessage("¡Descarga completada con éxito!");
      setTimeout(() => setStatusMessage(null), 3500);
    } catch (err: any) {
      console.error(err);
      setStatusMessage("Error al generar la exportación: " + (err.message || ""));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleShare = async () => {
    setIsProcessing(true);
    setStatusMessage("Preparando para compartir...");

    try {
      const scheduleText = generatePlainTextSchedule();

      if (typeof navigator !== "undefined" && navigator.share && navigator.canShare) {
        try {
          const dataUrl = await captureTemplateImage("png");
          const blob = await fetch(dataUrl).then((r) => r.blob());
          const file = new File([blob], `Horario_UTN_FRC.png`, { type: "image/png" });

          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: "Mi Horario UTN FRC",
              text: scheduleText,
              files: [file],
            });
            setStatusMessage("¡Compartido con éxito!");
            setTimeout(() => setStatusMessage(null), 3000);
            setIsProcessing(false);
            return;
          }
        } catch (shareFileErr) {
          console.warn("File share failed, falling back to text share:", shareFileErr);
        }
      }

      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: "Mi Horario UTN FRC",
          text: scheduleText,
        });
        setStatusMessage("¡Compartido con éxito!");
      } else {
        await navigator.clipboard.writeText(scheduleText);
        setCopied(true);
        setStatusMessage("Copiado al portapapeles. Abriendo WhatsApp...");
        
        const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(scheduleText)}`;
        window.open(waUrl, "_blank");
        setTimeout(() => setCopied(false), 4000);
      }
    } catch (err: any) {
      console.error(err);
      setStatusMessage("No se pudo completar la acción de compartir");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopyText = async () => {
    const scheduleText = generatePlainTextSchedule();
    await navigator.clipboard.writeText(scheduleText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const activeDays = [2, 3, 4, 5, 6, 7];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* ========================================================================= */}
      {/* STANDALONE OFF-SCREEN EXPORT TEMPLATE (1280px WIDE, IMMUNE TO SCROLLING) */}
      {/* ========================================================================= */}
      <div
        ref={exportTemplateRef}
        style={{
          position: "fixed",
          top: "0",
          left: "0",
          width: "1280px",
          opacity: 0,
          zIndex: -50,
          pointerEvents: "none",
        }}
        className="bg-white text-slate-900 p-6 font-sans antialiased"
      >
        {/* Institutional Header */}
        <div className="flex items-center justify-between border-b-2 border-blue-900 pb-4 mb-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-blue-900 flex items-center justify-center text-white font-black text-xl shadow-md">
              UTN
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-blue-950 uppercase leading-none">
                Universidad Tecnológica Nacional
              </h1>
              <h2 className="text-xs font-bold text-blue-800 uppercase tracking-wide mt-1">
                Facultad Regional Córdoba · Ingeniería en Sistemas de Información
              </h2>
              <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                Plan de Estudio 2023 · Ciclo Lectivo 2026
              </p>
            </div>
          </div>

          <div className="text-right flex flex-col items-end gap-1">
            <span className="bg-blue-50 text-blue-900 border border-blue-200 px-3 py-1 rounded-lg text-xs font-mono font-bold">
              {scope === "grid" ? "Grilla Semanal Completa" : scope === "day" ? `Horario: ${DIAS_LABEL[selectedDay]}` : "Lista Detallada de Cursada"}
            </span>
            <span className="text-[10px] font-mono text-slate-500">
              {blocks.length} materias inscriptas · Emitido el {new Date().toLocaleDateString("es-AR")}
            </span>
          </div>
        </div>

        {/* ================= SCOPE 1: 7-COLUMN FULL CALENDAR ================= */}
        {scope === "grid" && (
          <div className="border border-slate-300 rounded-xl overflow-hidden bg-white shadow-xs" style={{ width: `${TOTAL_GRID_WIDTH}px` }}>
            {/* Table Header Row */}
            <div className="flex bg-slate-100 border-b border-slate-300 font-mono text-xs font-bold text-slate-800 text-center">
              <div style={{ width: `${TIME_COL_WIDTH}px` }} className="p-2.5 border-r border-slate-300 text-slate-500 uppercase tracking-widest text-[10px] shrink-0">
                Hora
              </div>
              {activeDays.map((d) => (
                <div key={d} style={{ width: `${DAY_COL_WIDTH}px` }} className="p-2.5 border-r border-slate-300 last:border-r-0 uppercase tracking-wider shrink-0">
                  {DIAS_LABEL[d]}
                </div>
              ))}
            </div>

            {/* Timetable Body */}
            <div className="relative flex bg-white" style={{ height: `${totalHours * HOUR_HEIGHT}px`, width: `${TOTAL_GRID_WIDTH}px` }}>
              {/* Time axis column */}
              <div style={{ width: `${TIME_COL_WIDTH}px` }} className="border-r border-slate-300 bg-slate-50/80 relative select-none shrink-0">
                {Array.from({ length: totalHours + 1 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-full text-center -translate-y-1/2 font-mono text-[10px] font-bold text-slate-500"
                    style={{ top: `${i * HOUR_HEIGHT}px` }}
                  >
                    {String(startHour + i).padStart(2, "0")}:00
                  </div>
                ))}
              </div>

              {/* Day background columns with hour dividing lines */}
              {activeDays.map((d) => (
                <div key={d} style={{ width: `${DAY_COL_WIDTH}px` }} className="border-r border-slate-200 last:border-r-0 relative shrink-0">
                  {Array.from({ length: totalHours }).map((_, hIdx) => (
                    <div
                      key={hIdx}
                      className="w-full border-b border-slate-100"
                      style={{ height: `${HOUR_HEIGHT}px` }}
                    />
                  ))}
                </div>
              ))}

              {/* Schedule Block Cards */}
              {blocks.map((block, idx) => {
                const dayIndex = activeDays.indexOf(block.dia_semana);
                if (dayIndex === -1) return null;

                const top = getTopOffset(block.hora_inicio);
                const height = getBlockHeight(block.hora_inicio, block.hora_fin);
                const colors = getSubjectColors(block.materia);

                const left = TIME_COL_WIDTH + dayIndex * DAY_COL_WIDTH;

                return (
                  <div
                    key={idx}
                    className="absolute p-0.5"
                    style={{
                      left: `${left}px`,
                      width: `${DAY_COL_WIDTH}px`,
                      top: `${top}px`,
                      height: `${height}px`,
                    }}
                  >
                    <div
                      className="h-full w-full rounded-lg p-2 border flex flex-col justify-between shadow-xs bg-white"
                      style={{
                        backgroundColor: "#f8fafc",
                        borderLeftWidth: "4px",
                        borderLeftColor: "#2563eb",
                        borderTopColor: "#e2e8f0",
                        borderRightColor: "#e2e8f0",
                        borderBottomColor: "#e2e8f0",
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-950">
                            {block.hora_inicio} - {block.hora_fin}
                          </span>
                          <span className="font-mono text-[9px] font-bold text-amber-900 bg-amber-100 border border-amber-300/80 px-1.5 py-0.5 rounded">
                            {block.aula_oficial || "TBD"}
                          </span>
                        </div>
                        <h4 className="font-bold text-[11px] leading-tight text-slate-900 line-clamp-2">
                          {block.materia}
                        </h4>
                      </div>

                      <div className="font-mono text-[9px] text-slate-600 truncate mt-0.5 flex items-center gap-1 border-t border-slate-200/80 pt-0.5">
                        <User className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                        <span className="truncate">{block.docente || "A designar"}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= SCOPE 2: DETAILED DAY VIEW ================= */}
        {scope === "day" && (
          <div className="space-y-4 max-w-[1240px]">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex items-center justify-between">
              <h3 className="text-base font-black text-blue-950 uppercase tracking-wide">
                {DIAS_LABEL[selectedDay]}
              </h3>
              <span className="font-mono text-xs text-blue-900 font-bold">
                {blocks.filter(b => b.dia_semana === selectedDay).length} materias asignadas
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {blocks
                .filter(b => b.dia_semana === selectedDay)
                .sort((a, b) => a.hora_inicio.localeCompare(b.hora_inicio))
                .map((block, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl border border-slate-300 bg-slate-50 flex flex-col justify-between gap-2.5 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-blue-600 text-white">
                        {block.hora_inicio} - {block.hora_fin}
                      </span>
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-300">
                        Aula {block.aula_oficial || "TBD"}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-black text-sm text-slate-900 leading-snug">
                        {block.materia}
                      </h4>
                      <p className="font-mono text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>{block.docente || "Docente a designar"}</span>
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ================= SCOPE 3: LIST VIEW ================= */}
        {scope === "list" && (
          <div className="grid grid-cols-3 gap-3.5 max-w-[1240px]">
            {activeDays.map((d) => {
              const dayBlocks = blocks
                .filter((b) => b.dia_semana === d)
                .sort((a, b) => a.hora_inicio.localeCompare(b.hora_inicio));

              if (dayBlocks.length === 0) return null;

              return (
                <div key={d} className="border border-slate-300 rounded-xl p-3.5 bg-slate-50/70 space-y-2.5">
                  <div className="flex items-center justify-between border-b border-slate-300 pb-1.5">
                    <h4 className="font-black text-xs text-blue-900 uppercase tracking-wider">
                      {DIAS_LABEL[d]}
                    </h4>
                    <span className="font-mono text-[10px] text-slate-500 font-bold">
                      {dayBlocks.length} {dayBlocks.length === 1 ? "clase" : "clases"}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {dayBlocks.map((b, idx) => (
                      <div key={idx} className="p-2 rounded-lg border border-slate-200 bg-white shadow-xs space-y-0.5">
                        <div className="flex items-center justify-between text-[10px] font-mono">
                          <span className="font-bold text-blue-800">{b.hora_inicio} - {b.hora_fin}</span>
                          <span className="font-bold text-slate-700 bg-slate-100 px-1 rounded">Aula {b.aula_oficial}</span>
                        </div>
                        <p className="font-bold text-[11px] text-slate-900 leading-tight">{b.materia}</p>
                        <p className="font-mono text-[9px] text-slate-500 truncate">{b.docente}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Institutional Footer */}
        <div className="mt-4 pt-3 border-t border-slate-300 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>Horarios FRC · Plataforma Oficial de Cursada y Correlativas ISI UTN</span>
          <span>frc.utn.edu.ar</span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* INTERACTIVE MODAL DIALOG                                                  */}
      {/* ========================================================================= */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                Exportar y Compartir Horario
              </h3>
              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                Generación nítida y completa de toda la semana
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scope Selection */}
        <div className="space-y-2">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Diseño a Exportar
          </label>
          <div className="grid grid-cols-3 gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={() => setScope("grid")}
              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                scope === "grid"
                  ? "bg-primary text-white border-primary shadow-sm font-bold"
                  : "bg-slate-50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-800/80 text-slate-600 dark:text-slate-400"
              }`}
            >
              Grilla Semanal
            </button>
            <button
              type="button"
              onClick={() => setScope("day")}
              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                scope === "day"
                  ? "bg-primary text-white border-primary shadow-sm font-bold"
                  : "bg-slate-50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-800/80 text-slate-600 dark:text-slate-400"
              }`}
            >
              Por Día ({DIAS_LABEL[selectedDay]?.slice(0, 3)})
            </button>
            <button
              type="button"
              onClick={() => setScope("list")}
              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                scope === "list"
                  ? "bg-primary text-white border-primary shadow-sm font-bold"
                  : "bg-slate-50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-800/80 text-slate-600 dark:text-slate-400"
              }`}
            >
              Lista Completa
            </button>
          </div>
        </div>

        {/* Format Selection */}
        <div className="space-y-2">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Formato de Archivo
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "png", label: "PNG", sub: "Alta Definición", icon: ImageIcon },
              { id: "jpg", label: "JPG", sub: "Comprimido", icon: ImageIcon },
              { id: "pdf", label: "PDF", sub: "Documento A4", icon: FileText },
            ].map((f) => {
              const Icon = f.icon;
              const isSelected = format === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFormat(f.id as any)}
                  className={`p-3 rounded-2xl border font-mono text-left flex flex-col justify-between transition-all cursor-pointer ${
                    isSelected
                      ? "bg-primary text-white border-primary shadow-md shadow-blue-500/20 scale-[1.02]"
                      : "bg-slate-50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-primary"}`} />
                  <div className="mt-2">
                    <span className="font-bold text-xs block">{f.label}</span>
                    <span className={`text-[9px] ${isSelected ? "text-blue-100" : "text-slate-400"}`}>{f.sub}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback Alert */}
        {statusMessage && (
          <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary font-mono text-xs flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-2">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleDownload}
              disabled={isProcessing}
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold text-xs py-3 px-4 rounded-2xl shadow-md shadow-blue-500/20 active:scale-95 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              <span>Descargar {format.toUpperCase()}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              disabled={isProcessing}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 px-4 rounded-2xl shadow-md shadow-emerald-500/20 active:scale-95 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Share2 className="w-4 h-4" />}
              <span>Compartir</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyText}
            className="w-full flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-mono text-xs py-2.5 px-4 rounded-xl transition-all cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copied ? "¡Texto copiado al portapapeles!" : "Copiar resumen de texto para WhatsApp"}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
