import { gsap } from "gsap";

if (typeof window !== "undefined") {
  const dot = document.querySelector("[data-gsap='cursor-move']");

  if (dot) {
    gsap.set(dot, { xPercent: -50, yPercent: -50 });

    window.addEventListener("mousemove", (e) => {
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  }
}
