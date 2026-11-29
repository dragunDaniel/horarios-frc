---
name: rediseno-ui
description: Rediseñar una pantalla de Horarios FRC (landing, dashboard, horario, plan, compañeros, compartir, perfil, onboarding, admin) para que quede funcional, limpia y profesional, sin estética "AI slop" y sin sobreingeniería. Usar cuando se pida rediseñar, remodelar, limpiar o pulir la UI de una página o componente.
---

# Rediseño de UI — Horarios FRC

Seguí las reglas de "Diseño de la interfaz" y "Código: simple" de `CLAUDE.md`. Esta skill solo ordena el trabajo.

## 0. Base visual (una sola vez)

Si no existe `docs/DESIGN.md`, crealo antes de tocar cualquier pantalla, con `frontend-design` y `no-ui-slop` / `web-design-system` si están instaladas:

- Dirección en 2–3 frases (para quién es y qué tiene que sentirse).
- Paleta reducida: fondo, superficie, borde, texto, texto secundario, acento, y los colores de estado de materias. Claro y oscuro.
- Tipografía: familia, escala de tamaños, pesos.
- Espaciado, radios, bordes.
- Componentes base que se van a reusar (botón, input, tabla/lista, badge de estado, encabezado de página, estado vacío).

Después llevá esos valores a `src/app/globals.css` y `tailwind.config.ts`. Los tokens que dejen de usarse se borran, no se dejan "por las dudas".

## 1. Por cada pantalla

1. Leé la página y los componentes que usa. Escribí en una línea qué tiene que lograr el estudiante ahí.
2. Listá lo que sobra: decoración, animaciones, íconos que no ayudan, tarjetas anidadas, texto de relleno.
3. Rediseñá con `docs/DESIGN.md`, reusando los componentes base. Para vistas con datos (horario, plan, grafo, compañeros) usá `dashboard-layout` y `data-display`; para la landing, `landing-page`.
4. Mantené la lógica y las llamadas a la API como están. Si algo de la lógica estorba, anotalo y proponelo aparte.
5. Revisá los textos con `design:ux-copy`, en voseo.

## 2. Verificación

- Levantá la app y mirá la pantalla en 375px y en desktop, en claro y en oscuro.
- Revisá carga, vacío y error.
- Corré `design:design-critique` y `design:accessibility-review` (o `ux-ui-audit` si está instalada) sobre la pantalla.
- Corré `simplify` sobre el diff y aplicá lo que reduzca código sin cambiar el comportamiento.
- `npm run build` sin errores.

## 3. Cierre

Un commit por pantalla, con lo que cambió y lo que quedó pendiente.
