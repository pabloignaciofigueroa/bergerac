import { gsap } from "gsap";
import { Observer } from "gsap/Observer";

gsap.registerPlugin(Observer);

if (typeof window !== "undefined") {
  const sections = document.querySelectorAll("[data-gsap='observer'] .obs-section");

  if (sections.length) {
    let current = 0;
    let animating = false;

    const goTo = (index) => {
      if (animating || index < 0 || index >= sections.length) return;
      animating = true;

      const prev = sections[current];
      const next = sections[index];
      const dir = index > current ? 1 : -1;

      gsap.set(next, { yPercent: dir * 100, autoAlpha: 1 });
      gsap.to(prev, {
        yPercent: -dir * 100,
        duration: 0.8,
        ease: "power2.inOut",
      });
      gsap.to(next, {
        yPercent: 0,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          animating = false;
          current = index;
        },
      });
    };

    gsap.set(sections.slice(1), { yPercent: 100, autoAlpha: 0 });
    gsap.set(sections[0], { autoAlpha: 1 });

    Observer.create({
      target: "[data-gsap='observer']",
      type: "wheel,touch",
      onDown: () => goTo(current + 1),
      onUp: () => goTo(current - 1),
      tolerance: 10,
      preventDefault: true,
    });
  }
}
