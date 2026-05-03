import { gsap } from "gsap";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(Flip);

if (typeof window !== "undefined") {
  const flipContainer = document.querySelector("[data-gsap='flip']");

  if (flipContainer) {
    const items = flipContainer.querySelectorAll(".flip-item");
    const toggleBtn = flipContainer.querySelector(".flip-toggle");

    if (items.length && toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const state = Flip.getState(items);
        flipContainer.classList.toggle("flip-grid");
        flipContainer.classList.toggle("flip-list");

        Flip.from(state, {
          duration: 0.6,
          ease: "power2.inOut",
          stagger: 0.05,
          absolute: true,
        });
      });
    }
  }
}
