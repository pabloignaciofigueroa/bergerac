import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

if (typeof window !== "undefined") {
  const stack = document.querySelector("[data-gsap='stacked-cards']");

  if (stack) {
    const cards = stack.querySelectorAll(".stacked-card");

    if (cards.length) {
      cards.forEach((card, i) => {
        gsap.to(card, {
          yPercent: -10 * i,
          scale: 1 - i * 0.03,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top top",
            end: "bottom top",
            scrub: true,
            pin: true,
            pinSpacing: false,
          },
        });
      });
    }
  }
}
