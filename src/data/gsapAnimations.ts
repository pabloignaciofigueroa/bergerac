export type AnimationDifficulty = "basic" | "intermediate" | "advanced";
export type AnimationStatus =
  | "implemented"
  | "documented-only"
  | "requires-premium-plugin"
  | "alternative-implemented";

export interface GSAPAnimation {
  id: string;
  name: string;
  category: string;
  description: string;
  bestUseCases: string[];
  gsapPlugins: string[];
  requiresClubPlugin: boolean;
  clubPluginName?: string;
  freeAlternative?: string;
  difficulty: AnimationDifficulty;
  status: AnimationStatus;
  demoScript: string | null;
  suggestedSelector: string;
  notes: string;
}

export const gsapAnimations: GSAPAnimation[] = [
  // ─── Scroll-Based Animations ───────────────────────────────────────────────
  {
    id: "scroll-trigger",
    name: "ScrollTrigger",
    category: "Scroll-Based Animations",
    description:
      "Activa o sincroniza animaciones con el scroll del usuario. Permite revelar elementos, crear timelines vinculados al avance de la página y definir puntos de inicio/fin precisos.",
    bestUseCases: [
      "Revelar elementos al entrar en pantalla",
      "Crear narrativa visual con scroll",
      "Sincronizar timelines con el avance de la página",
    ],
    gsapPlugins: ["ScrollTrigger"],
    requiresClubPlugin: false,
    difficulty: "intermediate",
    status: "implemented",
    demoScript: "/src/scripts/animations/scrollTriggerDemo.js",
    suggestedSelector: "[data-gsap='scroll-trigger']",
    notes:
      "Plugin incluido en GSAP estándar. Ideal para portafolios, landing pages, casos de estudio y storytelling visual.",
  },
  {
    id: "scroll-smoother",
    name: "ScrollSmoother",
    category: "Scroll-Based Animations",
    description:
      "Crea un efecto de scroll suavizado que simula inercia y fluidez en el desplazamiento de la página. Requiere ScrollTrigger como dependencia.",
    bestUseCases: [
      "Sitios premium con experiencia de scroll fluida",
      "Portfolios de alto impacto visual",
      "Páginas de producto con storytelling extenso",
    ],
    gsapPlugins: ["ScrollSmoother", "ScrollTrigger"],
    requiresClubPlugin: true,
    clubPluginName: "ScrollSmoother",
    freeAlternative:
      "Lenis (librería open source) o CSS scroll-behavior: smooth como alternativa básica",
    difficulty: "advanced",
    status: "requires-premium-plugin",
    demoScript: null,
    suggestedSelector: "[data-gsap='scroll-smoother']",
    notes:
      "Requiere Club GSAP. Alternativa gratuita recomendada: Lenis (https://lenis.darkroom.engineering).",
  },
  {
    id: "horizontal-scroll",
    name: "Horizontal Scrolling",
    category: "Scroll-Based Animations",
    description:
      "Convierte el scroll vertical en desplazamiento horizontal de secciones o galerías, usando ScrollTrigger con configuración de pin y movimiento en eje X.",
    bestUseCases: [
      "Galerías de proyectos o portafolios",
      "Showcases de productos con navegación lateral",
      "Experiencias narrativas no convencionales",
    ],
    gsapPlugins: ["ScrollTrigger"],
    requiresClubPlugin: false,
    difficulty: "intermediate",
    status: "implemented",
    demoScript: "/src/scripts/animations/horizontalScrollDemo.js",
    suggestedSelector: "[data-gsap='horizontal-scroll']",
    notes:
      "Implementado con ScrollTrigger y gsap.to() en eje X. No requiere plugins adicionales.",
  },
  {
    id: "pinned-elements",
    name: "Pinned Elements",
    category: "Scroll-Based Animations",
    description:
      "Fija un elemento en pantalla mientras el usuario hace scroll, permitiendo que el contenido de fondo continúe moviéndose. Crea efectos de sección anclada.",
    bestUseCases: [
      "Secciones con texto fijo y fondo animado",
      "Menús o elementos de navegación que persisten durante scroll",
      "Paneles explicativos de producto fijos",
    ],
    gsapPlugins: ["ScrollTrigger"],
    requiresClubPlugin: false,
    difficulty: "intermediate",
    status: "implemented",
    demoScript: "/src/scripts/animations/pinnedElementsDemo.js",
    suggestedSelector: "[data-gsap='pinned']",
    notes: "Usa la opción pin: true de ScrollTrigger. Compatible con GSAP estándar.",
  },
  {
    id: "stacked-cards",
    name: "Stacked Cards",
    category: "Scroll-Based Animations",
    description:
      "Efecto de tarjetas apiladas que se revelan o deslizan en secuencia al hacer scroll. Cada tarjeta queda anclada mientras la siguiente sube.",
    bestUseCases: [
      "Presentación de casos de estudio en secuencia",
      "Servicios o fases de proyecto apilados",
      "Storytelling por pasos con scroll",
    ],
    gsapPlugins: ["ScrollTrigger"],
    requiresClubPlugin: false,
    difficulty: "advanced",
    status: "implemented",
    demoScript: "/src/scripts/animations/stackedCardsDemo.js",
    suggestedSelector: "[data-gsap='stacked-card']",
    notes:
      "Combina pin y scrub de ScrollTrigger. Requiere estructura HTML bien definida con z-index controlado.",
  },
  {
    id: "scroll-to",
    name: "ScrollTo",
    category: "Scroll-Based Animations",
    description:
      "Animación de scroll programático suave hacia un elemento o posición específica de la página, activado por interacción del usuario.",
    bestUseCases: [
      "Navegación interna de página con scroll suave",
      "Botones 'ir arriba' o 'siguiente sección'",
      "Anchors con transición animada",
    ],
    gsapPlugins: ["ScrollToPlugin"],
    requiresClubPlugin: false,
    difficulty: "basic",
    status: "implemented",
    demoScript: "/src/scripts/animations/scrollToDemo.js",
    suggestedSelector: "[data-gsap='scroll-to']",
    notes:
      "Requiere ScrollToPlugin (incluido en GSAP estándar). Se activa via gsap.to(window, { scrollTo: target }).",
  },

  // ─── SVG Animations ────────────────────────────────────────────────────────
  {
    id: "draw-svg",
    name: "DrawSVG",
    category: "SVG Animations",
    description:
      "Anima el trazado de paths SVG simulando que se dibujan en tiempo real, controlando el porcentaje visible del stroke.",
    bestUseCases: [
      "Logotipos animados que se 'dibujan'",
      "Iconos con trazado dinámico",
      "Ilustraciones que aparecen con el scroll",
    ],
    gsapPlugins: ["DrawSVGPlugin"],
    requiresClubPlugin: true,
    clubPluginName: "DrawSVGPlugin",
    freeAlternative:
      "Animación manual de stroke-dasharray y stroke-dashoffset vía CSS o gsap.fromTo()",
    difficulty: "intermediate",
    status: "documented-only",
    demoScript: null,
    suggestedSelector: "[data-gsap='draw-svg']",
    notes:
      "Requiere Club GSAP. Alternativa: animar stroke-dashoffset con GSAP estándar en SVGs con paths bien preparados.",
  },
  {
    id: "morph-svg",
    name: "MorphSVG",
    category: "SVG Animations",
    description:
      "Transforma morfológicamente un path SVG hacia otro, interpolando todos los puntos del trazado para crear transiciones fluidas entre formas.",
    bestUseCases: [
      "Íconos que cambian de forma al hover",
      "Transiciones entre estados visuales",
      "Animaciones de marca con transformación de logo",
    ],
    gsapPlugins: ["MorphSVGPlugin"],
    requiresClubPlugin: true,
    clubPluginName: "MorphSVGPlugin",
    freeAlternative: "SMIL animate o CSS clip-path para transiciones simples entre formas",
    difficulty: "advanced",
    status: "documented-only",
    demoScript: null,
    suggestedSelector: "[data-gsap='morph-svg']",
    notes:
      "Requiere Club GSAP. Los paths SVG deben tener igual número de puntos para mejor resultado. Sin alternativa directa gratuita.",
  },
  {
    id: "motion-path",
    name: "MotionPath",
    category: "SVG Animations",
    description:
      "Mueve un elemento a lo largo de un path SVG definido, siguiendo su trayectoria con control de velocidad, rotación y orientación.",
    bestUseCases: [
      "Partículas o elementos que siguen una ruta",
      "Animaciones de proceso o flujo",
      "Elementos decorativos con movimiento orgánico",
    ],
    gsapPlugins: ["MotionPathPlugin"],
    requiresClubPlugin: false,
    difficulty: "intermediate",
    status: "implemented",
    demoScript: "/src/scripts/animations/motionPathDemo.js",
    suggestedSelector: "[data-gsap='motion-path']",
    notes:
      "MotionPathPlugin incluido en GSAP estándar. El SVG del path puede ser invisible (stroke: none).",
  },

  // ─── UI Animations ─────────────────────────────────────────────────────────
  {
    id: "flip",
    name: "Flip Animation",
    category: "UI Animations",
    description:
      "Captura el estado inicial y final de elementos en el DOM para crear transiciones de layout fluidas, incluso cuando cambian de posición o tamaño.",
    bestUseCases: [
      "Reordenamiento animado de grillas",
      "Transiciones entre vistas de lista y detalle",
      "Cambios de layout con animación automática",
    ],
    gsapPlugins: ["Flip"],
    requiresClubPlugin: false,
    difficulty: "advanced",
    status: "implemented",
    demoScript: "/src/scripts/animations/flipDemo.js",
    suggestedSelector: "[data-gsap='flip']",
    notes:
      "Plugin Flip incluido en GSAP estándar desde v3.9. Potente para transiciones de estado en UI reactivas.",
  },
  {
    id: "draggable",
    name: "Draggable",
    category: "UI Animations",
    description:
      "Hace cualquier elemento del DOM arrastrable con soporte para límites, inercia, snap y eventos de drag personalizados.",
    bestUseCases: [
      "Sliders e interfaces de arrastrar",
      "Carruseles interactivos",
      "Paneles reorganizables por el usuario",
    ],
    gsapPlugins: ["Draggable"],
    requiresClubPlugin: false,
    difficulty: "intermediate",
    status: "implemented",
    demoScript: "/src/scripts/animations/draggableDemo.js",
    suggestedSelector: "[data-gsap='draggable']",
    notes:
      "Plugin incluido en GSAP estándar. Para inercia real se requiere InertiaPlugin (Club GSAP). La demo usa bounds básicos.",
  },
  {
    id: "inertia",
    name: "Inertia",
    category: "UI Animations",
    description:
      "Agrega física de inercia a elementos arrastables, simulando fricción y desaceleración natural al soltar el elemento.",
    bestUseCases: [
      "Carruseles con momentum al arrastrar",
      "Sliders con física realista",
      "Interfaces de tipo touch con desbordamiento suave",
    ],
    gsapPlugins: ["InertiaPlugin", "Draggable"],
    requiresClubPlugin: true,
    clubPluginName: "InertiaPlugin",
    freeAlternative: "Draggable sin InertiaPlugin ofrece arrastre básico sin inercia física",
    difficulty: "advanced",
    status: "documented-only",
    demoScript: null,
    suggestedSelector: "[data-gsap='inertia']",
    notes:
      "Requiere Club GSAP. Sin InertiaPlugin el Draggable funciona pero sin efecto de inercia al soltar.",
  },
  {
    id: "observer",
    name: "Observer",
    category: "UI Animations",
    description:
      "Detecta y responde a eventos de interacción (scroll, touch, rueda, puntero) para disparar animaciones o cambios de estado de forma unificada.",
    bestUseCases: [
      "Navegación de secciones completas con scroll",
      "Detección de dirección de scroll para animaciones condicionales",
      "Interfaces tipo presentación controladas por scroll o tecla",
    ],
    gsapPlugins: ["Observer"],
    requiresClubPlugin: false,
    difficulty: "intermediate",
    status: "implemented",
    demoScript: "/src/scripts/animations/observerDemo.js",
    suggestedSelector: "[data-gsap='observer']",
    notes:
      "Plugin Observer incluido en GSAP estándar. Ideal para navegación de página completa tipo fullpage.js.",
  },

  // ─── Text Animations ───────────────────────────────────────────────────────
  {
    id: "split-text",
    name: "SplitText",
    category: "Text Animations",
    description:
      "Divide texto en caracteres, palabras o líneas individuales para animar cada parte de forma independiente.",
    bestUseCases: [
      "Títulos que aparecen letra por letra",
      "Animaciones de entrada de texto por palabra",
      "Efectos de revelado de párrafos por línea",
    ],
    gsapPlugins: ["SplitText"],
    requiresClubPlugin: true,
    clubPluginName: "SplitText",
    freeAlternative:
      "División manual de texto con JS nativo (split por caracteres) + animación con stagger de GSAP",
    difficulty: "intermediate",
    status: "documented-only",
    demoScript: null,
    suggestedSelector: "[data-gsap='split-text']",
    notes:
      "Requiere Club GSAP. Alternativa: implementar split manual con innerHTML y spans. La demo Typewriter cubre casos básicos.",
  },
  {
    id: "scramble-text",
    name: "ScrambleText",
    category: "Text Animations",
    description:
      "Crea un efecto de texto que se revela mezclando caracteres aleatorios antes de mostrar el texto real, tipo pantalla de hackers.",
    bestUseCases: [
      "Efectos de intro de datos o código",
      "Títulos con estética tecnológica o cyberpunk",
      "Transiciones de texto entre estados",
    ],
    gsapPlugins: ["ScrambleTextPlugin"],
    requiresClubPlugin: true,
    clubPluginName: "ScrambleTextPlugin",
    freeAlternative:
      "Implementación manual con setInterval y caracteres aleatorios + gsap para control de progreso",
    difficulty: "intermediate",
    status: "documented-only",
    demoScript: null,
    suggestedSelector: "[data-gsap='scramble-text']",
    notes:
      "Requiere Club GSAP. El efecto puede emularse manualmente aunque con menor control. Ver TextReplace demo para efecto similar.",
  },
  {
    id: "typewriter",
    name: "Typewriter Effect",
    category: "Text Animations",
    description:
      "Simula el efecto de máquina de escribir revelando texto carácter por carácter con cursor parpadeante, implementado con GSAP estándar.",
    bestUseCases: [
      "Subtítulos de hero animados",
      "Interfaces tipo terminal o consola",
      "Revelado de mensajes de forma dramática",
    ],
    gsapPlugins: [],
    requiresClubPlugin: false,
    difficulty: "basic",
    status: "implemented",
    demoScript: "/src/scripts/animations/typewriterDemo.js",
    suggestedSelector: "[data-gsap='typewriter']",
    notes:
      "Implementado con lógica manual + gsap.to() para el cursor. No requiere SplitText. Funciona con GSAP core.",
  },
  {
    id: "text-replace",
    name: "Text Replace",
    category: "Text Animations",
    description:
      "Cicla entre varios textos con transición animada de entrada/salida, creando un efecto de rotación de mensajes.",
    bestUseCases: [
      "Slogans rotativos en hero sections",
      "Propuestas de valor alternadas",
      "Indicadores de estado con cambio animado",
    ],
    gsapPlugins: [],
    requiresClubPlugin: false,
    difficulty: "basic",
    status: "implemented",
    demoScript: "/src/scripts/animations/textReplaceDemo.js",
    suggestedSelector: "[data-gsap='text-replace']",
    notes:
      "Implementado con gsap.to() y lógica de ciclo. No requiere plugins adicionales. Compatible con GSAP core.",
  },

  // ─── Interactive-Based Animations ─────────────────────────────────────────
  {
    id: "text-hover-image",
    name: "Text Hover Image Effect",
    category: "Interactive-Based Animations",
    description:
      "Al pasar el cursor sobre un texto o enlace, aparece una imagen de preview que sigue el movimiento del mouse con animación fluida.",
    bestUseCases: [
      "Listas de proyectos con preview visual",
      "Menús de navegación con thumbnails",
      "Portfolios con hover de imagen contextual",
    ],
    gsapPlugins: [],
    requiresClubPlugin: false,
    difficulty: "intermediate",
    status: "implemented",
    demoScript: "/src/scripts/animations/textHoverImageDemo.js",
    suggestedSelector: "[data-gsap='text-hover-image']",
    notes:
      "Implementado con eventos mousemove + gsap.to() para seguimiento suave. No requiere plugins adicionales.",
  },
  {
    id: "cursor-hover",
    name: "Cursor Hover Effect",
    category: "Interactive-Based Animations",
    description:
      "El cursor personalizado cambia de forma, tamaño o color al pasar sobre elementos específicos, creando feedback visual interactivo.",
    bestUseCases: [
      "Cursores de marca personalizados",
      "Indicadores interactivos en botones o links",
      "Feedback visual en zonas interactivas",
    ],
    gsapPlugins: [],
    requiresClubPlugin: false,
    difficulty: "basic",
    status: "implemented",
    demoScript: "/src/scripts/animations/cursorHoverDemo.js",
    suggestedSelector: "[data-gsap='cursor-hover']",
    notes:
      "Implementado con gsap.to() en un elemento cursor DOM. Requiere ocultar cursor nativo con CSS (cursor: none).",
  },
  {
    id: "cursor-move",
    name: "Cursor Move Effect",
    category: "Interactive-Based Animations",
    description:
      "Un cursor DOM personalizado sigue el movimiento del mouse con delay y suavizado configurables, creando efecto de inercia visual.",
    bestUseCases: [
      "Sitios con experiencia visual premium",
      "Portfolios creativos con branding fuerte",
      "Páginas de producto de alto impacto",
    ],
    gsapPlugins: [],
    requiresClubPlugin: false,
    difficulty: "basic",
    status: "implemented",
    demoScript: "/src/scripts/animations/cursorMoveDemo.js",
    suggestedSelector: "[data-gsap='cursor-move']",
    notes:
      "Implementado con mousemove + gsap.to() con ease y duration para el lag visual. No requiere plugins.",
  },
];

export const animationCategories = [
  ...new Set(gsapAnimations.map((a) => a.category)),
];

export const implementedAnimations = gsapAnimations.filter(
  (a) => a.status === "implemented" || a.status === "alternative-implemented"
);

export const premiumAnimations = gsapAnimations.filter(
  (a) =>
    a.status === "requires-premium-plugin" || a.status === "documented-only"
);
