# Horarios FRC — Design

## Dirección

Una herramienta de todos los días para estudiantes de Sistemas de la UTN FRC, usada sobre todo en el celular, entre clase y clase. Tiene que leerse como una buena cartelera de horarios: ordenada, densa cuando hace falta y sin adornos. La interfaz es neutra; el color es información.

Dónde va la personalidad: en el horario y el plan. Los bloques de clase, las horas alineadas y los estados de las materias son lo que se recuerda. Todo lo demás (navegación, encabezados, formularios) queda quieto.

No va: gradientes, texto con gradiente, glassmorphism, `backdrop-blur`, glow, fondos animados, partículas, entradas animadas al scrollear, grillas de tarjetas iguales con ícono + título + frase, etiquetas en mayúsculas con tracking, emojis.

## Color

Los tokens viven en `src/app/globals.css` como canales RGB y se usan desde Tailwind con su nombre (`bg-surface`, `text-fg-muted`, `border-line`, `bg-accent/10`). Nunca valores crudos de Tailwind (`slate-500`, `blue-600`) ni hex sueltos en componentes.

| Token | Claro | Oscuro | Rol |
| --- | --- | --- | --- |
| `canvas` | `#f5f5f6` | `#111113` | Fondo de la página |
| `surface` | `#ffffff` | `#18181b` | Paneles, sidebar, modales |
| `surface-2` | `#f0f0f2` | `#1f1f23` | Relleno sutil: hover, encabezado de tabla, inputs |
| `surface-3` | `#e6e6e9` | `#2a2a2f` | Seleccionado neutro, presionado |
| `line` | `#e4e4e7` | `#2c2c31` | Bordes y divisores |
| `line-strong` | `#cfcfd4` | `#3d3d44` | Bordes de inputs, divisores que tienen que verse |
| `fg` | `#18181b` | `#ececef` | Texto principal |
| `fg-muted` | `#5b5b63` | `#a1a1aa` | Texto secundario, metadatos (AA sobre todas las superficies) |
| `fg-subtle` | `#8a8a93` | `#6b6b74` | Solo deshabilitado y decorativo |
| `accent` | `#3451d1` | `#8b9dff` | Acción principal, links, foco, selección y estado "cursando" |
| `on-accent` | `#ffffff` | `#0f1020` | Texto sobre `accent` |
| `success` | `#1e7a46` | `#5cc98a` | Estado "aprobada", confirmaciones |
| `warning` | `#8f5b00` | `#e3b04b` | Estado "regular", avisos |
| `danger` | `#c42b2b` | `#f07171` | Errores y acciones destructivas |

Estados de materia (siempre texto + color, nunca solo color):

| Estado | Color | Tratamiento |
| --- | --- | --- |
| Aprobada | `success` | Borde y texto `success`, fondo `success/10` |
| Regular | `warning` | Borde y texto `warning`, fondo `warning/10` |
| Cursando | `accent` | Borde y texto `accent`, fondo `accent/10` |
| Pendiente | neutro | Borde `line-strong`, texto `fg-muted`, sin fondo |

En el horario el color identifica a la materia; en el plan y el grafo identifica el estado. Nunca las dos cosas en la misma vista. Los colores por materia del horario se ajustan cuando se rediseñe esa pantalla, con la misma luminosidad entre sí.

## Tipografía

IBM Plex Sans para toda la interfaz. Viene de la tradición de ingeniería, tiene números tabulares y lee bien en tamaños chicos. IBM Plex Mono solo para códigos (comisión `3K2`, aula, código de materia). Las horas van en Plex Sans con `tabular-nums`, no en mono.

Escala (la de Tailwind):

| Clase | Tamaño / interlineado | Uso |
| --- | --- | --- |
| `text-xs` | 12 / 16 | Metadatos, leyendas |
| `text-sm` | 14 / 20 | Tamaño por defecto de la UI: tablas, botones, navegación |
| `text-base` | 16 / 24 | Texto corrido, inputs en móvil |
| `text-lg` | 18 / 28 | Bajada de la landing |
| `text-xl` | 20 / 28 | Título de sección en la landing |
| `text-2xl` | 24 / 32 | Título de página |
| `text-4xl` / `text-5xl` | 36 / 40, 48 / 1 | Solo el título principal de la landing |

