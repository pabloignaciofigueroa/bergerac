# Bergerac Framework Portfolio

Proyecto Alpha de la futura web Bergerac.

## Objetivo

Construir una base modular en Astro para una página-portafolio de identidad, web y movimiento.

## Estado

Etapa Alpha / Wireframe estructural.

## Stack

- Astro
- CSS global
- Componentes Astro
- JavaScript modular preparado para futuras animaciones

## Comandos

```
npm install
npm run dev
npm run build
npm run preview
```

## Principio

Cada sección debe funcionar como una pieza independiente del sistema.

---

## GSAP Animation Lab

Laboratorio interno de animaciones GSAP para pruebas, aprendizaje y futura integración modular en el sitio Bergerac. No forma parte del sitio público.

### Ruta de acceso

```
http://localhost:4321/gsap-lab
```

### Dónde está la base de datos

```
src/data/gsapAnimations.ts
```

Exporta un array de 20 animaciones tipadas con: id, nombre, categoría, descripción, plugins GSAP, dificultad, estado y notas.

### Dónde están los scripts

```
src/scripts/animations/
```

Cada archivo es autocontenido, protegido contra SSR y verifica que el selector exista antes de animar.

### Animaciones implementadas (14)

| Animación | Plugin | Script |
|---|---|---|
| ScrollTrigger | ScrollTrigger | scrollTriggerDemo.js |
| Horizontal Scrolling | ScrollTrigger | horizontalScrollDemo.js |
| Pinned Elements | ScrollTrigger | pinnedElementsDemo.js |
| Stacked Cards | ScrollTrigger | stackedCardsDemo.js |
| ScrollTo | ScrollToPlugin | scrollToDemo.js |
| MotionPath | MotionPathPlugin | motionPathDemo.js |
| Flip Animation | Flip | flipDemo.js |
| Draggable | Draggable | draggableDemo.js |
| Observer | Observer | observerDemo.js |
| Typewriter Effect | — (GSAP core) | typewriterDemo.js |
| Text Replace | — (GSAP core) | textReplaceDemo.js |
| Text Hover Image | — (GSAP core) | textHoverImageDemo.js |
| Cursor Hover Effect | — (GSAP core) | cursorHoverDemo.js |
| Cursor Move Effect | — (GSAP core) | cursorMoveDemo.js |

### Animaciones que requieren plugin premium (6)

| Animación | Plugin requerido | Alternativa |
|---|---|---|
| ScrollSmoother | ScrollSmoother (Club) | Lenis (open source) |
| DrawSVG | DrawSVGPlugin (Club) | stroke-dashoffset manual |
| MorphSVG | MorphSVGPlugin (Club) | CSS clip-path básico |
| Inertia | InertiaPlugin (Club) | Draggable sin inercia |
| SplitText | SplitText (Club) | Split manual con JS |
| ScrambleText | ScrambleTextPlugin (Club) | setInterval manual |

### Cómo correr el proyecto

```bash
cd "C:\Users\pablo\Desktop\WEB bergerac\bergerac-site"
npm run dev
```

Luego abrir:

```
http://localhost:4321/gsap-lab
```

El sitio principal sigue funcionando en `http://localhost:4321`.
