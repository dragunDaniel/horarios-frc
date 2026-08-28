# Plan de Mejoras UX/UI y Ajustes Menores

Este documento detalla el plan de acción para implementar los 11 puntos solicitados para mejorar la experiencia de usuario y realizar ajustes menores en la aplicación.

## User Review Required
> [!IMPORTANT]
> **Modo Claro / Temas:** Actualmente los colores están codificados directamente en `tailwind.config.ts`. Para implementar el modo claro de forma mantenible, migraré estos colores a variables CSS en `globals.css` (`--color-background`, `--color-primary`, etc.) y configuraré Tailwind para que los consuma. Esto permitirá cambiar de tema instantáneamente alternando una clase `light`/`dark` en el `<html>`.

> [!NOTE]
> **Foto de Perfil y Colores de Materias:** Para la foto de perfil, como no tenemos un bucket S3/R2 configurado en este MVP, implementaré un selector de Avatares (imágenes predefinidas) o la opción de pegar una URL de imagen. Para los colores de las materias, generaré colores dinámicos (basados en el hash del nombre de la materia) para que sean persistentes y no invasivos, y agregaré un selector de color en la configuración.

## Proposed Changes

### 1. Base de Datos y Datos Iniciales
#### [MODIFY] `db/fix_materias.sql`
- Ejecutar un UPDATE para cambiar el tipo del Seminario Integrador a `electiva` (o su equivalente lógico, para que no sea obligatoria).
- Verificar que el Proyecto Final siga siendo `obligatoria`.

### 2. Layout y Header
#### [MODIFY] `src/app/dashboard/layout.tsx` & `src/components/ui/MobileNav.tsx`
- Reducir el grosor del header superior o integrarlo de forma más fina para ganar espacio vertical.
- Ajustar los paddings principales de las vistas (Grilla, Listas, Grafo) para que el contenido llegue más arriba.

### 3. Menú Inferior y Grilla de Horarios
#### [MODIFY] `src/components/ui/MobileNav.tsx`
- Refinar la lógica de ocultamiento automático.
- En dispositivos móviles, agregar padding inferior (`pb-24`) al contenedor de la grilla de horarios para permitir hacer scroll más allá del menú inferior y que no tape los últimos bloques de la noche.
#### [MODIFY] `src/components/features/ScheduleGrid.tsx`
- Mostrar la hora de inicio y fin dentro de los recuadros de materias (`13:15 - 14:45`).
- Implementar la lógica de colores de materias (ver punto 7).

### 12. Fusión Visual en Configurar Horario (Armar Horario)
#### [MODIFY] `src/app/dashboard/configurar-horario/page.tsx`
- Agregar un efecto de gradiente/difuminado (`mask-image` o `fade`) tanto en la parte superior como en la parte inferior del panel de "comisiones disponibles".
- Esto asegurará que el contenido que scrollea no se vea cortado de forma abrupta contra los límites del contenedor, permitiendo que la lista de materias (arriba) y la lista de comisiones (abajo) convivan de manera orgánica y sin líneas de corte duras.

### 13. Animación de Fondo en el Login
#### [MODIFY] `src/app/page.tsx` (o donde resida el login principal)
- Integrar una animación de fondo atractiva, fluida y moderna (ej. un fondo animado con CSS puro o un efecto de gradiente en movimiento sutil).
- Mantener la legibilidad de los botones de inicio de sesión por encima del fondo.

### 4. Animación del Botón +
#### [MODIFY] `src/components/ui/MobileNav.tsx`
- Agregar animación de rotación sutil al ícono de `+` al abrir/cerrar.
- Aplicar animaciones de entrada fluidas (scale/fade) al submenú.
- Vincular las animaciones a una preferencia guardada en `localStorage` o contexto (configurable en Ajustes).

### 5. Opciones Flotantes (Horarios y Académico)
#### [MODIFY] `src/app/dashboard/page.tsx` & `src/app/dashboard/academico/page.tsx`
- Reubicar los "pills" flotantes (Grilla/Lista y Mapa/Grafo) hacia la parte inferior de la pantalla, justo por encima del menú inferior, para que sean fácilmente alcanzables con el pulgar.

### 6. Años Desplegables en Estado Académico
#### [MODIFY] `src/app/dashboard/configurar-academico/page.tsx`
- Convertir cada "Nivel" en un componente `<details>` o usar estado React para expandir/contraer.
- Mostrar por defecto solo el Nivel 1 expandido, o colapsarlos todos.
- Mantener el botón de "Aprobar Año Completo" visible en la cabecera del nivel.

### 7. Colores de las Materias
#### [MODIFY] `src/lib/colors.ts` (Nuevo archivo)
- Crear una función de asignación de colores oscuros/sutiles por defecto usando el ID o nombre de la materia.
#### [MODIFY] `src/app/dashboard/configurar-horario/page.tsx`
- Mostrar el tag de color correspondiente en la lista.

### 8. Sección Red (Compañeros / Compartir)
#### [MODIFY] `src/components/ui/MobileNav.tsx`
- Renombrar "Red" a "Compañeros" o "Contactos".
#### [MODIFY] `src/app/dashboard/compartir/page.tsx`
- Refactorizar para evitar scroll.
- Ocultar el código QR detrás de un botón "Mostrar Código QR" que abra un Modal/Popup con desenfoque de fondo (`backdrop-blur-md`).
- Arreglar el botón de escaneo para usar la cámara del dispositivo (integración básica).

### 9. Ajustes (Perfil)
#### [MODIFY] `tailwind.config.ts` & `src/app/globals.css`
- Extraer colores a variables CSS y configurar esquema `.light` y `.dark`.
#### [MODIFY] `src/app/dashboard/perfil/page.tsx`
- Implementar Toggle de Modo Claro/Oscuro y Toggle de Animaciones.
- Implementar formulario para actualizar `nombre_visible`, `foto_url`.
- Ajustar la visualización del correo para que muestre `{legajo}@sistemas.frc.utn.edu.ar`.

### 10. Grafo (React Flow)
#### [MODIFY] `src/components/features/SubjectGraph.tsx`
- Ocultar la marca de agua de React Flow mediante prop `proOptions={{ hideAttribution: true }}`.
- Agregar un componente buscador (input flotante) que permita hacer "zoom y centrar" (`fitView` o `setCenter`) sobre la materia buscada.
- Implementar auto-centrado al hacer click en un nodo.

### 11. Colores del Mapa de Estado Académico
#### [MODIFY] `src/app/dashboard/configurar-academico/page.tsx` & `src/components/features/SubjectMap.tsx`
- Refinar los colores indicadores (verde oscuro sutil para aprobada, amarillo sutil para regular, azul sutil para cursando) que se adapten correctamente al modo claro y oscuro.

## Verification Plan
1. Correr el servidor localmente o buildeo de Next.js para asegurar que los cambios de Tailwind no rompan la app.
2. Probar interacciones móviles:
   - Que el menú inferior no estorbe los horarios nocturnos.
   - Expandir/contraer años académicos de manera fluida.
   - Generar y ocultar el QR sin problemas de scroll.
   - Alternar Modo Claro/Oscuro y verificar contraste.
