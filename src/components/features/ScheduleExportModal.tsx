"use client";

import React, { useState } from "react";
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
  Sparkles
} from "lucide-react";
import { toPng, toJpeg } from "html-to-image";
import jsPDF from "jspdf";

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
  gridElementRef: React.RefObject<HTMLDivElement | null>;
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
  gridElementRef,
}: ScheduleExportModalProps) {
  const [format, setFormat] = useState<"png" | "jpg" | "pdf">("png");
  const [scope, setScope] = useState<"current" | "week" | "day">("current");
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  if (!isOpen) return null;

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
          text += `  • ${b.hora_inicio} - ${b.hora_fin} | *${b.materia}*\n    📍 ${b.aula_oficial} — 👤 ${b.docente}\n`;
        });
        text += "\n";
      }
    });

    text += "Generado desde Horarios FRC 🎓";
    return text;
  };

  const handleDownload = async () => {
    setIsProcessing(true);
    setStatusMessage("Generando archivo...");

    try {
      const fileName = `Mi_Horario_UTN_FRC_${new Date().toISOString().slice(0, 10)}`;

      if (format === "pdf") {
        const doc = new jsPDF({
          orientation: "landscape",
          unit: "mm",
          format: "a4",
        });

        // Header
        doc.setFillColor(30, 58, 138);
        doc.rect(0, 0, 297, 24, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(16);
        doc.setTextColor(255, 255, 255);
        doc.text("UNIVERSIDAD TECNOLÓGICA NACIONAL — FRC", 14, 12);

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.text("Horario de Cursada — Ingeniería en Sistemas de Información (Plan 2023)", 14, 19);

        // Render visual snapshot if available
        if (gridElementRef.current) {
          const imgData = await toPng(gridElementRef.current, {
            quality: 0.95,
            pixelRatio: 2,
            backgroundColor: "#ffffff",
          });
          doc.addImage(imgData, "PNG", 10, 30, 277, 160);
        } else {
          let y = 35;
          doc.setTextColor(0, 0, 0);
          doc.setFontSize(12);
          blocks.forEach((b) => {
            doc.text(`${DIAS_LABEL[b.dia_semana]}: ${b.hora_inicio}-${b.hora_fin} | ${b.materia} (${b.aula_oficial})`, 14, y);
            y += 8;
          });
        }

        // Footer
        doc.setFontSize(8);
        doc.setTextColor(100, 116, 139);
        doc.text(`Generado el ${new Date().toLocaleDateString("es-AR")} vía Horarios FRC`, 14, 202);

        doc.save(`${fileName}.pdf`);
      } else {
        if (!gridElementRef.current) {
          throw new Error("No se pudo capturar el elemento de la grilla");
        }

        const dataUrl = format === "png"
          ? await toPng(gridElementRef.current, { quality: 0.98, pixelRatio: 2, backgroundColor: "#ffffff" })
          : await toJpeg(gridElementRef.current, { quality: 0.92, pixelRatio: 2, backgroundColor: "#ffffff" });

        const link = document.createElement("a");
        link.download = `${fileName}.${format}`;
        link.href = dataUrl;
        link.click();
      }

      setStatusMessage("¡Descarga completada con éxito!");
      setTimeout(() => setStatusMessage(null), 3000);
    } catch (err: any) {
      console.error(err);
      setStatusMessage("Ocurrió un error al generar la exportación");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleShare = async () => {
    setIsProcessing(true);
    setStatusMessage("Preparando para compartir...");

    try {
      const scheduleText = generatePlainTextSchedule();

      // Check if Web Share API with file support is available
      if (gridElementRef.current && typeof navigator !== "undefined" && navigator.share && navigator.canShare) {
        try {
          const blob = await fetch(
            await toPng(gridElementRef.current, { quality: 0.95, pixelRatio: 2, backgroundColor: "#ffffff" })
          ).then((res) => res.blob());

          const file = new File([blob], `Mi_Horario_UTN_FRC.png`, { type: "image/png" });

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

      // Standard text share fallback
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: "Mi Horario UTN FRC",
          text: scheduleText,
        });
        setStatusMessage("¡Compartido con éxito!");
      } else {
        // Desktop fallback: copy to clipboard and open WhatsApp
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                Exportar y Compartir
              </h3>
              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                Guarda tu horario o envíalo a tus compañeros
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

        {/* Format Selection */}
        <div className="space-y-2">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Formato de Exportación
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "png", label: "PNG", sub: "Alta Calidad", icon: ImageIcon },
              { id: "jpg", label: "JPG", sub: "Ligero", icon: ImageIcon },
              { id: "pdf", label: "PDF", sub: "Documento A4", icon: FileText },
            ].map((f) => {
              const Icon = f.icon;
              const isSelected = format === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFormat(f.id as any)}
                  className={`p-3 rounded-2xl border font-mono text-left flex flex-col justify-between transition-all ${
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

        {/* Scope Selection */}
        <div className="space-y-2">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Alcance del Horario
          </label>
          <div className="grid grid-cols-2 gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={() => setScope("current")}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                scope === "current"
                  ? "bg-primary/10 border-primary text-primary font-bold dark:bg-primary/20"
                  : "bg-slate-50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-800/80 text-slate-600 dark:text-slate-400"
              }`}
            >
              Vista Actual ({viewMode === "grid" ? "Grilla" : viewMode === "day" ? "Día" : "Lista"})
            </button>
            <button
              type="button"
              onClick={() => setScope("week")}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                scope === "week"
                  ? "bg-primary/10 border-primary text-primary font-bold dark:bg-primary/20"
                  : "bg-slate-50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-800/80 text-slate-600 dark:text-slate-400"
              }`}
            >
              Semana Completa
            </button>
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
              <span>Descargar</span>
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
