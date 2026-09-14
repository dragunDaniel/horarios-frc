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
      {/* Modern Geometric Brand Mark */}
      <svg
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${currentSize.icon} shrink-0 drop-shadow-md transition-transform duration-300 hover:scale-105 select-none`}
      >
        <defs>
          <linearGradient id="brandCanvas" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0B132B" />
            <stop offset="50%" stopColor="#1C2541" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          
          <linearGradient id="primaryBeam" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          <linearGradient id="cyanBeam" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>

          <linearGradient id="indigoBeam" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>

          <linearGradient id="glassBorder" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
            <stop offset="50%" stopColor="rgba(56,189,248,0.2)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
          </linearGradient>
        </defs>

        {/* Squircle Base Frame */}
        <rect x="32" y="32" width="448" height="448" rx="120" fill="url(#brandCanvas)" />
        <rect
          x="34"
          y="34"
          width="444"
          height="444"
          rx="118"
          stroke="url(#glassBorder)"
          strokeWidth="4"
        />

        {/* Ambient Radial Glow */}
        <circle cx="256" cy="256" r="140" fill="#2563EB" opacity="0.18" />

        {/* Left Vertical Pillar (Schedule / Timeline Beam) */}
        <rect x="120" y="112" width="68" height="288" rx="34" fill="url(#primaryBeam)" />
        <rect x="120" y="112" width="68" height="130" rx="34" fill="url(#cyanBeam)" opacity="0.9" />

        {/* Right Vertical Pillar (Curriculum / Graph Beam) */}
        <rect x="324" y="112" width="68" height="288" rx="34" fill="url(#primaryBeam)" />
        <rect x="324" y="270" width="68" height="130" rx="34" fill="url(#indigoBeam)" opacity="0.95" />

        {/* Central Dynamic Cross-Bridge (Connecting "H") */}
        <rect x="144" y="222" width="224" height="68" rx="34" fill="url(#primaryBeam)" />
        <rect x="180" y="222" width="152" height="68" rx="34" fill="url(#cyanBeam)" opacity="0.85" />

        {/* Interconnected Network Nodes */}
        <circle cx="154" cy="256" r="22" fill="#FFFFFF" />
        <circle cx="154" cy="256" r="14" fill="#2563EB" />

        <circle cx="358" cy="256" r="22" fill="#FFFFFF" />
        <circle cx="358" cy="256" r="14" fill="#4F46E5" />

        {/* Center Live Active Pulse Beacon (Campus / Active Class) */}
        <circle cx="256" cy="256" r="26" fill="#10B981" />
        <circle cx="256" cy="256" r="16" fill="#FFFFFF" />
        <circle cx="256" cy="256" r="8" fill="#10B981" />

        {/* Top Mini Calendar Indicator Dots */}
        <circle cx="216" cy="148" r="10" fill="rgba(255, 255, 255, 0.4)" />
        <circle cx="256" cy="148" r="10" fill="rgba(255, 255, 255, 0.7)" />
        <circle cx="296" cy="148" r="10" fill="rgba(255, 255, 255, 0.4)" />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className={`font-display font-extrabold text-on-surface tracking-tight leading-none ${currentSize.text}`}>
              Horarios
            </span>
            <span className={`font-display font-black bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent leading-none ${currentSize.text}`}>
              FRC
            </span>
          </div>
          <span className={`font-mono text-on-surface-variant font-semibold tracking-wider uppercase mt-1 ${currentSize.subtext}`}>
            UTN • Plan 2023
          </span>
        </div>
      )}
    </div>
  );
}