Pesos: 400 texto, 500 botones y énfasis, 600 títulos. No se usan 700 ni más. Todo en mayúscula inicial y el resto en minúscula; nada de `uppercase` + `tracking-widest`. La jerarquía sale de tamaño, peso y espacio.

## Espacio y forma

- Escala de 4px de Tailwind. Márgenes de página: 16px en móvil, 32px en desktop. Entre secciones: 32px. Dentro de un panel: 16px (20px en desktop).
- Ancho máximo del contenido del dashboard: 1120px, alineado a la izquierda. Texto corrido: hasta 70 caracteres.
- Radios: `rounded` (4px) para badges y chips, `rounded-md` (6px) para botones, inputs y bloques del horario, `rounded-lg` (8px) para paneles y modales. Nada más grande; `rounded-full` solo para avatares y switches.
- Profundidad: las superficies se separan con borde `line` o con un cambio de fondo, sin sombra. La única sombra es `shadow-overlay`, para menús, popovers y modales.
- No se anidan paneles. Dentro de un panel se agrupa con espacio y divisores.

## Componentes

Se construyen cuando la primera pantalla los necesita, no antes. Cuando existen, se reusan.

- **Botón**: alto 36px (44px en móvil para acciones principales), `text-sm font-medium`, `rounded-md`. Primario: `bg-accent text-on-accent`. Secundario: `bg-surface border-line-strong text-fg`. Silencioso: sin borde, `hover:bg-surface-2`. Peligro: `text-danger`, relleno solo en la confirmación. Foco: `ring-2 ring-accent ring-offset-2 ring-offset-canvas`. Deshabilitado: `opacity-50`, sin hover.
- **Input / select**: alto 40px, `bg-surface border-line-strong rounded-md`, label visible arriba (nunca solo placeholder), error en `text-danger` debajo con qué hacer.
- **Badge de estado**: `text-xs font-medium rounded px-1.5 py-0.5`, colores de la tabla de estados.
- **Encabezado de página**: título `text-2xl font-semibold`, una línea opcional en `fg-muted`, acciones a la derecha en desktop y debajo en móvil.
- **Panel**: `bg-surface border border-line rounded-lg`. Título de sección `text-base font-semibold`, sin ícono.
- **Listas y tablas**: filas de 44px mínimo, divisor `line`, encabezado `text-xs text-fg-muted font-medium` sin mayúsculas, números alineados a la derecha con `tabular-nums`.
- **Navegación**: sidebar de 240px en desktop (`bg-surface`, borde derecho `line`); ítem activo `bg-surface-3 text-fg font-medium`, el resto `text-fg-muted`. En móvil, barra inferior con las 4 secciones principales.
- **Estados vacíos, de carga y de error**: en todas las vistas con datos. Vacío: una frase de qué falta + la acción para resolverlo. Carga: esqueleto con la forma del contenido en `surface-2`, sin spinners de página completa. Error: qué pasó y cómo seguir, con botón para reintentar.

## Íconos

`lucide-react`, 16px en botones y listas, 20px en la navegación. Un ícono va solo si ayuda a reconocer algo (navegación, acción de un solo ícono con `aria-label`). No van al lado de títulos ni como decoración de tarjetas.

## Movimiento

Solo como respuesta a algo que hizo la persona: hover y presionado 150ms, abrir y cerrar menús y modales 200ms, `ease-out`. Sin animaciones de entrada ni al scrollear. Con `prefers-reduced-motion` se desactiva todo.

## Tema

Claro y oscuro. Por defecto sigue al sistema; si la persona elige uno en su perfil, se guarda. Cada pantalla se revisa en los dos.

## Textos

Voseo, frases cortas, verbos concretos en los botones ("Guardar horario", "Generar QR"), la misma palabra para la misma acción en todo el flujo. Los errores dicen qué pasó y cómo seguir, sin disculpas. Sin slogans ni números inventados.
