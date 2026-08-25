"use client";

import { Calendar, List } from "lucide-react";

export default function ScheduleGrid() {
  return (
    <div className="w-full">
      {/* Controls Row */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="font-headline-md text-2xl font-bold text-on-surface mb-1">Schedule</h1>
          <p className="font-body-md text-on-surface-variant">Manage your weekly classes and labs.</p>
        </div>
        <div className="flex items-center gap-2 bg-surface-container-high rounded-lg p-1 border border-outline-variant">
          <button className="bg-primary/20 text-primary font-medium text-sm px-4 py-2 rounded-md transition-colors flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Grilla
          </button>
          <button className="text-on-surface-variant hover:bg-surface-container font-medium text-sm px-4 py-2 rounded-md transition-colors flex items-center gap-2">
            <List className="w-4 h-4" /> Lista
          </button>
        </div>
      </div>

      {/* Schedule Grid */}
      <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden shadow-lg shadow-black/20">
        <div className="grid grid-cols-6 border-b border-outline-variant bg-surface-container-high">
          <div className="p-4 border-r border-outline-variant text-center font-bold text-xs tracking-wider text-on-surface-variant">Time</div>
          <div className="p-4 border-r border-outline-variant text-center font-semibold text-sm text-on-surface">Lunes</div>
          <div className="p-4 border-r border-outline-variant text-center font-semibold text-sm text-on-surface">Martes</div>
          <div className="p-4 border-r border-outline-variant text-center font-semibold text-sm text-on-surface">Miércoles</div>
          <div className="p-4 border-r border-outline-variant text-center font-semibold text-sm text-on-surface">Jueves</div>
          <div className="p-4 text-center font-semibold text-sm text-on-surface">Viernes</div>
        </div>

        <div className="relative grid grid-cols-6 h-[600px]">
          {/* Time Column */}
          <div className="border-r border-outline-variant bg-surface-container-lowest flex flex-col justify-between py-4 text-center font-bold text-xs tracking-wider text-on-surface-variant opacity-70">
            <span>08:00</span>
            <span>10:00</span>
            <span>12:00</span>
            <span>14:00</span>
            <span>16:00</span>
            <span>18:00</span>
            <span>20:00</span>
            <span>22:00</span>
          </div>

          {/* Days Columns (Background Grid) */}
          <div className="border-r border-outline-variant relative"></div>
          <div className="border-r border-outline-variant relative"></div>
          <div className="border-r border-outline-variant relative"></div>
          <div className="border-r border-outline-variant relative"></div>
          <div className="relative"></div>

          {/* Dummy Classes */}
          {/* Lunes */}
          <div className="absolute left-[16.66%] top-[10%] w-[16.66%] h-[20%] p-1">
            <div className="bg-[#1C2C40] border-l-4 border-primary h-full rounded-md p-3 flex flex-col justify-between hover:bg-[#253951] transition-colors cursor-pointer group">
              <div>
                <h3 className="font-semibold text-sm text-primary-fixed mb-1 group-hover:text-white transition-colors">Análisis Mat. II</h3>
                <p className="text-xs text-primary-fixed-dim line-clamp-1">Aula 402 - Teorico</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-primary/20 px-2 py-1 text-[10px] font-medium text-primary ring-1 ring-inset ring-primary/20 w-fit">In-Person</span>
            </div>
          </div>
          
          {/* Martes */}
          <div className="absolute left-[33.32%] top-[30%] w-[16.66%] h-[25%] p-1">
            <div className="bg-[#2D2214] border-l-4 border-secondary h-full rounded-md p-3 flex flex-col justify-between hover:bg-[#3D2E1A] transition-colors cursor-pointer group">
              <div>
                <h3 className="font-semibold text-sm text-secondary-fixed mb-1 group-hover:text-white transition-colors">Sis. y Org.</h3>
                <p className="text-xs text-secondary-fixed-dim line-clamp-1">Lab 2 - Practico</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-secondary/20 px-2 py-1 text-[10px] font-medium text-secondary ring-1 ring-inset ring-secondary/20 w-fit">Virtual</span>
            </div>
          </div>

          {/* Miércoles */}
          <div className="absolute left-[49.98%] top-[15%] w-[16.66%] h-[15%] p-1">
            <div className="bg-[#2A1D2B] border-l-4 border-tertiary h-full rounded-md p-3 flex flex-col justify-between hover:bg-[#3A283B] transition-colors cursor-pointer group">
              <div>
                <h3 className="font-semibold text-sm text-tertiary-fixed mb-1 group-hover:text-white transition-colors">Física I</h3>
                <p className="text-xs text-tertiary-fixed-dim line-clamp-1">Aula Magna</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-8 flex gap-6 items-center bg-surface-container-low p-4 rounded-lg border border-outline-variant w-fit">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary"></div>
          <span className="text-sm text-on-surface-variant">Ciencias Básicas</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-secondary"></div>
          <span className="text-sm text-on-surface-variant">Especialidad</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-tertiary"></div>
          <span className="text-sm text-on-surface-variant">Electiva</span>
        </div>
      </div>
    </div>
  );
}
