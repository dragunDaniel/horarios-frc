# Horarios FRC

App para estudiantes de Ingeniería en Sistemas (UTN FRC): horario semanal, plan de estudios, grafo de correlatividades, compañeros y compartir por QR.

Stack: Next.js 15 (App Router, edge runtime), React 19, Tailwind 3, Cloudflare Pages + D1, `@xyflow/react` para el grafo, `lucide-react` para íconos. Textos de la UI en español rioplatense (voseo).

## Diseño de la interfaz

Objetivo: funcional, limpia y profesional. Es una herramienta que se usa todos los días, no una landing de marketing. La información (horarios, materias, estados) es la protagonista.

Reglas:

- Un solo color de acento. El color de estado (aprobada, regular, cursando, pendiente, etc.) se usa solo para comunicar estado, nunca como decoración.
- Una familia tipográfica para la UI y mono solo para datos (horas, códigos, comisiones). Jerarquía con tamaño y peso, no con mayúsculas + tracking en todos lados.
- Superficies planas: borde fino o leve cambio de fondo. Nada de glassmorphism, `backdrop-blur`, glow, sombras de color ni gradientes decorativos.
- Sin fondos animados, partículas, `Sparkles`, emojis ni íconos al lado de cada título. Un ícono tiene que ayudar a reconocer algo o no va.
- No anidar tarjetas dentro de tarjetas. Agrupar con espacio y títulos de sección.
- Movimiento solo como feedback (hover, apertura, cambio de estado), corto, y respetando `prefers-reduced-motion`.
- Cada vista con datos tiene estado de carga, vacío y error, escritos para el estudiante.
- Accesibilidad: contraste AA, foco visible, objetivos táctiles de 44px en móvil, sin bloquear el zoom.
- Probar cada pantalla en 375px y desktop, en tema claro y oscuro.
- Las fuentes de verdad son `docs/DESIGN.md` (cuando exista) y los tokens en `src/app/globals.css` + `tailwind.config.ts`. Los mockups `docs/ui-mockups/stitch_*` son generados por IA: no tomarlos como referencia visual.

## Código: simple, sin sobreingeniería

- Hacer el cambio más chico que resuelva lo pedido. Nada "por si acaso": ni props, ni opciones, ni capas que hoy no se usan.
- No crear abstracciones (hooks, contextos, factories, wrappers, utils) para un solo uso. Se extrae cuando hay un segundo uso real.
- Reusar componentes y utilidades existentes antes de crear otros. No duplicar un componente para variar un detalle.
- No sumar dependencias para lo que se resuelve con unas pocas líneas o con Tailwind.
- Editar el código fuente directamente. No crear scripts sueltos tipo `fix_*.py` / `fix_*.js` para parchear archivos.
- No refactorizar lo que no se pidió en medio de otro cambio; anotarlo y proponerlo aparte.
- Un archivo grande se divide solo cuando hay partes con responsabilidad clara, no por cantidad de líneas.
- Antes de dar algo por terminado, revisar el diff con la skill `simplify`.

## Skills para usar

| Momento | Skills |
| --- | --- |
| Definir dirección visual y tokens | `frontend-design`, `no-ui-slop`, `web-design-system`, `design:design-system` |
| Landing (`src/app/page.tsx`) | `landing-page` |
| Dashboard, horario, plan, compañeros | `dashboard-layout`, `data-display` |
| Detalle de componentes | `tailwind`, `ui-typography`, `ui-surfaces`, `ui-interactions`, `ui-motion`, `unslop` |
| Textos | `design:ux-copy` (en voseo) |
| Revisión de una pantalla | `design:design-critique`, `dashboard-review` / `web-review`, `ux-ui-audit`, `design:accessibility-review` |
| Revisión de código | `kiss`, `simplify`, `code-review`, `engineering:tech-debt` |

Para rediseñar una pantalla de punta a punta, usar la skill de proyecto `rediseno-ui`.
