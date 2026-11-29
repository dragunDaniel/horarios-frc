import type { Config } from "tailwindcss";

// Tokens definidos en src/app/globals.css (ver docs/DESIGN.md).
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;
// Las fuentes las carga next/font en src/app/layout.tsx.
const sans = ["var(--font-sans)", "system-ui", "sans-serif"];

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: token("canvas"),
        surface: token("surface"),
        "surface-2": token("surface-2"),
        "surface-3": token("surface-3"),
        line: token("line"),
        "line-strong": token("line-strong"),
        fg: token("fg"),
        "fg-muted": token("fg-muted"),
        "fg-subtle": token("fg-subtle"),
        accent: token("accent"),
        "on-accent": token("on-accent"),
        success: token("success"),
        warning: token("warning"),
        danger: token("danger"),

        // Nombres viejos (Material 3). Se migran a los de arriba pantalla por pantalla y se borran.
        background: token("canvas"),
        "surface-container-lowest": token("surface"),
        "surface-container-low": token("surface-2"),
        "surface-container": token("surface-2"),
        "surface-container-high": token("surface-3"),
        "surface-container-highest": token("surface-3"),
        "surface-variant": token("surface-2"),
        "on-surface": token("fg"),
        "on-surface-variant": token("fg-muted"),
        outline: token("line-strong"),
        "outline-variant": token("line"),
        primary: token("accent"),
        error: token("danger"),
      },
      spacing: {
        // Nombres viejos: usar la escala de Tailwind en lo nuevo.
        "stack-sm": "8px",
        "stack-md": "16px",
        "stack-lg": "32px",
        gutter: "24px",
      },
      fontFamily: {
        sans,
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        // Nombres viejos: todos son la fuente de la interfaz.
        display: sans,
        "body-sm": sans,
        "headline-lg": sans,
        "headline-md": sans,
      },
      boxShadow: {
        overlay: "0 8px 24px -4px rgb(0 0 0 / 0.16), 0 2px 6px -2px rgb(0 0 0 / 0.1)",
      },
    },
  },
  plugins: [],
};
export default config;
