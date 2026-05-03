import { gsap } from "gsap";

if (typeof window !== "undefined") {
  const elements = document.querySelectorAll("[data-gsap='text-replace']");

  if (elements.length) {
    elements.forEach((el) => {
      const rawTexts = el.getAttribute("data-texts");
      if (!rawTexts) return;

      const texts = rawTexts.split("|").map((t) => t.trim());
      if (texts.length < 2) return;

      let idx = 0;
      el.textContent = texts[0];

      const cycle = () => {
        idx = (idx + 1) % texts.length;

        gsap.to(el, {
          opacity: 0,
          y: -12,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => {
            el.textContent = texts[idx];
            gsap.fromTo(
              el,
              { opacity: 0, y: 12 },
              {
                opacity: 1,
                y: 0,
                duration: 0.4,
                ease: "power2.out",
                onComplete: () => gsap.delayedCall(2, cycle),
              }
            );
          },
        });
      };

      gsap.delayedCall(2, cycle);
    });
  }
}
