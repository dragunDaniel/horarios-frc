"use client";

import { QRCodeSVG } from "qrcode.react";

interface QRCodeGeneratorProps {
  url: string;
}

export default function QRCodeGenerator({ url }: QRCodeGeneratorProps) {
  return (
    <div className="bg-white p-4 rounded-xl mb-6 relative group overflow-hidden shadow-lg inline-block">
      <QRCodeSVG
        value={url}
        size={250}
        bgColor="#ffffff"
        fgColor="#131313"
        level="H"
        marginSize={1}
      />
      {/* Overlay to regenerate/refresh QR token in a real app */}
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-xl cursor-pointer backdrop-blur-sm">
        <span className="text-white text-sm font-bold bg-surface-container px-4 py-2 rounded-full border border-outline-variant">Refrescar Token</span>
      </div>
    </div>
  );
}
