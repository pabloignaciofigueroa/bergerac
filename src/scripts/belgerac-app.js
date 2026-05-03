import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Observer } from "gsap/Observer";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, Observer, MotionPathPlugin, Draggable);

// ══════════════════════════════════════════════════════════════
// STATE
// ══════════════════════════════════════════════════════════════
let currentSection = "home";
let isTransitioning = false;
const activeSTs = []; // active ScrollTrigger instances
const validSections = new Set([
  "home",
  "tecnologica",
  "corporativa",
  "creativa",
  "deporte",
  "arquitectura",
  "contacto",
]);

// ══════════════════════════════════════════════════════════════
// INTRO ANIMATION
// ══════════════════════════════════════════════════════════════
function runIntro() {
  const intro = document.querySelector("#b-intro");
  const chars = document.querySelectorAll(".b-intro__char");
  const sub   = document.querySelector(".b-intro__sub");
  const bar   = document.querySelector(".b-intro__bar");
  const lineT = document.querySelector(".b-intro__line--top");
  const lineB = document.querySelector(".b-intro__line--bottom");
  const site  = document.querySelector("#b-site");

  if (!intro || !chars.length) return;

  gsap.set(site, { autoAlpha: 0 });
  gsap.set([lineT, lineB], { scaleX: 0 });
  gsap.set(chars, { y: "110%" });
  gsap.set(sub, { opacity: 0, y: 8 });
  gsap.set(bar, { width: 0 });

  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(intro, { display: "none" });
      activateSection(getInitialSection(), false);
    },
  });

  tl.to([lineT, lineB], {
      scaleX: 1,
      duration: 0.7,
      stagger: 0.15,
      ease: "power3.inOut",
    })
    .to(chars, {
      y: "0%",
      duration: 0.65,
      stagger: 0.05,
      ease: "power3.out",
    }, "-=0.3")
    .to(bar, { width: "8rem", duration: 0.5, ease: "power2.out" }, "-=0.1")
    .to(sub, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.3")
    .to({}, { duration: 1.4 }) // hold
    .to([chars, sub, bar], {
      opacity: 0,
      y: -12,
      duration: 0.45,
      stagger: 0.02,
      ease: "power2.in",
    })
    .to([lineT, lineB], {
      scaleX: 0,
      duration: 0.4,
      ease: "power2.in",
    }, "-=0.25")
    .to(intro, {
      autoAlpha: 0,
      duration: 0.5,
      ease: "power2.inOut",
    }, "-=0.1")
    .to(site, {
      autoAlpha: 1,
      duration: 0.5,
      ease: "power2.out",
    }, "-=0.2");
}

function getInitialSection() {
  const hash = window.location.hash.replace("#", "");
  return validSections.has(hash) ? hash : "home";
}

// ══════════════════════════════════════════════════════════════
// NAVIGATION + CURTAIN TRANSITION
// ══════════════════════════════════════════════════════════════
function navigateTo(targetId) {
  if (isTransitioning || targetId === currentSection) return;
  isTransitioning = true;
  hideCreativePreview();

  const curtain  = document.querySelector("#b-curtain");
  const current  = document.querySelector(`#${currentSection}`);
  const next     = document.querySelector(`#${targetId}`);
  const navLinks = document.querySelectorAll("[data-nav]");

  if (!next) { isTransitioning = false; return; }

  // Kill active ScrollTriggers
  activeSTs.forEach((st) => st.kill());
  activeSTs.length = 0;

  gsap.timeline()
    // Curtain sweeps in from left
    .fromTo(curtain,
      { x: "-101%" },
      { x: "0%", duration: 0.42, ease: "power3.in" }
    )
    // Mid-transition: switch section + theme while curtain covers
    .call(() => {
      // Remove active
      current?.classList.remove("b-section--active");
      gsap.set(current, { opacity: 0, visibility: "hidden" });

      // Scroll new section to top
      if (next) next.scrollTop = 0;

      // Update theme
      document.documentElement.dataset.theme = targetId;
      currentSection = targetId;

      // Update nav active state
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.nav === targetId);
      });

      // Show next
      next.classList.add("b-section--active");
      gsap.set(next, { opacity: 1, visibility: "visible" });
    })
    // Curtain sweeps out to right
    .to(curtain, {
      x: "101%",
      duration: 0.48,
      ease: "power3.out",
      onComplete: () => {
        isTransitioning = false;
        // Reset curtain
        gsap.set(curtain, { x: "-101%" });
        // Run section entrance animation
        runSectionAnimation(targetId);
      },
    });
}

