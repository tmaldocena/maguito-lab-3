# Laboratorio Maguito - Día 3

Challenge de 30 días para aprender animaciones web interactivas.
Día 3: Mural de Maguito

### Objetivo: Crear una escena interactiva donde el usuario explore con el cursor y revele la pantalla a medida que se mueve.

### UX Flow

- La página inicia completamente oscura, solo se ve un círculo de luz que sigue al cursor
- El usuario mueve el mouse para descubrir el mural (fondo, cuadros y título) dentro del área iluminada
- Un toggle apaga/enciende la oscuridad con transición suave, dejando ver el mural completo
- El cursor nativo se reemplaza por un SVG personalizado (cursor.svg)
- El círculo de luz tiene un borde suave (radial-gradient) para una experiencia más natural

### Conceptos aprendidos

- **Flashlight effect** — overlay oscuro con `radial-gradient` dinámico que sigue al cursor mediante CSS custom properties (`--mx`, `--my`)
- **CSS custom properties en tiempo real** — actualizar `var(--mx)` y `var(--my)` desde JS con `style.setProperty()`
- **Transiciones con opacidad** — toggle suave usando `opacity` + `transition` en vez de `display` (no animatable)
- **Pointer-events: none** — overlays interactivos que no bloquean la interacción con elementos subyacentes
- **Custom cursor** — reemplazo del cursor nativo con `cursor: none` + imagen SVG posicionada con `pointer-events: none`

## Stack

- Vite + React
- CSS Gradients + Custom Properties

## Solución

Descargar o clonar el repo y correr de forma local el proyecto!