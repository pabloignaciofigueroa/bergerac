import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

if (typeof window !== "undefined") {
  const buttons = document.querySelectorAll("[data-gsap='scroll-to']");

  if (buttons.length) {
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-target");
        const target = targetId ? document.querySelector(targetId) : null;

        gsap.to(window, {
          duration: 1,
          scrollTo: target || { y: 0 },
          ease: "power3.inOut",
        });
      });
    });
  }
}
