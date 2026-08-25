import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Horarios FRC",
  description: "Gestión de horarios de la UTN FRC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
