"use client";

import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  className?: string;
}

export default function Logo({ size = "md", showText = false, className = "" }: LogoProps) {
  const sizeMap = {
    sm: { icon: "w-6 h-6", text: "text-sm", subtext: "text-[9px]" },
    md: { icon: "w-9 h-9", text: "text-base", subtext: "text-[10px]" },
    lg: { icon: "w-12 h-12", text: "text-xl", subtext: "text-xs" },
    xl: { icon: "w-16 h-16", text: "text-2xl", subtext: "text-sm" },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Geometric SVG Brand Mark */}
      <svg
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${currentSize.icon} shrink-0 drop-shadow-md transition-transform duration-200 hover:scale-105`}
      >
        <defs>
          <linearGradient id="logoBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="50%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <linearGradient id="logoAccent" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>

        {/* Rounded Squircle Canvas */}
        <rect x="32" y="32" width="448" height="448" rx="112" fill="url(#logoBg)" />
        <rect
          x="34"
          y="34"
          width="444"
          height="444"
          rx="110"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="4"
        />

        {/* Top Header Bar */}
        <rect x="112" y="112" width="288" height="44" rx="18" fill="rgba(255, 255, 255, 0.25)" />

        {/* Calendar Pin Points */}
        <circle cx="168" cy="112" r="14" fill="#ffffff" />
        <circle cx="256" cy="112" r="14" fill="#ffffff" />
        <circle cx="344" cy="112" r="14" fill="#ffffff" />

        {/* Left Column Blocks */}
        <rect x="112" y="180" width="76" height="104" rx="18" fill="#ffffff" />
        <rect x="112" y="304" width="76" height="88" rx="18" fill="url(#logoAccent)" />

        {/* Center H-Bridge & Schedule Cell */}
        <rect x="204" y="242" width="104" height="42" rx="14" fill="#ffffff" />
        <rect x="204" y="304" width="104" height="88" rx="18" fill="rgba(255, 255, 255, 0.3)" />

        {/* Right Column Blocks */}
        <rect x="324" y="180" width="76" height="104" rx="18" fill="url(#logoAccent)" />
        <rect x="324" y="304" width="76" height="88" rx="18" fill="#ffffff" />

        {/* Live Active Class Emerald Indicator */}
        <circle cx="256" cy="200" r="16" fill="#34d399" />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className={`font-display font-bold text-on-surface leading-none ${currentSize.text}`}>
            Horarios <span className="text-primary">FRC</span>
          </span>
          <span className={`font-mono text-on-surface-variant font-medium mt-1 ${currentSize.subtext}`}>
            UTN • Plan 2023
          </span>
        </div>
      )}
    </div>
  );
}