function activateSection(sectionId, animate = true) {
  const section   = document.querySelector(`#${sectionId}`);
  const navLinks  = document.querySelectorAll("[data-nav]");
  const site      = document.querySelector("#b-site");

  if (!section) return;

  gsap.set(site, { autoAlpha: 1 });

  document.documentElement.dataset.theme = sectionId;
  currentSection = sectionId;

  section.classList.add("b-section--active");
  gsap.set(section, { opacity: 1, visibility: "visible" });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === sectionId);
  });

  if (animate) runSectionAnimation(sectionId);
  else {
    setTimeout(() => runSectionAnimation(sectionId), 50);
  }
}

// ══════════════════════════════════════════════════════════════
// SECTION ANIMATIONS
// ══════════════════════════════════════════════════════════════
function runSectionAnimation(id) {
  const fn = sectionAnimations[id];
  if (fn) fn();
  setupSectionCompetition(id);
}

const sectionAnimations = {
  // ── Home ──────────────────────────────────────────────────
  home() {
    const section = document.querySelector("#home");
    if (!section) return;

    const heroEls = section.querySelectorAll(
      ".home-hero__tag, .home-hero__wordmark, .home-hero__claim, .home-hero__support, .home-hero__ctas, .home-hero__scroll"
    );
    const visualEls = section.querySelectorAll(
      ".home-hero__building, .home-hero__orbit, .home-showcase__frame, .home-showcase-thumb"
    );
    const contentEls = section.querySelectorAll(
      ".home-logos__label, .home-logo, .home-what__header > *, .home-service, .home-project-card, .home-cta-footer__text, .home-cta-footer__right"
    );

    gsap.timeline({ defaults: { ease: "power3.out" } })
      .from(heroEls, { opacity: 0, y: 26, duration: 0.58, stagger: 0.06 })
      .from(visualEls, { opacity: 0, y: 34, scale: 0.96, duration: 0.62, stagger: 0.06 }, "-=0.24")
      .from(contentEls, { opacity: 0, y: 24, duration: 0.46, stagger: 0.035 }, "-=0.14");

    // Text replace on the tagline
    setupTextReplace(section);
    setupHeroShowcase(section);

    // Cursor
    setupCursor();
  },

  // ── Corporativa ───────────────────────────────────────────
  corporativa() {
    const section = document.querySelector("#corporativa");
    if (!section) return;

    const heroEls = section.querySelectorAll(
      ".b-eyebrow, .corp-display, .corp-hero__desc, .corp-hero__ctas"
    );
    const visualEls = section.querySelectorAll(".corp-slab, .corp-skyline, .corp-office, .corp-board, .corp-people, .corp-seal");
    const serviceEls = section.querySelectorAll(".corp-card");
    const methodEls = section.querySelectorAll(".corp-method__copy, .corp-method__item");
    const statEls = section.querySelectorAll(".corp-stat");

    gsap.timeline({ defaults: { ease: "power3.out" } })
      .from(heroEls, { opacity: 0, y: 26, duration: 0.55, stagger: 0.06 })
      .from(visualEls, { opacity: 0, y: 38, scale: 0.94, rotation: -2, duration: 0.74, stagger: 0.08 }, "-=0.2")
      .from(serviceEls, { opacity: 0, y: 26, duration: 0.48, stagger: 0.08 }, "-=0.1")
      .from(methodEls, { opacity: 0, y: 22, duration: 0.44, stagger: 0.05 }, "-=0.1")
      .from(statEls, { opacity: 0, y: 18, duration: 0.36, stagger: 0.05 }, "-=0.1");

    // Counters
    section.querySelectorAll("[data-count]").forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      const obj    = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.8,
        ease: "power2.out",
        delay: 0.5,
        onUpdate() {
          el.textContent = Math.round(obj.val) + (el.dataset.suffix || "");
        },
      });
    });

    gsap.to(section.querySelector(".corp-office__image"), {
      scale: 1.1,
      x: -12,
      duration: 18,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(section.querySelectorAll(".corp-board, .corp-seal, .corp-people"), {
      y: (i) => [-8, 7, -5][i] || -6,
      duration: (i) => [4.8, 5.6, 4.2][i] || 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.2,
    });

    setupSectionParallax(section, ".corp-layer", 10);
  },

  // Arquitectura
  arquitectura() {
    const section = document.querySelector("#arquitectura");
    if (!section) return;

    const heading = section.querySelectorAll(
      ".b-eyebrow, .arq-title, .arq-body, .arq-actions"
    );
    const services = section.querySelectorAll(".arq-service");
    const projects = section.querySelectorAll(".arq-project-card");
    const methodItems = section.querySelectorAll(".arq-method__item");
    const lines = section.querySelectorAll(".arq-hero__grid, .arq-hero__arc");

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(lines, { opacity: 0, scale: 0.96, duration: 0.45, stagger: 0.06, ease: "power2.out" })
      .from(heading, { opacity: 0, y: 20, duration: 0.36, stagger: 0.04 }, "-=0.32")
      .from(services, { opacity: 0, y: 16, duration: 0.28, stagger: 0.04 }, "-=0.08")
      .from(projects, { opacity: 0, y: 20, duration: 0.3, stagger: 0.04 }, "-=0.08")
      .from(methodItems, { opacity: 0, y: 16, duration: 0.26, stagger: 0.035 }, "-=0.14");

    const paths = section.querySelectorAll(".arq-path");
    
    // Set up SVG paths for drawing
    paths.forEach(path => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    });

    tl.to(paths, {
      strokeDashoffset: 0,
      duration: 1.55,
      stagger: 0.06,
      ease: "power2.inOut",
    }, "-=0.2");

    // Optional subtle breathing for the whole sketch
    gsap.to(section.querySelector(".arq-sketch"), {
      y: -8,
      rotation: 1,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(section.querySelector(".arq-hero__grid"), {
      y: -15,
      x: -5,
      rotation: 2,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(section.querySelector(".arq-hero__arc"), {
      rotation: -15,
      scale: 1.05,
      duration: 12,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      transformOrigin: "center center"
    });

    gsap.to(section.querySelector(".arq-hero__image"), {
      scale: 1.05,
      x: -10,
      duration: 20,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      transformOrigin: "center right"
    });

    setupSectionParallax(section, ".arq-hero__grid, .arq-hero__arc, .arq-hero__visual, .arq-meta-card", 12);
  },

  // ── Creativa ──────────────────────────────────────────────
  creativa() {
    const section = document.querySelector("#creativa");
    if (!section) return;

    const eyebrow = section.querySelector(".cre-eyebrow-reveal");
    const words = section.querySelectorAll(".cre-word-inner");
    const heroEls = section.querySelectorAll(".cre-hero-sub, .cre-hero__ctas, .cre-pillar");
    const visualEls = section.querySelectorAll(".cre-laptop, .cre-phone, .cre-poster, .cre-orbit");
    const stripLbl = section.querySelector(".cre-strip-label");
    const stripTrack = section.querySelector("#cre-strip-track");
    const works = section.querySelectorAll(".cre-work");
    const methodEls = section.querySelectorAll(".cre-method__copy, .cre-method__item");
    const manifesto = section.querySelector(".cre-manifesto__quote");
    const quoteEm = section.querySelector(".cre-manifesto__quote em");

    gsap.killTweensOf([
      eyebrow,
      ...words,
      ...heroEls,
      ...visualEls,
      stripLbl,
      stripTrack,
      ...works,
      ...methodEls,
      manifesto,
      quoteEm,
    ].filter(Boolean));

    hideCreativePreview();
    section._creativeFloat?.kill();
    section._creativeFloat = null;
    gsap.set(stripTrack, { x: 0, scale: 1, skewX: 0 });
    applyCreativeCardPoses(works);

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(eyebrow, { opacity: 0, y: -16, duration: 0.42 })
      .from(words, {
        yPercent: 118,
        scale: 0.92,
        rotation: -3,
        duration: 0.72,
        stagger: 0.08,
        ease: "back.out(1.7)",
      }, "-=0.05")
      .from(heroEls, { opacity: 0, y: 24, duration: 0.48, stagger: 0.06 }, "-=0.34")
      .from(visualEls, { opacity: 0, y: 38, scale: 0.94, rotation: -4, duration: 0.6, stagger: 0.07 }, "-=0.35")
      .from(stripLbl, { opacity: 0, x: -24, duration: 0.4 }, "-=0.05")
      .from(works, {
        opacity: 0,
        x: gsap.utils.random(-52, 52, 1, true),
        y: gsap.utils.random(34, 82, 1, true),
        scale: 0.8,
        rotation: gsap.utils.random(-8, 8, 1, true),
        duration: 0.7,
        stagger: { amount: 0.42, from: "random" },
        ease: "elastic.out(1, 0.75)",
      }, "-=0.1")
      .from(methodEls, { opacity: 0, y: 24, duration: 0.42, stagger: 0.05 }, "-=0.1")
      .from(manifesto, { opacity: 0, y: 26, scale: 0.96, duration: 0.52 }, "-=0.16")
      .to(quoteEm, { color: "var(--accent2)", duration: 0.18, repeat: 3, yoyo: true, ease: "steps(1)" }, "-=0.12")
      .call(() => setupCreativeFloat(section), [], ">-0.05");

    gsap.to(section.querySelectorAll(".cre-orbit"), {
      rotation: "+=360",
      duration: 24,
      repeat: -1,
      ease: "none",
      transformOrigin: "50% 50%",
    });

    gsap.to(section.querySelectorAll(".cre-phone, .cre-poster--future"), {
      y: -12,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.2,
    });

    setupCreativeStrip(section);
    setupCreativeHovers(section);
    setupHoverImages(section);
    setupCursor();
  },


  // ── Tecnológica ───────────────────────────────────────────
  tecnologica() {
    const section = document.querySelector("#tecnologica");
    if (!section) return;

    const heroEls = section.querySelectorAll(
      ".tec-terminal, .tec-display span, .tec-hero__desc, .tec-hero__ctas, .tec-stat"
    );
    const visualEls = section.querySelectorAll(
      ".tec-laptop, .tec-dashboard, .tec-phone, .tec-cube, .tec-hero__mesh, .tec-orbital, .tec-scanline, .tec-product-card"
    );
    const moduleEls = section.querySelectorAll(".tec-module");
    const methodEls = section.querySelectorAll(".tec-method__copy, .tec-method__item");
    const badges = section.querySelectorAll(".tec-badge");

    gsap.timeline({ defaults: { ease: "power3.out" } })
      .from(heroEls, { opacity: 0, y: 24, duration: 0.55, stagger: 0.06 })
      .from(visualEls, { opacity: 0, y: 44, scale: 0.9, rotation: -4, filter: "blur(10px)", duration: 0.78, stagger: { amount: 0.42, from: "random" } }, "-=0.2")
      .from(moduleEls, { opacity: 0, y: 26, duration: 0.48, stagger: 0.08 }, "-=0.1")
      .from(methodEls, { opacity: 0, y: 22, duration: 0.44, stagger: 0.05 }, "-=0.1")
      .from(badges, { opacity: 0, scale: 0.88, duration: 0.36, stagger: 0.03 }, "-=0.1");

    gsap.to(section.querySelectorAll(".tec-layer"), {
      y: (i) => [-12, 10, -8, 7, -10][i] || -8,
      rotation: (i) => [-1.4, 1.2, -0.8, 0.7, 1][i] || 0.8,
      duration: (i) => [4.2, 4.8, 3.8, 4.4, 4][i] || 4.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.12,
    });

    gsap.to(section.querySelectorAll(".tec-laptop__screen span"), {
      opacity: 0.22,
      x: 18,
      duration: 1.3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.12,
    });

    setupSectionParallax(section, ".tec-layer, .tec-cube", 16);
  },

  // ── Deporte ───────────────────────────────────────────────
  deporte() {
    const section = document.querySelector("#deporte");
    if (!section) return;

    const eyebrow   = section.querySelector(".dep-eyebrow");
    const lines     = section.querySelectorAll(".dep-display__line");
    const sub       = section.querySelector(".dep-sub");
    const ctas      = section.querySelectorAll(".dep-btn--solid, .dep-btn--outline");
    const rings     = section.querySelectorAll(".dep-ring");
    const metrics   = section.querySelectorAll(".dep-metric");
    const fills     = section.querySelectorAll(".dep-metric__fill");
    const tagline   = section.querySelector(".dep-visual__tagline");
    const scoreEls  = section.querySelectorAll(".dep-score");
    const cards     = section.querySelectorAll(".dep-card");
    const logos     = section.querySelectorAll(".dep-logo");
    const methodEls = section.querySelectorAll(".territory-method__copy, .territory-method__item");

    // Bars start empty — GSAP fills them
    gsap.set(fills, { width: 0 });

    gsap.timeline({ defaults: { ease: "power4.out" } })
      .from(eyebrow,  { opacity: 0, y: -18, duration: 0.4 })
      .from(lines,    {
        opacity: 0, y: 90, skewX: -6,
        duration: 0.65, stagger: 0.1, ease: "back.out(1.4)",
      }, "-=0.08")
      .from(sub,      { opacity: 0, y: 20, duration: 0.45 }, "-=0.35")
      .from(ctas,     {
        opacity: 0, y: 16, scale: 0.94,
        duration: 0.42, stagger: 0.1, ease: "back.out(2)",
      }, "-=0.28")
      .from(rings,    {
        opacity: 0, scale: 0.4,
        duration: 0.8, stagger: 0.12, ease: "elastic.out(1, 0.55)",
      }, "-=0.65")
      .from(metrics,  { opacity: 0, x: 28, duration: 0.44, stagger: 0.12 }, "-=0.55")
      .to(fills,      {
        width: (_, el) => (el.dataset.fill || 0) + "%",
        duration: 1.3, stagger: 0.14, ease: "power3.out",
      }, "-=0.3")
      .from(tagline,  { opacity: 0, y: 12, duration: 0.36 }, "-=0.85")
      .from(scoreEls, {
        opacity: 0, y: 36, scale: 0.9,
        duration: 0.52, stagger: 0.08, ease: "back.out(1.5)",
      }, "-=0.1")
      .from(cards,    {
        opacity: 0, y: 40, scale: 0.95,
        duration: 0.52, stagger: 0.1, ease: "power3.out",
      }, "-=0.2")
      .from(logos,    { opacity: 0, y: 10, duration: 0.36, stagger: 0.05 }, "-=0.15")
      .from(methodEls, { opacity: 0, y: 24, duration: 0.42, stagger: 0.06 }, "-=0.15");

    // Scoreboard counters
    section.querySelectorAll("[data-count]").forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2.2,
        ease: "power2.out",
        delay: 0.85,
        onUpdate() {
          el.textContent = Math.round(obj.val) + (el.dataset.suffix || "");
        },
      });
    });

    // Ongoing: metrics float
    gsap.to(metrics, {
      y: -7,
      duration: 2.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.25,
    });

    // Ongoing: tagline drift
    const tl = section.querySelector(".dep-visual__tagline");
    if (tl) {
      gsap.to(tl, {
        y: -5,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    gsap.to(section.querySelector(".dep-visual__bolt"), {
      x: -22,
      rotation: 2,
      duration: 4.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      transformOrigin: "center center",
    });

    setupDepCardHovers(section);
    setupCursor();
  },

  // Contacto
  contacto() {
    const section = document.querySelector("#contacto");
    if (!section) return;

    const heroEls = section.querySelectorAll(
      ".b-eyebrow, .con-title, .con-sub, .con-hero__slash, .con-hero__dots"
    );
    const cardEls = section.querySelectorAll(
      ".con-card, .con-field, .con-info__item, .con-submit, .con-privacy"
    );
    const methodEls = section.querySelectorAll(".con-method__copy, .con-method__item");
    const closingEls = section.querySelectorAll(
      ".con-closing__phrase, .con-home-btn, .con-footer__services article, .con-footer__bottom > *"
    );

    gsap.timeline({ defaults: { ease: "power3.out" } })
      .from(heroEls, { opacity: 0, y: 24, duration: 0.55, stagger: 0.06 })
      .from(cardEls, { opacity: 0, y: 28, duration: 0.48, stagger: 0.05 }, "-=0.15")
      .from(methodEls, { opacity: 0, y: 20, duration: 0.42, stagger: 0.06 }, "-=0.1")
      .from(closingEls, { opacity: 0, y: 20, duration: 0.4, stagger: 0.05 }, "-=0.1");

    gsap.to(section.querySelector(".con-hero__image"), {
      scale: 1.07,
      x: -16,
      duration: 18,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      transformOrigin: "center right",
    });

    gsap.to(section.querySelectorAll(".con-hero__glow, .con-hero__slash"), {
      x: (i) => [28, -24, 14, -10][i] || 12,
      y: (i) => [-16, 20, -12, 14][i] || -10,
      duration: (i) => [7.4, 8.2, 6.4, 7][i] || 7,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.16,
    });
  },
};

// ══════════════════════════════════════════════════════════════
// HELPER: TEXT REPLACE (Home rotating phrase)
// ══════════════════════════════════════════════════════════════
function setupCreativeFloat(context) {
  const works = (context || document).querySelectorAll(".cre-work");
  if (!works.length) return;

  context._creativeFloat?.kill();
  context._creativeFloat = gsap.timeline({ repeat: -1, yoyo: true });

  works.forEach((work, index) => {
    const pose = getCreativeCardPose(index);
    const lift = index % 2 ? -12 : 14;
    const twist = index % 2 ? 2.4 : -2;

    context._creativeFloat.to(work, {
      y: pose.y + lift,
      rotation: pose.rotation + twist,
      duration: 2.2 + index * 0.08,
      ease: "sine.inOut",
    }, index * 0.08);
  });
}

function applyCreativeCardPoses(works) {
  works.forEach((work, index) => {
    gsap.set(work, {
      ...getCreativeCardPose(index),
      x: 0,
      scale: 1,
      opacity: 1,
      transformOrigin: "50% 78%",
      zIndex: 10 + (index % 3),
    });
  });
}

function getCreativeCardPose(index) {
  const poses = [
    { y: 18, rotation: -4.5 },
    { y: -8, rotation: 2.8 },
    { y: 12, rotation: -2.2 },
    { y: -12, rotation: 3.6 },
    { y: 14, rotation: -3.2 },
    { y: -6, rotation: 2.4 },
    { y: 16, rotation: -4 },
  ];

  return poses[index % poses.length];
}

function pauseCreativeFloat(context) {
  context?._creativeFloat?.pause();
}

function resumeCreativeFloat(context) {
  context?._creativeFloat?.resume();
}

function setupCreativeStrip(context) {
  const strip = (context || document).querySelector("#cre-strip");
  const track = (context || document).querySelector("#cre-strip-track");
  if (!strip || !track || track.dataset.creativeDragReady === "true") return;

  track.dataset.creativeDragReady = "true";

  const getMinX = () => Math.min(0, strip.clientWidth - track.scrollWidth - 24);
  const clampX = () => gsap.utils.clamp(getMinX(), 0);

  const draggers = Draggable.create(track, {
    type: "x",
    bounds: { minX: getMinX(), maxX: 0 },
    edgeResistance: 0.76,
    cursor: "grab",
    activeCursor: "grabbing",
    onPress() {
      hideCreativePreview();
      pauseCreativeFloat(context);
      gsap.killTweensOf(track);
      gsap.to(track, { scale: 0.985, duration: 0.18, ease: "power2.out" });
    },
    onDrag() {
      const skew = gsap.utils.clamp(-8, 8, this.getVelocity("x") / -120);
      gsap.to(track, { skewX: skew, duration: 0.12, overwrite: "auto" });
    },
    onRelease() {
      gsap.to(track, { scale: 1, skewX: 0, duration: 0.6, ease: "elastic.out(1, 0.48)" });
      resumeCreativeFloat(context);
    },
  });

  strip.addEventListener("wheel", (event) => {
    event.preventDefault();
    hideCreativePreview();
    const currentX = Number(gsap.getProperty(track, "x")) || 0;
    const impulse = (event.deltaX || event.deltaY) * -0.9;
    gsap.to(track, {
      x: clampX()(currentX + impulse),
      skewX: gsap.utils.clamp(-7, 7, impulse / 45),
      duration: 0.42,
      ease: "power3.out",
      overwrite: "auto",
      onComplete: () => gsap.to(track, { skewX: 0, duration: 0.32, ease: "power2.out" }),
    });
  }, { passive: false });

  strip.addEventListener("mouseleave", hideCreativePreview);

  window.addEventListener("resize", () => {
    draggers[0]?.applyBounds({ minX: getMinX(), maxX: 0 });
    gsap.set(track, { x: clampX()(Number(gsap.getProperty(track, "x")) || 0) });
  });
}

function setupCreativeHovers(context) {
  const works = (context || document).querySelectorAll(".cre-work");
  if (!works.length) return;

  works.forEach((work) => {
    if (work.dataset.creativeHoverReady === "true") return;
    work.dataset.creativeHoverReady = "true";

    const title = work.querySelector(".cre-work__title");
    const num = work.querySelector(".cre-work__num");

    work.addEventListener("mouseenter", () => {
      pauseCreativeFloat(context);
      gsap.to(work, { scale: 1.045, duration: 0.32, ease: "back.out(2)", overwrite: "auto" });
      gsap.to(title, { x: 8, duration: 0.28, ease: "power2.out", overwrite: "auto" });
      gsap.to(num, { rotation: -8, scale: 1.1, duration: 0.28, ease: "back.out(2)", overwrite: "auto" });
    });

    work.addEventListener("mouseleave", () => {
      hideCreativePreview();
      gsap.to(work, { scale: 1, duration: 0.45, ease: "elastic.out(1, 0.55)", overwrite: "auto" });
      gsap.to([title, num], { x: 0, rotation: 0, scale: 1, duration: 0.32, ease: "power2.out", overwrite: "auto" });
      resumeCreativeFloat(context);
    });
  });
}

function hideCreativePreview() {
  const preview = document.querySelector(".cre-hover-preview");
  if (!preview) return;

  if (preview._onMove) {
    window.removeEventListener("mousemove", preview._onMove);
    preview._onMove = null;
  }

  gsap.killTweensOf(preview);
  gsap.to(preview, {
    autoAlpha: 0,
    scale: 0.88,
    duration: 0.16,
    ease: "power2.out",
    overwrite: "auto",
  });
}

function setupTextReplace(context) {
  const el = (context || document).querySelector("[data-text-replace]");
  if (!el) return;

  const texts = (el.dataset.textReplace || "").split("|").map((s) => s.trim());
  if (texts.length < 2) return;

  let idx = 0;

  const cycle = () => {
    idx = (idx + 1) % texts.length;
    gsap.to(el, {
      opacity: 0, y: -10, duration: 0.28, ease: "power2.in",
      onComplete() {
        el.textContent = texts[idx];
        gsap.fromTo(el,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out",
            onComplete: () => gsap.delayedCall(2.4, cycle) }
        );
      },
    });
  };

  gsap.delayedCall(2.8, cycle);
}

// ══════════════════════════════════════════════════════════════
// HELPER: CURSOR (smooth follower)
// ══════════════════════════════════════════════════════════════
function setupHeroShowcase(context) {
  const root = (context || document).querySelector("[data-hero-showcase]");
  if (!root || root.dataset.heroShowcaseReady === "true") return;
  root.dataset.heroShowcaseReady = "true";

  const image = root.querySelector("[data-hero-image]");
  const label = root.querySelector("[data-hero-label]");
  const index = root.querySelector("[data-hero-index]");
  const thumbs = root.querySelectorAll("[data-hero-thumb]");
  const auras = root.querySelectorAll(".home-showcase__aura");
  const rays = root.querySelectorAll(".home-showcase__ray");
  let activeId = root.querySelector(".home-showcase-thumb.active")?.dataset.id || thumbs[0]?.dataset.id;

  gsap.to(auras, {
    x: gsap.utils.random(-18, 18, 1, true),
    y: gsap.utils.random(-14, 16, 1, true),
    scale: gsap.utils.random(0.96, 1.1, 0.01, true),
    duration: gsap.utils.random(4.5, 7, 0.1, true),
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.18,
  });

  gsap.to(rays, {
    opacity: 0.22,
    x: 18,
    duration: 3.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.4,
  });

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const nextId = thumb.dataset.id;
      const target = thumb.dataset.target;

      if (nextId === activeId) {
        if (target) navigateTo(target);
        return;
      }

      activeId = nextId;
      thumbs.forEach((item) => item.classList.toggle("active", item === thumb));

      if (!image) return;

      gsap.to(image, {
        autoAlpha: 0,
        x: 18,
        scale: 1.04,
        filter: "blur(10px) saturate(1.25) contrast(1.08)",
        duration: 0.24,
        ease: "power2.in",
        onComplete() {
          image.src = thumb.dataset.image || image.src;
          image.alt = thumb.dataset.alt || "";
          if (label) label.textContent = thumb.dataset.label || "";
          if (index) index.textContent = thumb.dataset.index || "";

          gsap.fromTo(image,
            { autoAlpha: 0, x: -18, scale: 1.05, filter: "blur(12px) saturate(1.35) contrast(1.08)" },
            { autoAlpha: 1, x: 0, scale: 1.02, filter: "blur(0px) saturate(1.14) contrast(1.08)", duration: 0.58, ease: "power3.out" }
          );
        },
      });
    });
  });
}

