import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);

if (typeof window !== "undefined") {
  const draggables = document.querySelectorAll("[data-gsap='draggable']");

  if (draggables.length) {
    draggables.forEach((el) => {
      const container = el.closest(".draggable-bounds") || undefined;

      Draggable.create(el, {
        type: "x,y",
        bounds: container,
        edgeResistance: 0.65,
        onDragStart() {
          gsap.to(el, { scale: 1.05, duration: 0.2, ease: "power1.out" });
        },
        onDragEnd() {
          gsap.to(el, { scale: 1, duration: 0.3, ease: "elastic.out(1, 0.5)" });
        },
      });
    });
  }
}
