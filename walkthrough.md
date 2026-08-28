# Resumen de Mejoras UX/UI (Fase de Pulido)

## 1. Ajustes de Layout y Espacio Vertical
- Se eliminó el título superior en el modo móvil para permitir que las interfaces lleguen hasta el borde de la pantalla.
- Se agregó padding inferior (`pb-[80px]` a `pb-32`) a las grillas y listas de materias para que se pueda hacer scroll hasta el final y el menú inferior nunca tape los últimos bloques de la noche.

## 2. Componentes Inteligentes y Toggles
- **Opciones Flotantes**: Los selectores para cambiar entre "Grilla/Lista" y "Mapa/Grafo" se movieron hacia la parte inferior central de la pantalla, siendo mucho más fáciles de alcanzar con el pulgar.
- **Acordeones de Nivel**: En "Configurar Estado Académico", ahora cada año es colapsable. Se abre por defecto solo el primero, permitiendo limpiar el scroll innecesario.
- **Grafo Potenciado (React Flow)**: Se eliminó la marca de agua, se agregó un **buscador flotante**, y lo más importante: la pantalla hace "zoom in" y se centra de forma animada automáticamente en la materia seleccionada.

## 3. Identidad Visual y Colores
- Se migró toda la aplicación a **Variables CSS** en `globals.css`, lo que sentó las bases para el nuevo selector de **Modo Claro / Oscuro** en Ajustes.
- Se agregaron **colores dinámicos** sutiles a las tarjetas de las materias en la Grilla de Horarios, haciendo que sea facilísimo distinguir visualmente los bloques de una misma materia a lo largo de la semana.
- En el **Mapa de Progreso**, se cambiaron los colores base por verdes, amarillos y azules sutiles que destacan los distintos estados (aprobada, regular, en curso).
- Se agregó el efecto de desenfoque (`mask-image` fade) solicitado en la parte superior e inferior de la lista de comisiones, para que todo funda armoniosamente.
- Se incorporó un **Fondo Animado (Partículas en Constelación)** para la pantalla de inicio de sesión.

## 4. Perfil y Compartir QR
- **Escaner de Cámara:** Ahora el menú "Compañeros" (ex-Red) no requiere de scroll en móvil. Cuenta con botones flotantes grandes. El código QR propio se muestra con un elegante popup borroso.
- El escáner ahora solicita permisos de cámara e incluye el componente `<Scanner />` nativo.
- Se incluyó la posibilidad de cambiar el "Nombre Visible" y cargar un enlace de Foto de Perfil.
- Se construyó lógicamente el email automático usando el formato `legajo@sistemas.frc.utn.edu.ar`.