function setupSectionParallax(section, selector, strength = 10) {
  if (!section || window.matchMedia("(pointer: coarse)").matches) return;
  const items = section.querySelectorAll(selector);
  if (!items.length || section.dataset.parallaxReady === selector) return;
  section.dataset.parallaxReady = selector;

  section.addEventListener("mousemove", (event) => {
    const rect = section.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    items.forEach((item, index) => {
      const depth = 1 + (index % 4) * 0.32;
      gsap.to(item, {
        x: px * strength * depth,
        duration: 0.8,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  });

  section.addEventListener("mouseleave", () => {
    gsap.to(items, {
      x: 0,
      duration: 0.9,
      ease: "power3.out",
      overwrite: "auto",
    });
  });
}

function setupSectionCompetition(id) {
  const section = document.querySelector(`#${id}`);
  if (!section || section.dataset.competitionReady === "true") return;
  section.dataset.competitionReady = "true";

  setupPremiumInteractions(section);
}

function setupPremiumInteractions(context = document) {
  const root = context || document;
  const cards = root.querySelectorAll(
    ".home-service, .home-project-card, .corp-card, .arq-service, .arq-project-card, .tec-module, .dep-card, .con-info__item, .con-method__item"
  );

  cards.forEach((card) => {
    if (card.dataset.premiumHoverReady === "true") return;
    card.dataset.premiumHoverReady = "true";

    card.addEventListener("mouseenter", () => {
      gsap.to(card, {
        y: -6,
        scale: 1.01,
        duration: 0.28,
        ease: "power3.out",
        overwrite: "auto",
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        y: 0,
        scale: 1,
        duration: 0.42,
        ease: "elastic.out(1, 0.62)",
        overwrite: "auto",
      });
    });
  });
}

function setupMagneticButtons() {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  document.querySelectorAll(
    ".b-btn, .corp-btn, .arq-btn, .cre-btn, .tec-btn, .dep-btn--solid, .dep-btn--outline, .con-submit, .con-home-btn"
  ).forEach((button) => {
    if (button.dataset.magneticReady === "true") return;
    button.dataset.magneticReady = "true";

    button.addEventListener("mousemove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      gsap.to(button, {
        x: x * 0.12,
        y: y * 0.18,
        rotationX: y * -0.04,
        rotationY: x * 0.04,
        duration: 0.38,
        ease: "power3.out",
        overwrite: "auto",
      });
    });

    button.addEventListener("mouseleave", () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        rotationX: 0,
        rotationY: 0,
        duration: 0.62,
        ease: "elastic.out(1, 0.56)",
        overwrite: "auto",
      });
    });
  });
}

