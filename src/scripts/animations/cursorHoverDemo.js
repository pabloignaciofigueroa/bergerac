import { gsap } from "gsap";

if (typeof window !== "undefined") {
  const cursorEl = document.querySelector("[data-gsap='cursor-hover']");

  if (cursorEl) {
    const hoverTargets = document.querySelectorAll("[data-cursor-hover]");

    gsap.set(cursorEl, { xPercent: -50, yPercent: -50 });

    window.addEventListener("mousemove", (e) => {
      gsap.to(cursorEl, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "none",
        overwrite: "auto",
      });
    });

    hoverTargets.forEach((target) => {
      target.addEventListener("mouseenter", () => {
        gsap.to(cursorEl, {
          scale: 2,
          backgroundColor: "var(--cursor-hover-color, #1a1a2e)",
          duration: 0.3,
          ease: "power2.out",
        });
      });

      target.addEventListener("mouseleave", () => {
        gsap.to(cursorEl, {
          scale: 1,
          backgroundColor: "var(--cursor-default-color, #333)",
          duration: 0.3,
          ease: "power2.out",
        });
      });
    });
  }
}