function setupCursor() {
  const cursor = document.querySelector(".b-cursor");
  if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;
  if (cursor.dataset.cursorReady === "true") return;
  cursor.dataset.cursorReady = "true";

  gsap.set(cursor, { xPercent: -50, yPercent: -50 });

  const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

  window.addEventListener("mousemove", (e) => {
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });
  });

  // Hover scale on interactive elements
  document.querySelectorAll("a, button, .home-showcase-thumb, .home-project-card, .arq-project, .dep-service, .cre-work").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      gsap.to(cursor, { scale: 2.5, duration: 0.3, ease: "power2.out" });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(cursor, { scale: 1, duration: 0.3, ease: "power2.out" });
    });
  });
}

// ══════════════════════════════════════════════════════════════
// HELPER: HOVER IMAGE (Creativa section)
// ══════════════════════════════════════════════════════════════
function setupHoverImages(context) {
  const items = (context || document).querySelectorAll("[data-hover-img]");
  if (!items.length) return;

  let preview = document.querySelector(".cre-hover-preview");
  if (!preview) {
    preview = document.createElement("div");
    preview.className = "cre-hover-preview";
    preview.innerHTML = '<img src="" alt="" />';
    document.body.appendChild(preview);
  }

  const img = preview.querySelector("img");
  gsap.set(preview, { autoAlpha: 0, scale: 0.88 });

  const onMove = (e) => {
    gsap.to(preview, {
      x: e.clientX + 24,
      y: e.clientY - preview.offsetHeight / 2,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  items.forEach((item) => {
    if (item.dataset.hoverImageReady === "true") return;
    item.dataset.hoverImageReady = "true";

    item.addEventListener("mouseenter", () => {
      if (img) img.src = item.dataset.hoverImg || "";
      hideCreativePreview();
      preview._onMove = onMove;
      gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.28, ease: "power2.out" });
      window.addEventListener("mousemove", onMove);
    });
    item.addEventListener("mouseleave", () => {
      hideCreativePreview();
    });
  });
}

// ══════════════════════════════════════════════════════════════
// HELPER: DEPORTE card hover interactions
// ══════════════════════════════════════════════════════════════
function setupDepCardHovers(context) {
  const cards = (context || document).querySelectorAll(".dep-card");
  cards.forEach((card) => {
    if (card.dataset.depHoverReady === "true") return;
    card.dataset.depHoverReady = "true";

    const badge = card.querySelector(".dep-card__badge");
    const arrow = card.querySelector(".dep-card__arrow");

    card.addEventListener("mouseenter", () => {
      gsap.to(badge, { scale: 1.18, rotation: 14, duration: 0.32, ease: "back.out(2)", overwrite: "auto" });
      gsap.to(arrow, { x: 7, duration: 0.24, ease: "power2.out", overwrite: "auto" });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(badge, { scale: 1, rotation: 0, duration: 0.42, ease: "elastic.out(1, 0.52)", overwrite: "auto" });
      gsap.to(arrow, { x: 0, duration: 0.3, ease: "power2.out", overwrite: "auto" });
    });
  });
}

// ══════════════════════════════════════════════════════════════
// NAVIGATION SETUP
// ══════════════════════════════════════════════════════════════
function setupNav() {
  // Prevent default on nav links
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.dataset.nav;
      if (target) navigateTo(target);
    });
  });

  // Sector cards on home
  document.querySelectorAll("[data-go]").forEach((card) => {
    card.addEventListener("click", () => {
      const target = card.dataset.go;
      if (target) navigateTo(target);
    });
  });

  // Mobile burger
  const burger = document.querySelector(".b-nav__burger");
  const mobileMenu = document.querySelector(".b-nav__mobile-menu");

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");
    });

    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
      });
    });
  }
}

// ══════════════════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════════════════
if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    setupNav();
    setupMagneticButtons();
    setupPremiumInteractions();
    runIntro();
  });
}
